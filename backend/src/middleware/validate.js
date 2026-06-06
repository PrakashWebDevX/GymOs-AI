import { validationResult } from 'express-validator';
import { AppError } from './errorHandler.js';

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map(e => `${e.path}: ${e.msg}`).join(', ');
    throw new AppError(`Validation failed — ${messages}`, 422, 'VALIDATION_ERROR');
  }
  next();
};
