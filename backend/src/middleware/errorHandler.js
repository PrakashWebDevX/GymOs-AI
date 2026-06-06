import { logger } from '../utils/logger.js';

export class AppError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
  }
}

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const isDev = process.env.NODE_ENV === 'development';

  logger.error(`${req.method} ${req.path} — ${err.message}`, {
    statusCode, code: err.code, stack: isDev ? err.stack : undefined,
  });

  res.status(statusCode).json({
    success: false,
    error: {
      message: err.isOperational ? err.message : 'Something went wrong',
      code:    err.code || 'INTERNAL_ERROR',
      ...(isDev && { stack: err.stack }),
    },
  });
};

export const notFound = (req, res) =>
  res.status(404).json({ success: false, error: { message: `Route ${req.path} not found`, code: 'NOT_FOUND' } });

export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
