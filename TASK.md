# MailMind AI — Task Matrix & Architecture Single Source of Truth

This document serves as the **Single Source of Truth (SSOT)** for the MailMind AI application architecture, API contracts, milestones, and verification status.

---

## 📌 Project Overview
- **Name**: MailMind AI
- **Stack**: React (TypeScript, Vite, TailwindCSS) + Node.js (Express, TypeScript)
- **Integrations**: Google Gmail REST API, Google OAuth 2.0, Google Gemini AI (1.5 Flash/Pro, 2.0)
- **Local Sandbox**: Full offline demo mode with rich mock threads and intelligent fallback AI simulator.

---

## 🏗️ Architecture & Component Blueprint

```
+-----------------------------------------------------------------------------------+
|                                 FRONTEND (/client)                                |
|  - React 18/19 + Vite + TypeScript + TailwindCSS + Lucide Icons                   |
|  - Header: Search Bar (debounced), Filter Chips, Mode Switcher, User Avatar       |
|  - Sidebar: Folders (Inbox, Starred, Sent, Archive, Trash, Spam), Labels, Badges  |
|  - Thread List: Priority Badges, Star Toggles, Read/Unread Status, Sender Avatars |
|  - Thread Viewer: Sandboxed Iframe (DOMPurify HTML), Full Thread Conversation     |
|  - AI Power Hub: Summaries, Phishing Radar, Action Items, Explain, Smart Reply   |
|  - Composer Modal: AI Tone Rewriter, Subject Generator, Grammar Polisher          |
+------------------------------------------+----------------------------------------+
                                           | HTTP REST / JSON + Cookies
+------------------------------------------v----------------------------------------+
|                                  BACKEND (/server)                                |
|  - Express.js + TypeScript + Express-Session (HttpOnly)                           |
|  - Google OAuth 2.0 Service (`googleapis`)                                        |
|  - Gmail Service (`/server/services/gmailService.ts`): RFC822 MIME parser, Labels |
|  - Gemini AI Service (`/server/services/aiService.ts`): Multi-feature AI engine   |
|  - Sandbox Demo Store (`/server/services/mockDataService.ts`): Zero-config test   |
+---------------------+-------------------------------------+-----------------------+
                      |                                     |
+---------------------v----------------+   +----------------v-----------------------+
|        Google Gmail REST API         |   |          Google Gemini API             |
|   - Read threads / MIME parser       |   |   - Summarize (3-bullet TL;DR)         |
|   - Star / Unstar / Read / Archive   |   |   - Tone replies (Pro/Casual/Formal)   |
|   - Send new message / Reply         |   |   - Threat & Phishing scoring          |
+--------------------------------------+   +----------------------------------------+
```

---

## 🚀 REST API Contract Matrix

| Method | Endpoint | Description | Request Payload | Response Schema |
|---|---|---|---|---|
| `GET` | `/api/auth/google` | Generates OAuth redirect URL | None | `{ url: string }` |
| `GET` | `/api/auth/google/callback` | Exchanges code for tokens | `?code=...` | Redirect to frontend with session cookie |
| `GET` | `/api/auth/me` | Current session user profile | None | `{ user: { email, name, picture, isDemo } \| null }` |
| `POST` | `/api/auth/logout` | Clears active session | None | `{ success: true }` |
| `POST` | `/api/auth/demo` | Authenticates demo session | None | `{ success: true, user: {...} }` |
| `GET` | `/api/emails` | List email threads | `?q=&labelIds=&maxResults=&pageToken=` | `{ threads: Thread[], nextPageToken?: string, unreadCounts: Record<string, number> }` |
| `GET` | `/api/emails/:id` | Full thread details with messages | None | `{ thread: ThreadDetail }` |
| `POST` | `/api/emails/:id/action` | Perform label actions | `{ action: 'star'\|'unstar'\|'read'\|'unread'\|'archive'\|'trash'\|'untrash' }` | `{ success: true, thread: ThreadDetail }` |
| `POST` | `/api/emails/send` | Send email or thread reply | `{ to: string, subject: string, body: string, threadId?: string }` | `{ success: true, messageId: string }` |
| `POST` | `/api/ai/summarize` | AI summary of thread | `{ threadId: string }` | `{ summary: string[], tldr: string }` |
| `POST` | `/api/ai/generate-reply` | Contextual tone-aware reply | `{ threadId: string, tone: string, promptHint?: string }` | `{ replyText: string, tone: string }` |
| `POST` | `/api/ai/analyze` | Phishing & priority analysis | `{ threadId: string }` | `{ priority: string, category: string, spamScore: number, phishingRisk: string, warningReasons: string[], actionItems: ActionItem[] }` |
| `POST` | `/api/ai/explain` | Explain complex email (ELI5) | `{ threadId: string }` | `{ explanation: string, keyTakeaways: string[], complexity: string }` |
| `POST` | `/api/ai/enhance-draft` | Live rewrite & polish draft | `{ draftText: string, mode: 'polish'\|'formal'\|'friendly'\|'concise'\|'subject' }` | `{ enhancedText: string }` |

---

## 📋 Task & Implementation Checklist

### Phase 1: Workspace & Tooling Foundation
- [x] Master specification (`spec.md`) updated.
- [x] Architecture Single Source of Truth (`TASK.md`) created.
- [ ] Root `package.json` with monorepo scripts (`dev`, `build`, `test`).
- [ ] Server environment schema & validation with `dotenv` and `zod`.
- [ ] Client setup with Vite + React 18 + TailwindCSS + Lucide Icons + React Query.

### Phase 2: Backend Core Services (`/server`)
- [ ] Session middleware with HttpOnly cookie support & CORS.
- [ ] Google OAuth 2.0 service with `googleapis`.
- [ ] Gmail Service with RFC822 MIME parser, label mutation, and sending engine.
- [ ] Mock sandbox database with realistic threads (Tech specs, phishing attempt, urgent executive request, invoice receipt, meeting agenda).
- [ ] Gemini AI Service powered by `@google/genai` or `@google/generative-ai` with structured prompts for:
  - Summarization (3 bullets + TL;DR).
  - Tone-controlled Reply Generation (Professional, Friendly, Formal, Concise, Empathetic).
  - Phishing Risk Score & Threat Radar (0-100 score + indicators).
  - Action Items & Deadline Extractor.
  - Explain This Email (plain-language breakdown).
  - Draft Enhancer (Grammar fix, tone rewriting, subject lines).
  - Offline heuristic AI fallback engine when no key is present.
- [ ] Express Route Controllers (`/api/auth`, `/api/emails`, `/api/ai`).

### Phase 3: Frontend UI & Experience (`/client`)
- [ ] Luxury Slate/Dark & Light modern responsive design system.
- [ ] Top Navigation Bar with debounced search, status indicators, and user menu.
- [ ] Sidebar with folder tabs (Inbox, Starred, Sent, Archive, Trash, Spam) with unread counters.
- [ ] Thread List View with priority badges, snippet, date, star toggles, and multi-filter chips.
- [ ] Thread Detail View with Sandboxed Iframe (DOMPurify) preventing XSS and styling leaks.
- [ ] AI Power Hub side-panel:
  - ⚡ 1-Click Summary tab.
  - 🛡️ Phishing Radar & Security Analysis tab.
  - 📋 Action Items & Deadlines checklist tab.
  - 💡 "Explain This Email" plain-English breakdown tab.
  - ✍️ Smart Reply Generator with tone chips & custom instructions.
- [ ] Compose / Reply Modal with AI draft enhancement tools (Grammar Polish, Subject Generation, Tone Adjustments).
- [ ] Toast notification system for instant action feedback.

### Phase 4: Quality, Verification & Documentation
- [ ] Unit & Integration test suite with Vitest / Supertest (`/server/tests`).
- [ ] Build validation: `npm run build` on `/server` and `/client` with zero TypeScript errors.
- [ ] Step-by-step `README.md` guide for local setup, OAuth configuration, Gemini key setup, and Demo sandbox.
- [ ] Comprehensive verification walkthrough artifact (`walkthrough.md`).
