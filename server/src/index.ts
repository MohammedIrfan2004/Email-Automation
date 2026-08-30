import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';
import { createApp } from './app.js';

const app = createApp();

const server = app.listen(env.PORT, async () => {
  await connectDatabase();

  console.log(`
  ======================================================
  🧠 MailMind AI - Enterprise Server Running
  ======================================================
  📡 API Base URL:       http://localhost:${env.PORT}
  💻 Client Origin:      ${env.CLIENT_ORIGIN}
  🔑 Google OAuth:       ${env.GOOGLE_CLIENT_ID ? 'Configured ✅' : 'Sandbox Fallback ⚠️'}
  ✨ Gemini AI:          ${env.GEMINI_API_KEY ? 'Configured ✅' : 'Intelligent Fallback ⚠️'}
  🗄️ MongoDB:            ${env.MONGODB_URI ? 'Configured ✅' : 'Mock mode only ⚠️'}
  ======================================================
  `);
});

server.on('error', (error: any) => {
  if (error?.code === 'EADDRINUSE') {
    console.error(`Port ${env.PORT} is already in use. Stop the other server or change PORT in server/.env to a free port.`);
    process.exit(1);
  }

  console.error('Server failed to start:', error?.message || error);
  process.exit(1);
});
