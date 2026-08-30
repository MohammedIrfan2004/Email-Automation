# MailMind AI — Enterprise AI Email Management Platform

MailMind AI is an enterprise-grade, AI-powered email management and security platform integrating **Google Gmail REST API** via **OAuth 2.0** and **Google Gemini AI** (Gemini 1.5 Flash/Pro, Gemini 2.0).

It combines executive email triage, 3-bullet TL;DR summaries, contextual tone-controlled reply generation, threat and phishing security radar, action item/deadline extraction, plain-English email breakdowns, and a rich AI draft polisher inside a luxury dark-mode interface.

---

## ⚡ Quick Start: Run Locally in Under 60 Seconds

MailMind AI is equipped with an **Instant Sandbox Demo Mode** featuring pre-populated enterprise threads and intelligent offline AI heuristics. You can run the entire platform immediately without configuring external credentials!

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher (`node -v`)
- **npm**: v9.0.0 or higher (`npm -v`)

---

### 2. Installation & Setup

#### Option A: Running from Monorepo Root (Recommended)
```bash
# 1. Install root dependencies
npm install

# 2. Install backend and frontend dependencies
npm install --workspace=server
npm install --workspace=client

# 3. Start both Server & Client concurrently
npm run dev
```

#### Option B: Running Server & Client in Separate Terminals

**Terminal 1 — Backend API (Port 5000):**
```bash
cd server
npm install
npm run dev
```

**Terminal 2 — React Client (Port 5173):**
```bash
cd client
npm install
npm run dev
```

Open your browser and navigate to:
👉 **[http://localhost:5173](http://localhost:5173)**

---

## 🔑 (Optional) Live Google OAuth & Gemini API Setup

To connect your real Gmail mailbox and live Google Gemini AI models, follow the steps below:

### Step 1: Create Google Cloud OAuth 2.0 Credentials
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project (e.g. `MailMind-AI`).
3. Navigate to **APIs & Services > Library** and enable:
   - **Gmail API**
   - **Google People API**
4. Navigate to **APIs & Services > OAuth consent screen**:
   - User Type: **External**
   - Scopes: Add `.../auth/gmail.readonly`, `.../auth/gmail.modify`, `.../auth/gmail.send`, `.../auth/userinfo.email`, `.../auth/userinfo.profile`.
   - Test Users: Add your personal Google email address.
5. Navigate to **APIs & Services > Credentials**:
   - Click **Create Credentials > OAuth client ID**.
   - Application Type: **Web application**.
   - Name: `MailMind Web Client`.
   - Authorized JavaScript origins: `http://localhost:5173`
   - Authorized redirect URIs: `http://localhost:5000/api/auth/google/callback`
6. Copy your **Client ID** and **Client Secret**.

### Step 2: Get a Google Gemini API Key
1. Visit [Google AI Studio](https://aistudio.google.com/).
2. Click **Get API key** and generate a free API key.

### Step 3: Configure Environment Variables
Create a `.env` file in the `server` directory:

```bash
# In /server/.env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback
GEMINI_API_KEY=your_gemini_api_key_here
SESSION_SECRET=super_secret_mailmind_ai_key_32_characters
NODE_ENV=development
```

Restart the backend server, and click **"Connect Real Google Account"** in the top-right user menu.

---

## 🌟 Core Features & AI Intelligence Suite

| Feature | Description |
|---|---|
| **⚡ 1-Click TL;DR Summary** | Instant executive summary + 3 crisp bullet points highlighting decisions and asks. |
| **🛡️ Phishing & Threat Radar** | 0-100 security threat gauge detecting spoofed senders, credential harvesting links, and artificial urgency. |
| **📋 Action Items & Deadlines** | Automatically extracts tasks, assignees, and deadlines into an interactive checklist. |
| **💡 Explain This Email** | Plain-English (ELI5) breakdown of complex legal contracts, technical jargon, or corporate jargon. |
| **✍️ Tone-Controlled Reply** | Generates contextual replies across 5 tones: *Professional, Friendly, Formal, Concise, Empathetic* + custom prompt hints. |
| **🪄 Composer AI Toolbar** | One-click actions to Polish Grammar, Change Tone, Shorten, or Generate Subject Lines inside the compose modal. |
| **🛡️ Sandboxed Email View** | Full RFC822 HTML rendering inside an isolated iframe with DOMPurify sanitization preventing XSS and CSS leaks. |
| **📁 Smart Folders & Labels** | Real-time folders: Inbox, Starred, Sent, Archive, Spam/Threats, Trash with dynamic unread badges. |

---

## 🛰️ REST API Specification

### Authentication (`/api/auth`)
- `GET /api/auth/google` — Initiates Google OAuth consent flow.
- `GET /api/auth/google/callback` — Handles OAuth redirect code exchange.
- `GET /api/auth/me` — Returns current authenticated user or demo session.
- `POST /api/auth/logout` — Destroys session and clears cookies.
- `POST /api/auth/demo` — Activates/resets Demo Sandbox mode.

### Emails & Threads (`/api/emails`)
- `GET /api/emails` — Fetches email threads (supports `q`, `labelIds`, `maxResults`, `pageToken`).
- `GET /api/emails/:id` — Fetches single thread conversation details and messages.
- `POST /api/emails/:id/action` — Updates thread state (`read`, `unread`, `star`, `unstar`, `archive`, `trash`).
- `POST /api/emails/send` — Dispatches a new email or in-thread reply.

### AI Intelligence Engine (`/api/ai`)
- `POST /api/ai/summarize` — `{ threadId }` &rarr; `{ tldr, summary: string[] }`
- `POST /api/ai/analyze` — `{ threadId }` &rarr; `{ spamScore, phishingRisk, warningReasons, actionItems, priority, category }`
- `POST /api/ai/explain` — `{ threadId }` &rarr; `{ explanation, keyTakeaways, complexity }`
- `POST /api/ai/generate-reply` — `{ threadId, tone, promptHint }` &rarr; `{ replyText, tone, suggestedSubject }`
- `POST /api/ai/enhance-draft` — `{ draftText, mode }` &rarr; `{ enhancedText }`

---

## 🧪 Testing & Verification

Run the comprehensive Vitest test suite on the backend:
```bash
# Run server API & AI unit tests
npm test --workspace=server
```

Run TypeScript and production build verification:
```bash
# Verify backend build
npm run build --workspace=server

# Verify frontend build
npm run build --workspace=client
```

---

## 🔒 Security Architecture
- **Client Secrets Protection**: All OAuth secrets and Gemini API keys reside exclusively in server `.env`.
- **Session Security**: Server-side sessions using `HttpOnly`, `SameSite: Lax/None`, and secure cookies.
- **XSS & DOM Sanitization**: HTML email bodies are sanitized through `DOMPurify` and rendered in isolated iframes with restricted execution privileges.

---

## 📄 License
MIT License. Built with ❤️ for enterprise communication productivity.
