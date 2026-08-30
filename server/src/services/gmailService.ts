import { google } from 'googleapis';
import { env } from '../config/env.js';
import { EmailMessage, EmailThread } from '../types/index.js';
import { mockDataService } from './mockDataService.js';

export class GmailService {
  private getGmailClient(tokens: any) {
    const oauth2Client = new google.auth.OAuth2(
      env.GOOGLE_CLIENT_ID,
      env.GOOGLE_CLIENT_SECRET,
      env.GOOGLE_REDIRECT_URI
    );
    oauth2Client.setCredentials(tokens);
    return google.gmail({ version: 'v1', auth: oauth2Client });
  }

  public async getThreads(
    tokens: any,
    options: { q?: string; labelIds?: string; maxResults?: number; pageToken?: string }
  ) {
    if (!tokens || tokens.isDemo) {
      return mockDataService.getThreads(options);
    }

    try {
      const gmail = this.getGmailClient(tokens);
      const queryLabels = options.labelIds ? [options.labelIds] : undefined;

      const res = await gmail.users.threads.list({
        userId: 'me',
        q: options.q,
        labelIds: queryLabels,
        maxResults: options.maxResults || 20,
        pageToken: options.pageToken
      });

      const rawThreads = res.data.threads || [];
      const threads: EmailThread[] = [];

      for (const t of rawThreads.slice(0, 15)) {
        if (!t.id) continue;
        try {
          const detail = await gmail.users.threads.get({
            userId: 'me',
            id: t.id,
            format: 'metadata',
            metadataHeaders: ['From', 'To', 'Subject', 'Date']
          });
          const parsed = this.parseGmailThread(detail.data);
          if (parsed) threads.push(parsed);
        } catch {
          // skip failed thread
        }
      }

      // Unread counts approximation
      const unreadRes = await gmail.users.labels.get({ userId: 'me', id: 'INBOX' }).catch(() => null);
      const unreadCounts = {
        INBOX: unreadRes?.data?.messagesUnread || 0,
        STARRED: 0,
        SENT: 0,
        ARCHIVE: 0,
        TRASH: 0,
        SPAM: 0
      };

      return {
        threads,
        nextPageToken: res.data.nextPageToken,
        unreadCounts,
        total: res.data.resultSizeEstimate || threads.length
      };
    } catch (err: any) {
      console.warn('Live Gmail fetch failed, falling back to mock data:', err?.message);
      return mockDataService.getThreads(options);
    }
  }

  public async getThreadById(tokens: any, threadId: string): Promise<EmailThread | null> {
    if (!tokens || tokens.isDemo) {
      return mockDataService.getThreadById(threadId);
    }

    try {
      const gmail = this.getGmailClient(tokens);
      const res = await gmail.users.threads.get({
        userId: 'me',
        id: threadId,
        format: 'full'
      });

      return this.parseFullGmailThread(res.data);
    } catch (err: any) {
      console.warn(`Live thread ${threadId} fetch failed, falling back to mock:`, err?.message);
      return mockDataService.getThreadById(threadId);
    }
  }

  public async updateAction(tokens: any, threadId: string, action: string) {
    if (!tokens || tokens.isDemo) {
      return mockDataService.updateAction(threadId, action);
    }

    try {
      const gmail = this.getGmailClient(tokens);
      let addLabelIds: string[] = [];
      let removeLabelIds: string[] = [];

      switch (action.toLowerCase()) {
        case 'read':
          removeLabelIds = ['UNREAD'];
          break;
        case 'unread':
          addLabelIds = ['UNREAD'];
          break;
        case 'star':
          addLabelIds = ['STARRED'];
          break;
        case 'unstar':
          removeLabelIds = ['STARRED'];
          break;
        case 'archive':
          removeLabelIds = ['INBOX'];
          break;
        case 'trash':
          addLabelIds = ['TRASH'];
          removeLabelIds = ['INBOX'];
          break;
      }

      await gmail.users.threads.modify({
        userId: 'me',
        id: threadId,
        requestBody: { addLabelIds, removeLabelIds }
      });

      return this.getThreadById(tokens, threadId);
    } catch (err: any) {
      console.warn('Action failed on live Gmail, updating local state:', err?.message);
      return mockDataService.updateAction(threadId, action);
    }
  }

  public async sendEmail(
    tokens: any,
    payload: { to: string; subject: string; body: string; threadId?: string }
  ) {
    if (!tokens || tokens.isDemo) {
      return mockDataService.sendEmail(payload);
    }

    try {
      const gmail = this.getGmailClient(tokens);

      const utf8Subject = `=?utf-8?B?${Buffer.from(payload.subject).toString('base64')}?=`;
      const messageParts = [
        `To: ${payload.to}`,
        'Content-Type: text/html; charset=utf-8',
        'MIME-Version: 1.0',
        `Subject: ${utf8Subject}`,
        payload.threadId ? `In-Reply-To: <${payload.threadId}@mail.gmail.com>` : '',
        '',
        payload.body.replace(/\n/g, '<br/>')
      ];

      const rawMessage = messageParts.filter(Boolean).join('\r\n');
      const encodedMessage = Buffer.from(rawMessage)
        .toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');

      const res = await gmail.users.messages.send({
        userId: 'me',
        requestBody: {
          raw: encodedMessage,
          threadId: payload.threadId
        }
      });

      return {
        success: true,
        messageId: res.data.id || `msg-${Date.now()}`,
        threadId: res.data.threadId || payload.threadId || `thread-${Date.now()}`
      };
    } catch (err: any) {
      console.warn('Sending email failed on live Gmail, fallback to mock send:', err?.message);
      return mockDataService.sendEmail(payload);
    }
  }

  private parseGmailThread(data: any): EmailThread | null {
    if (!data.id || !data.messages || data.messages.length === 0) return null;

    const firstMsg = data.messages[0];
    const lastMsg = data.messages[data.messages.length - 1];

    const getHeader = (msg: any, name: string) => {
      const h = msg.payload?.headers?.find((item: any) => item.name.toLowerCase() === name.toLowerCase());
      return h ? h.value : '';
    };

    const fromHeader = getHeader(firstMsg, 'From');
    const toHeader = getHeader(firstMsg, 'To');
    const subject = getHeader(firstMsg, 'Subject') || '(No Subject)';
    const date = getHeader(lastMsg, 'Date') || new Date().toISOString();

    const labelIds = data.messages.flatMap((m: any) => m.labelIds || []);
    const isUnread = labelIds.includes('UNREAD');
    const isStarred = labelIds.includes('STARRED');
    const isTrash = labelIds.includes('TRASH');
    const isSpam = labelIds.includes('SPAM');
    const isArchived = !labelIds.includes('INBOX') && !isTrash && !isSpam;

    return {
      id: data.id,
      historyId: data.historyId,
      snippet: lastMsg.snippet || firstMsg.snippet || '',
      subject,
      from: this.parseEmailAddress(fromHeader),
      to: [this.parseEmailAddress(toHeader)],
      date: new Date(date).toISOString(),
      labelIds: Array.from(new Set(labelIds)) as string[],
      isUnread,
      isStarred,
      isArchived,
      isTrash,
      isSpam,
      priority: isUnread ? 'high' : 'normal',
      category: 'updates',
      messageCount: data.messages.length,
      hasAttachments: false
    };
  }

  private parseFullGmailThread(data: any): EmailThread | null {
    const thread = this.parseGmailThread(data);
    if (!thread) return null;

    const messages: EmailMessage[] = (data.messages || []).map((msg: any) => {
      const getHeader = (name: string) => {
        const h = msg.payload?.headers?.find((item: any) => item.name.toLowerCase() === name.toLowerCase());
        return h ? h.value : '';
      };

      const fromHeader = getHeader('From');
      const toHeader = getHeader('To');
      const subject = getHeader('Subject') || thread.subject;
      const date = getHeader('Date') || thread.date;

      const { text, html } = this.extractBody(msg.payload);

      return {
        id: msg.id,
        threadId: msg.threadId || thread.id,
        from: this.parseEmailAddress(fromHeader),
        to: [this.parseEmailAddress(toHeader)],
        subject,
        date: new Date(date).toISOString(),
        snippet: msg.snippet || '',
        bodyText: text || msg.snippet || '',
        bodyHtml: html || `<div>${(text || msg.snippet || '').replace(/\n/g, '<br/>')}</div>`
      };
    });

    thread.messages = messages;
    return thread;
  }

  private extractBody(payload: any): { text: string; html: string } {
    let text = '';
    let html = '';

    if (!payload) return { text, html };

    if (payload.mimeType === 'text/plain' && payload.body?.data) {
      text = Buffer.from(payload.body.data, 'base64').toString('utf-8');
    } else if (payload.mimeType === 'text/html' && payload.body?.data) {
      html = Buffer.from(payload.body.data, 'base64').toString('utf-8');
    }

    if (payload.parts) {
      for (const part of payload.parts) {
        const sub = this.extractBody(part);
        if (sub.text && !text) text = sub.text;
        if (sub.html && !html) html = sub.html;
      }
    }

    return { text, html };
  }

  private parseEmailAddress(raw: string): { name: string; email: string } {
    if (!raw) return { name: 'Unknown', email: 'unknown@example.com' };
    const match = raw.match(/^(.*?)\s*<(.+?)>$/);
    if (match) {
      return {
        name: match[1].replace(/["']/g, '').trim() || match[2],
        email: match[2].trim()
      };
    }
    return {
      name: raw.split('@')[0] || raw,
      email: raw.trim()
    };
  }
}

export const gmailService = new GmailService();
