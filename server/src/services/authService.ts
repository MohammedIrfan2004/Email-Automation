import { createHash, randomUUID } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { google } from 'googleapis';
import { env } from '../config/env.js';
import { UserProfile } from '../types/index.js';
import { DEMO_USER } from './mockDataService.js';

interface LocalAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const usersFilePath = join(__dirname, '../../data/users.json');

export class AuthService {
  private oauth2Client: any = null;
  private localUsers = new Map<string, LocalAccount>();

  constructor() {
    this.loadUsers();

    if (this.isGoogleOAuthConfigured()) {
      this.oauth2Client = new google.auth.OAuth2(
        env.GOOGLE_CLIENT_ID,
        env.GOOGLE_CLIENT_SECRET,
        env.GOOGLE_REDIRECT_URI
      );
    }
  }

  private isGoogleOAuthConfigured(): boolean {
    const clientId = env.GOOGLE_CLIENT_ID?.trim();
    const clientSecret = env.GOOGLE_CLIENT_SECRET?.trim();

    const placeholderPattern = /(your_google_client_id|your_google_client_secret|example|placeholder|replace_me)/i;

    return Boolean(
      clientId &&
        clientSecret &&
        clientId.includes('.apps.googleusercontent.com') &&
        !placeholderPattern.test(clientId) &&
        !placeholderPattern.test(clientSecret)
    );
  }

  private loadUsers(): void {
    try {
      if (!existsSync(usersFilePath)) {
        writeFileSync(usersFilePath, '[]', 'utf8');
      }

      const raw = readFileSync(usersFilePath, 'utf8');
      const parsed: LocalAccount[] = JSON.parse(raw || '[]');
      this.localUsers = new Map(parsed.map((user) => [user.email.toLowerCase(), user]));
    } catch (error) {
      console.warn('Failed to load local users file:', error);
      this.localUsers = new Map();
    }
  }

  private persistUsers(): void {
    try {
      const users = Array.from(this.localUsers.values());
      writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf8');
    } catch (error) {
      console.warn('Failed to persist local users file:', error);
    }
  }

  private hashPassword(password: string): string {
    return createHash('sha256').update(password).digest('hex');
  }

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }

  public registerLocalAccount({ name, email, password }: { name: string; email: string; password: string }): UserProfile {
    const safeName = name?.trim();
    const normalizedEmail = this.normalizeEmail(email || '');

    if (!safeName || !normalizedEmail || !password || password.length < 6) {
      throw new Error('Name, valid email, and a password with at least 6 characters are required.');
    }

    if (this.localUsers.has(normalizedEmail)) {
      throw new Error('An account with this email already exists.');
    }

    const account: LocalAccount = {
      id: randomUUID(),
      name: safeName,
      email: normalizedEmail,
      passwordHash: this.hashPassword(password)
    };

    this.localUsers.set(normalizedEmail, account);
    this.persistUsers();

    return {
      id: account.id,
      email: account.email,
      name: account.name,
      isDemo: false
    };
  }

  public loginLocalAccount({ email, password }: { email: string; password: string }): UserProfile {
    const normalizedEmail = this.normalizeEmail(email || '');
    const account = this.localUsers.get(normalizedEmail);

    if (!account || account.passwordHash !== this.hashPassword(password || '')) {
      throw new Error('Invalid email or password.');
    }

    return {
      id: account.id,
      email: account.email,
      name: account.name,
      isDemo: false
    };
  }

  public getAuthUrl(): string {
    if (!this.oauth2Client) {
      throw new Error(
        'Google OAuth is not configured. Add valid GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET values to server/.env and restart the backend.'
      );
    }

    const scopes = [
      'https://www.googleapis.com/auth/userinfo.profile',
      'https://www.googleapis.com/auth/userinfo.email',
      'https://www.googleapis.com/auth/gmail.readonly',
      'https://www.googleapis.com/auth/gmail.modify',
      'https://www.googleapis.com/auth/gmail.send'
    ];

    return this.oauth2Client.generateAuthUrl({
      access_type: 'offline',
      prompt: 'consent',
      scope: scopes
    });
  }

  public async exchangeCodeForTokens(code: string) {
    if (!this.oauth2Client) {
      throw new Error('Google OAuth credentials not configured.');
    }

    const { tokens } = await this.oauth2Client.getToken(code);
    this.oauth2Client.setCredentials(tokens);

    // Fetch user profile
    const oauth2 = google.oauth2({ version: 'v2', auth: this.oauth2Client });
    const userInfo = await oauth2.userinfo.get();

    const user: UserProfile = {
      id: userInfo.data.id || 'google-user',
      email: userInfo.data.email || '',
      name: userInfo.data.name || 'Google User',
      picture: userInfo.data.picture || '',
      isDemo: false
    };

    return { tokens, user };
  }

  public getDemoUser(): UserProfile {
    return DEMO_USER;
  }
}

export const authService = new AuthService();
