import mongoose from 'mongoose';
import { env } from './env.js';

const hasPlaceholderMongoConfig = (uri: string) => {
  return /<[^>]+>|your_|example|changeme/i.test(uri);
};

export const connectDatabase = async () => {
  if (!env.MONGODB_URI) {
    console.log('MongoDB not configured; using local mock/demo data only.');
    return null;
  }

  const uri = env.MONGODB_URI.trim();

  if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) {
    console.warn('MongoDB URI is invalid. It must start with mongodb:// or mongodb+srv://');
    return null;
  }

  if (hasPlaceholderMongoConfig(uri)) {
    console.warn('MongoDB URI still contains placeholder values like <db_username> or your_... Replace them with real Atlas credentials before enabling MongoDB.');
    return null;
  }

  try {
    await mongoose.connect(uri, {
      dbName: env.MONGODB_DB_NAME
    });

    console.log(`MongoDB connected successfully to ${env.MONGODB_DB_NAME}`);
    return mongoose.connection;
  } catch (error: any) {
    console.error('MongoDB connection failed:', error?.message || error);
    return null;
  }
};
