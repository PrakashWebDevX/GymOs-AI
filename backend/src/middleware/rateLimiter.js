import rateLimit from 'express-rate-limit';
import { config } from '../config/env.js';

const makeLimit = (max, windowMs, msg) =>
  rateLimit({
    windowMs, max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, error: { message: msg, code: 'RATE_LIMIT_EXCEEDED' } },
  });

export const generalLimiter = makeLimit(
  config.rateLimit.max,
  config.rateLimit.windowMs,
  'Too many requests — please slow down'
);

export const aiLimiter = makeLimit(
  config.rateLimit.aiMax,
  config.rateLimit.windowMs,
  'AI request limit reached — try again in 15 minutes'
);

export const authLimiter = makeLimit(10, 15 * 60 * 1000, 'Too many auth attempts');
