# Deployment Guide

This project is organized as a monorepo with:
- Backend: `server`
- Frontend: `client`

We will deploy:
- Backend on Render
- Frontend on Vercel

---

## 1) Prepare the repository for Git

Make sure these files are not tracked:
- `.env`
- `server/.env`
- `client/.env`
- `node_modules/`
- `dist/`
- `coverage/`

The project already has a root `.gitignore` file configured for this.

Before pushing, run:

```bash
git status
git add .
git commit -m "Initial project setup"
git branch -M main
git remote add origin <your-github-url>
git push -u origin main
```

---

## 2) Backend deployment on Render

### Create a new Web Service
1. Go to Render and click "New > Web Service"
2. Connect your GitHub repository
3. Choose the project root or the service folder depending on your repo structure
4. Set the build and start commands:

```bash
cd server
npm install
npm run build
npm run start
```

### Environment variables
Add these in Render:

```env
PORT=10000
NODE_ENV=production
CLIENT_ORIGIN=https://your-vercel-app.vercel.app
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=https://your-render-app.onrender.com/api/auth/google/callback
GEMINI_API_KEY=your_gemini_api_key
SESSION_SECRET=your_long_session_secret
MONGODB_URI=mongodb+srv://your_user:your_password@cluster.mongodb.net/mailmind?retryWrites=true&w=majority
MONGODB_DB_NAME=mailmind
```

### Important Render notes
- Render will expose the backend at a URL like:
  `https://your-app-name.onrender.com`
- If your app uses MongoDB Atlas, make sure your Atlas IP is whitelisted.
- If port 5000 is used locally, Render will provide its own port automatically via `PORT`.

---

## 3) Frontend deployment on Vercel

### Create a new project
1. Go to Vercel
2. Import the GitHub repo
3. Set the project root as the repository root
4. Framework: Vite
5. Build command:

```bash
npm install
npm run build --workspace=client
```

### Output directory
Set the output directory to:

```bash
client/dist
```

### Environment variables
Add this variable in Vercel:

```env
VITE_API_URL=https://your-render-app.onrender.com
```

The frontend uses this value in the API client to call the backend properly.

---

## 4) Production config notes

### Frontend API URL
The frontend is configured to use:
- `VITE_API_URL` when set
- `/api` locally when not set

This is important because the deployed frontend cannot call the backend on `localhost`.

### Backend CORS
The backend uses `CLIENT_ORIGIN` for CORS and session cookies, so it should match your Vercel domain exactly.

Example:

```env
CLIENT_ORIGIN=https://your-vercel-app.vercel.app
```

---

## 5) Final deployment checklist

- [ ] GitHub repo pushed
- [ ] Render backend deployed
- [ ] Vercel frontend deployed
- [ ] `VITE_API_URL` set in Vercel
- [ ] `CLIENT_ORIGIN` set in Render
- [ ] Google OAuth redirect URI updated in Google Cloud Console
- [ ] MongoDB Atlas IP allowed
- [ ] Session secret and API keys hidden in environment variables

---

## 6) Common issue to watch for

If the frontend cannot reach the backend, check:
- `VITE_API_URL` is correct
- backend is running on Render
- CORS origin matches your Vercel domain
- Google OAuth redirect URL matches the deployed backend URL

---

## 7) Example live setup

Example final values:

Render backend:
```env
CLIENT_ORIGIN=https://mailmind-ai.vercel.app
GOOGLE_REDIRECT_URI=https://mailmind-ai-backend.onrender.com/api/auth/google/callback
```

Vercel frontend:
```env
VITE_API_URL=https://mailmind-ai-backend.onrender.com
```

---

If you want, I can also prepare the exact Render and Vercel settings for this repository in a final ready-to-copy format.
