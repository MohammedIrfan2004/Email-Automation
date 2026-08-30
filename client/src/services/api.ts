import axios from 'axios';
import { EmailThread, ReplyResponse, ThreadAnalysis, UserProfile } from '../types';

const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const api = axios.create({
  baseURL: apiBase ? `${apiBase}/api` : '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Auth API
export const authApi = {
  getAuthUrl: async () => {
    const res = await api.get<{ url: string }>('/auth/google');
    return res.data.url;
  },
  register: async (payload: { name: string; email: string; password: string }) => {
    const res = await api.post<{ success: boolean; user: UserProfile }>('/auth/register', payload);
    return res.data.user;
  },
  login: async (payload: { email: string; password: string }) => {
    const res = await api.post<{ success: boolean; user: UserProfile }>('/auth/login', payload);
    return res.data.user;
  },
  getMe: async () => {
    const res = await api.get<{ user: UserProfile }>('/auth/me');
    return res.data.user;
  },
  logout: async () => {
    const res = await api.post('/auth/logout');
    return res.data;
  },
  enableDemoMode: async () => {
    const res = await api.post<{ success: boolean; user: UserProfile }>('/auth/demo');
    return res.data.user;
  }
};

// Email API
export const emailApi = {
  getThreads: async (params?: { q?: string; labelIds?: string; maxResults?: number; pageToken?: string }) => {
    const res = await api.get<{
      threads: EmailThread[];
      nextPageToken?: string;
      unreadCounts: Record<string, number>;
      total: number;
    }>('/emails', { params });
    return res.data;
  },
  getThreadById: async (id: string) => {
    const res = await api.get<{ thread: EmailThread }>(`/emails/${id}`);
    return res.data.thread;
  },
  updateAction: async (id: string, action: string) => {
    const res = await api.post<{ success: boolean; thread: EmailThread }>(`/emails/${id}/action`, { action });
    return res.data.thread;
  },
  sendEmail: async (payload: { to: string; subject: string; body: string; threadId?: string }) => {
    const res = await api.post<{ success: boolean; messageId: string; threadId: string }>('/emails/send', payload);
    return res.data;
  }
};

// AI API
export const aiApi = {
  summarize: async (threadId: string) => {
    const res = await api.post<{ summary: string[]; tldr: string }>('/ai/summarize', { threadId });
    return res.data;
  },
  analyze: async (threadId: string) => {
    const res = await api.post<ThreadAnalysis>('/ai/analyze', { threadId });
    return res.data;
  },
  explain: async (threadId: string) => {
    const res = await api.post<{ explanation: string; keyTakeaways: string[]; complexity: string }>('/ai/explain', {
      threadId
    });
    return res.data;
  },
  generateReply: async (threadId: string, tone: string, promptHint?: string) => {
    const res = await api.post<ReplyResponse>('/ai/generate-reply', { threadId, tone, promptHint });
    return res.data;
  },
  enhanceDraft: async (payload: { draftText: string; mode: string }) => {
    const res = await api.post<{ enhancedText: string }>('/ai/enhance-draft', payload);
    return res.data;
  }
};
