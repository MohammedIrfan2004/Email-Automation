# System Architecture & Technical Specification: MailMind AI

## Project Overview
- **Application Name**: MailMind AI
- **Core Objective**: An enterprise-grade, AI-powered email management web app integrating Gmail via OAuth 2.0 and Google Gemini API to provide thread management, automated summarization, contextual tone-aware reply generation, smart categorization, phishing & threat detection, action item extraction, and composer enhancement.

---

## Technical Stack & Architecture

```
                 +-----------------------------------+
                 |        React (Vite + TS)          |
                 |      TailwindCSS + Lucide         |
                 +-----------------+-----------------+
                                   | REST API / HTTPS
                 +-----------------v-----------------+
                 |       Node.js / Express API       |
                 +--------+----------------+---------+
                          |                |
         OAuth / REST     |                | HTTP / SDK
+-------------------------v-+    +---------v-----------------+
|   Google Gmail API        |    |   Google Gemini API       |
|   (Authentication & Data) |    |   (Summaries & Prompts)   |
+---------------------------+    +---------------------------+
```

- **Frontend**: React 18/19, TypeScript, Vite, TailwindCSS, Lucide React, Axios, @tanstack/react-query, DOMPurify.
- **Backend**: Node.js, Express.js, TypeScript, Google APIs (`googleapis`), Google Gen AI SDK (`@google/genai` or `@google/generative-ai`), `express-session`, `cors`, `dotenv`, `zod`, `helmet`.
- **Storage / Session**: Express-Session with HttpOnly, SameSite, Secure Cookies, encrypted session store.
- **External APIs**: Google Gmail REST API, Google Gemini API (Gemini 1.5 Flash / Pro, Gemini 2.0).

---

## Security & OAuth 2.0 Specification

### Critical Security Requirements
- Never store user passwords or raw Google secrets on the client side.
- Access tokens and refresh tokens must be stored server-side in encrypted sessions.
- HTML email bodies must be sanitized and rendered inside a sandboxed environment with DOMPurify to prevent XSS.

### OAuth Authorization Flow Sequence
1. **Initiate**: Frontend redirects user to backend `/api/auth/google`.
2. **Consent**: User grants permissions (`gmail.readonly`, `gmail.modify`, `gmail.send`).
3. **Callback**: Google redirects to backend `/api/auth/google/callback` with auth code.
4. **Token Exchange**: Backend exchanges code for `access_token` and `refresh_token` using Google OAuth Client ID & Secret.
5. **Session Store**: Backend stores tokens in a secure server session and issues an HTTP-only cookie to the client.

### Environment Variable Schema (`.env.example`)
```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback
GEMINI_API_KEY=your_gemini_api_key
SESSION_SECRET=super_secret_random_string_32_chars
NODE_ENV=development
```

---

## Core & Advanced Feature Specifications

### Core Requirements
1. **Authentication**: Sign in / Out with Google OAuth 2.0, user profile inspection, persistent session check, and instant 1-click Demo Sandbox mode for evaluation without external setup.
2. **Dashboard UI**:
   - Folders/Labels sidebar: Inbox, Starred, Sent, Archive, Trash, Spam with live unread counts.
   - Search Bar: Dynamic search across subject, sender, body text, with filter chips.
   - Thread List View: Paginated list showing Sender, Snippet, Date, Read/Unread state, and Priority badge.
   - Email Viewer: Full thread viewing, inline attachments metadata, HTML email rendering inside a sandboxed iframe with DOMPurify sanitization.
3. **Management Actions**:
   - Toggle Read/Unread (`/api/emails/:id/action`)
   - Toggle Starred (`/api/emails/:id/action`)
   - Archive / Delete / Move email threads
   - Send new email / Reply (`/api/emails/send`)
4. **AI Summarization**: Single-click TL;DR summary extraction (3 key bullet points).
5. **AI Reply Engine & Editor**:
   - One-click action to draft a response based on full thread history.
   - Full rich-text edit capability before sending.

### Advanced AI Features
1. **Tone Control & Style Selection**: Generate responses in specific tones (Professional, Friendly, Formal, Concise, Empathetic).
2. **Smart Classification & Priority Detection**: Auto-assign tags on load (Urgent, Action Needed, Newsletter, Receipt/Billing).
3. **Security Detection**: Evaluate and flag potential phishing or suspicious emails with risk score (0-100) and warning reasons.
4. **Contextual Intelligence**:
   - Action Item Extractor: Automatically highlight tasks and deadlines found in the email.
   - Explain This Email: Simple breakdown of complex corporate, legal, or technical emails.
5. **Composition Enhancer**: Live grammar fix, subject-line generator, and auto-rewrite inside the draft composer.

---

## REST API Specification

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/google` | GET | Starts OAuth flow |
| `/api/auth/google/callback` | GET | Handles OAuth redirect & token exchange |
| `/api/auth/me` | GET | Returns authenticated user profile |
| `/api/auth/logout` | POST | Destroys session |
| `/api/auth/demo` | POST | Enables demo/mock sandbox mode for instant local testing |
| `/api/emails` | GET | Fetch inbox threads (Supports `q`, `labelIds`, `maxResults`, `pageToken`) |
| `/api/emails/:id` | GET | Fetch single email thread details |
| `/api/emails/:id/action` | POST | Update state (read, unread, star, archive, trash) |
| `/api/emails/send` | POST | Send new email or reply |
| `/api/ai/summarize` | POST | Body: `{ threadId }` → Returns `{ summary: [] }` |
| `/api/ai/generate-reply` | POST | Body: `{ threadId, tone, promptHint }` → Returns `{ replyText }` |
| `/api/ai/analyze` | POST | Body: `{ threadId }` → Returns `{ priority, category, actionItems: [], spamScore, phishingRisk, warningReasons: [] }` |
| `/api/ai/explain` | POST | Body: `{ threadId }` → Returns `{ explanation, keyTakeaways: [] }` |
| `/api/ai/enhance-draft` | POST | Body: `{ draftText, mode }` → Returns `{ enhancedText }` |
