import { Request, Response } from 'express';
import { aiService } from '../services/aiService.js';
import { gmailService } from '../services/gmailService.js';

export class AiController {
  public async summarize(req: Request, res: Response) {
    try {
      const { threadId } = req.body;
      if (!threadId) {
        return res.status(400).json({ error: 'threadId is required' });
      }

      const tokens = req.session?.tokens;
      const thread = await gmailService.getThreadById(tokens, threadId);

      if (!thread) {
        return res.status(404).json({ error: 'Thread not found' });
      }

      const result = await aiService.summarizeThread(thread);
      res.json(result);
    } catch (err: any) {
      console.error('AI Summarization failed:', err);
      res.status(500).json({ error: 'Summarization failed', details: err?.message });
    }
  }

  public async analyze(req: Request, res: Response) {
    try {
      const { threadId } = req.body;
      if (!threadId) {
        return res.status(400).json({ error: 'threadId is required' });
      }

      const tokens = req.session?.tokens;
      const thread = await gmailService.getThreadById(tokens, threadId);

      if (!thread) {
        return res.status(404).json({ error: 'Thread not found' });
      }

      const result = await aiService.analyzeThread(thread);
      res.json(result);
    } catch (err: any) {
      console.error('AI Thread Analysis failed:', err);
      res.status(500).json({ error: 'Analysis failed', details: err?.message });
    }
  }

  public async explain(req: Request, res: Response) {
    try {
      const { threadId } = req.body;
      if (!threadId) {
        return res.status(400).json({ error: 'threadId is required' });
      }

      const tokens = req.session?.tokens;
      const thread = await gmailService.getThreadById(tokens, threadId);

      if (!thread) {
        return res.status(404).json({ error: 'Thread not found' });
      }

      const result = await aiService.explainEmail(thread);
      res.json(result);
    } catch (err: any) {
      console.error('AI Explain Email failed:', err);
      res.status(500).json({ error: 'Explain failed', details: err?.message });
    }
  }

  public async generateReply(req: Request, res: Response) {
    try {
      const { threadId, tone = 'professional', promptHint } = req.body;
      if (!threadId) {
        return res.status(400).json({ error: 'threadId is required' });
      }

      const tokens = req.session?.tokens;
      const thread = await gmailService.getThreadById(tokens, threadId);

      if (!thread) {
        return res.status(404).json({ error: 'Thread not found' });
      }

      const result = await aiService.generateReply(thread, tone, promptHint);
      res.json(result);
    } catch (err: any) {
      console.error('AI Generate Reply failed:', err);
      res.status(500).json({ error: 'Reply generation failed', details: err?.message });
    }
  }

  public async enhanceDraft(req: Request, res: Response) {
    try {
      const { draftText, mode = 'polish' } = req.body;
      if (!draftText) {
        return res.status(400).json({ error: 'draftText is required' });
      }

      const result = await aiService.enhanceDraft({ draftText, mode });
      res.json(result);
    } catch (err: any) {
      console.error('AI Enhance Draft failed:', err);
      res.status(500).json({ error: 'Draft enhancement failed', details: err?.message });
    }
  }
}

export const aiController = new AiController();
