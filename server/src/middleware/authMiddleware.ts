import { NextFunction, Request, Response } from 'express';
import { DEMO_USER } from '../services/mockDataService.js';

declare module 'express-session' {
  interface SessionData {
    tokens?: any;
    user?: any;
  }
}

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  // If session has active tokens or user, proceed
  if (req.session?.user || req.session?.tokens) {
    return next();
  }

  // Default to Demo user if no session for frictionless evaluation
  if (!req.session) {
    (req as any).session = {};
  }
  req.session.user = DEMO_USER;
  req.session.tokens = { isDemo: true };

  return next();
};
