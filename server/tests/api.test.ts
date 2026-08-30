import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { AuthService } from '../src/services/authService.js';

describe('MailMind AI Server API Endpoints', () => {
  const app = createApp();
  const agent = request.agent(app);

  it('GET /api/health should return ok status', async () => {
    const res = await agent.get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.service).toContain('MailMind AI');
  });

  it('GET /api/auth/google should fail clearly when Google OAuth is not configured', async () => {
    const res = await agent.get('/api/auth/google');

    expect(res.status).toBe(503);
    expect(res.body.error).toContain('Google OAuth is not configured');
  });

  it('POST /api/auth/register should create a local account and store the user in session', async () => {
    const res = await agent.post('/api/auth/register').send({
      name: 'Alice Example',
      email: 'alice@example.com',
      password: 'Password123!'
    });

    expect(res.status).toBe(201);
    expect(res.body.user.email).toBe('alice@example.com');
    expect(res.body.user.name).toBe('Alice Example');
    expect(res.body.user.isDemo).toBe(false);
  });

  it('register should reject a duplicate email even when the auth service is recreated', () => {
    const firstService = new AuthService();
    firstService.registerLocalAccount({
      name: 'Alice Example',
      email: 'duplicate@example.com',
      password: 'Password123!'
    });

    const secondService = new AuthService();

    expect(() =>
      secondService.registerLocalAccount({
        name: 'Alice Another',
        email: 'duplicate@example.com',
        password: 'Different123!'
      })
    ).toThrow('already exists');
  });

  it('POST /api/auth/login should authenticate an existing local account', async () => {
    const res = await agent.post('/api/auth/login').send({
      email: 'alice@example.com',
      password: 'Password123!'
    });

    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe('alice@example.com');
  });

  it('POST /api/auth/logout should end the current session', async () => {
    const res = await agent.post('/api/auth/logout');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('GET /api/auth/me should return the logged-in user from session or null when unauthenticated', async () => {
    const unauthenticated = await agent.get('/api/auth/me');
    expect(unauthenticated.status).toBe(200);
    expect(unauthenticated.body.user).toBeNull();

    const loginRes = await agent.post('/api/auth/login').send({
      email: 'alice@example.com',
      password: 'Password123!'
    });
    expect(loginRes.status).toBe(200);

    const authenticated = await agent.get('/api/auth/me');
    expect(authenticated.status).toBe(200);
    expect(authenticated.body.user).toBeDefined();
    expect(authenticated.body.user.email).toBe('alice@example.com');
  });

  it('POST /api/auth/demo should activate demo session', async () => {
    const res = await agent.post('/api/auth/demo');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.user.isDemo).toBe(true);
  });

  it('GET /api/emails should retrieve inbox threads', async () => {
    const res = await agent.get('/api/emails');
    expect(res.status).toBe(200);
    expect(res.body.threads).toBeInstanceOf(Array);
    expect(res.body.threads.length).toBeGreaterThan(0);
    expect(res.body.unreadCounts).toBeDefined();
  });

  it('GET /api/emails/:id should retrieve specific thread details', async () => {
    const res = await agent.get('/api/emails/thread-001');
    expect(res.status).toBe(200);
    expect(res.body.thread).toBeDefined();
    expect(res.body.thread.id).toBe('thread-001');
    expect(res.body.thread.messages).toBeInstanceOf(Array);
  });

  it('POST /api/emails/:id/action should star/unstar and read/unread thread', async () => {
    const starRes = await agent.post('/api/emails/thread-001/action').send({ action: 'star' });
    expect(starRes.status).toBe(200);
    expect(starRes.body.thread.isStarred).toBe(true);

    const readRes = await agent.post('/api/emails/thread-001/action').send({ action: 'read' });
    expect(readRes.status).toBe(200);
    expect(readRes.body.thread.isUnread).toBe(false);
  });

  it('POST /api/emails/send should send a new email or reply', async () => {
    const sendRes = await agent.post('/api/emails/send').send({
      to: 'sarah.chen@enterprise.ai',
      subject: 'Re: Q3 Roadmap Update Confirmed',
      body: 'Hi Sarah, everything is confirmed and good to go!',
      threadId: 'thread-001'
    });
    expect(sendRes.status).toBe(200);
    expect(sendRes.body.success).toBe(true);
    expect(sendRes.body.messageId).toBeDefined();
  });

  it('POST /api/ai/summarize should generate 3 bullet points & TLDR', async () => {
    const res = await agent.post('/api/ai/summarize').send({ threadId: 'thread-001' });
    expect(res.status).toBe(200);
    expect(res.body.summary).toBeInstanceOf(Array);
    expect(res.body.summary.length).toBeGreaterThan(0);
    expect(res.body.tldr).toBeDefined();
  });

  it('POST /api/ai/analyze should return security radar, spam score, and action items', async () => {
    const res = await agent.post('/api/ai/analyze').send({ threadId: 'thread-002' });
    expect(res.status).toBe(200);
    expect(res.body.spamScore).toBeGreaterThanOrEqual(0);
    expect(res.body.phishingRisk).toBeDefined();
    expect(res.body.actionItems).toBeInstanceOf(Array);
  });

  it('POST /api/ai/explain should return plain-English breakdown', async () => {
    const res = await agent.post('/api/ai/explain').send({ threadId: 'thread-003' });
    expect(res.status).toBe(200);
    expect(res.body.explanation).toBeDefined();
    expect(res.body.keyTakeaways).toBeInstanceOf(Array);
  });

  it('POST /api/ai/generate-reply should generate tone-aware draft', async () => {
    const res = await agent.post('/api/ai/generate-reply').send({
      threadId: 'thread-001',
      tone: 'friendly',
      promptHint: 'Mention that Marcus is leading the patch.'
    });
    expect(res.status).toBe(200);
    expect(res.body.replyText).toBeDefined();
    expect(res.body.tone).toBe('friendly');
  });

  it('POST /api/ai/enhance-draft should refine draft content', async () => {
    const res = await agent.post('/api/ai/enhance-draft').send({
      draftText: 'i think we are gonna finish this asap.',
      mode: 'polish'
    });
    expect(res.status).toBe(200);
    expect(res.body.enhancedText).toBeDefined();
  });
});
