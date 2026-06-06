import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { AppError, asyncHandler } from './errorHandler.js';

export const requireAuth = asyncHandler(async (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) throw new AppError('No token provided', 401, 'UNAUTHORIZED');

  const token = auth.split(' ')[1];
  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    req.user = decoded;
    next();
  } catch {
    throw new AppError('Invalid or expired token', 401, 'INVALID_TOKEN');
  }
});

export const optionalAuth = (req, res, next) => {
  const auth = req.headers.authorization;
  if (auth?.startsWith('Bearer ')) {
    try {
      req.user = jwt.verify(auth.split(' ')[1], config.jwt.secret);
    } catch { /* ignore */ }
  }
  next();
};
