import { Request, Response } from 'express';
import { gmailService } from '../services/gmailService.js';

export class EmailController {
  public async getThreads(req: Request, res: Response) {
    try {
      const q = req.query.q as string | undefined;
      const labelIds = req.query.labelIds as string | undefined;
      const maxResults = req.query.maxResults ? parseInt(req.query.maxResults as string, 10) : 20;
      const pageToken = req.query.pageToken as string | undefined;

      const tokens = req.session?.tokens;
      const result = await gmailService.getThreads(tokens, { q, labelIds, maxResults, pageToken });
      res.json(result);
    } catch (err: any) {
      console.error('Failed to get email threads:', err);
      res.status(500).json({ error: 'Failed to retrieve email threads', details: err?.message });
    }
  }

  public async getThreadById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const tokens = req.session?.tokens;
      const thread = await gmailService.getThreadById(tokens, id);

      if (!thread) {
        return res.status(404).json({ error: 'Thread not found' });
      }

      res.json({ thread });
    } catch (err: any) {
      console.error('Failed to get thread details:', err);
      res.status(500).json({ error: 'Failed to fetch thread', details: err?.message });
    }
  }

  public async updateAction(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { action } = req.body;

      if (!action) {
        return res.status(400).json({ error: 'Action parameter is required' });
      }

      const tokens = req.session?.tokens;
      const updated = await gmailService.updateAction(tokens, id, action);

      if (!updated) {
        return res.status(404).json({ error: 'Thread not found' });
      }

      res.json({ success: true, thread: updated });
    } catch (err: any) {
      console.error('Failed to update email action:', err);
      res.status(500).json({ error: 'Failed to update email action', details: err?.message });
    }
  }

  public async sendEmail(req: Request, res: Response) {
    try {
      const { to, subject, body, threadId } = req.body;

      if (!to || !subject || !body) {
        return res.status(400).json({ error: 'To, Subject, and Body are required fields.' });
      }

      const tokens = req.session?.tokens;
      const result = await gmailService.sendEmail(tokens, { to, subject, body, threadId });

      res.json(result);
    } catch (err: any) {
      console.error('Failed to send email:', err);
      res.status(500).json({ error: 'Failed to send email', details: err?.message });
    }
  }
}

export const emailController = new EmailController();
