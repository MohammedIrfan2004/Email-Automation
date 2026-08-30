import { Request, Response } from 'express';
import { env } from '../config/env.js';
import { authService } from '../services/authService.js';
import { DEMO_USER, mockDataService } from '../services/mockDataService.js';

export class AuthController {
  public getGoogleAuthUrl(req: Request, res: Response) {
    try {
      const url = authService.getAuthUrl();
      res.json({ url });
    } catch (err: any) {
      console.error('Google OAuth setup error:', err?.message);
      return res.status(503).json({
        error: err?.message || 'Google OAuth is not configured.'
      });
    }
  }

  public async handleGoogleCallback(req: Request, res: Response) {
    const code = req.query.code as string;
    if (!code) {
      return res.redirect(`${env.CLIENT_ORIGIN}/?auth_error=missing_code`);
    }

    try {
      const { tokens, user } = await authService.exchangeCodeForTokens(code);
      req.session.tokens = tokens;
      req.session.user = user;

      res.redirect(`${env.CLIENT_ORIGIN}/?auth_success=true`);
    } catch (err: any) {
      console.error('Google OAuth callback failed:', err?.message);
      res.redirect(`${env.CLIENT_ORIGIN}/?auth_error=exchange_failed`);
    }
  }

  public register(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body || {};
      const user = authService.registerLocalAccount({ name, email, password });
      req.session.user = user;
      req.session.tokens = { isDemo: false };
      return res.status(201).json({ success: true, user });
    } catch (err: any) {
      return res.status(400).json({ error: err?.message || 'Failed to create account.' });
    }
  }

  public login(req: Request, res: Response) {
    try {
      const { email, password } = req.body || {};
      const user = authService.loginLocalAccount({ email, password });
      req.session.user = user;
      req.session.tokens = { isDemo: false };
      return res.json({ success: true, user });
    } catch (err: any) {
      return res.status(401).json({ error: err?.message || 'Invalid email or password.' });
    }
  }

  public getMe(req: Request, res: Response) {
    if (req.session?.user) {
      return res.json({ user: req.session.user });
    }

    return res.json({ user: null });
  }

  public logout(req: Request, res: Response) {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to logout' });
      }
      res.clearCookie('connect.sid');
      res.json({ success: true, message: 'Logged out successfully' });
    });
  }

  public enableDemoMode(req: Request, res: Response) {
    mockDataService.resetDemoData();
    req.session.user = DEMO_USER;
    req.session.tokens = { isDemo: true };
    res.json({ success: true, user: DEMO_USER });
  }
}

export const authController = new AuthController();
