export interface UserProfile {
  id: string;
  email: string;
  name: string;
  picture?: string;
  isDemo?: boolean;
}

export interface Attachment {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
}

export interface EmailMessage {
  id: string;
  threadId: string;
  from: {
    name: string;
    email: string;
  };
  to: {
    name: string;
    email: string;
  }[];
  cc?: {
    name: string;
    email: string;
  }[];
  subject: string;
  date: string;
  snippet: string;
  bodyText: string;
  bodyHtml: string;
  attachments?: Attachment[];
}

export type PriorityLevel = 'urgent' | 'high' | 'normal' | 'low';
export type EmailCategory = 'urgent' | 'action_needed' | 'billing' | 'newsletter' | 'social' | 'updates';

export interface EmailThread {
  id: string;
  historyId?: string;
  snippet: string;
  subject: string;
  from: {
    name: string;
    email: string;
  };
  to: {
    name: string;
    email: string;
  }[];
  date: string;
  labelIds: string[];
  isUnread: boolean;
  isStarred: boolean;
  isArchived: boolean;
  isTrash: boolean;
  isSpam: boolean;
  priority: PriorityLevel;
  category: EmailCategory;
  messageCount: number;
  hasAttachments: boolean;
  messages?: EmailMessage[];
}

export interface ActionItem {
  id: string;
  task: string;
  assignee?: string;
  deadline?: string;
  completed?: boolean;
}

export interface ThreadAnalysis {
  threadId: string;
  summary: string[];
  tldr: string;
  priority: PriorityLevel;
  category: EmailCategory;
  spamScore: number;
  phishingRisk: 'clean' | 'low' | 'moderate' | 'high' | 'critical';
  warningReasons: string[];
  actionItems: ActionItem[];
  keyTakeaways: string[];
  explanation: string;
}

export type ReplyTone = 'professional' | 'friendly' | 'formal' | 'concise' | 'empathetic';

export interface ReplyResponse {
  replyText: string;
  tone: ReplyTone;
  suggestedSubject?: string;
}

export interface EnhanceDraftRequest {
  draftText: string;
  mode: 'polish' | 'formal' | 'friendly' | 'concise' | 'subject';
}

export type FolderType = 'INBOX' | 'STARRED' | 'SENT' | 'ARCHIVE' | 'TRASH' | 'SPAM';
