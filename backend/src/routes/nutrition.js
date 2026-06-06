import { Router } from 'express';
import { nutritionController } from '../controllers/nutritionController.js';
import { requireAuth }          from '../middleware/auth.js';
import { aiLimiter }            from '../middleware/rateLimiter.js';

const r = Router();
r.post('/generate', aiLimiter, nutritionController.generatePlan);
r.get('/history',   requireAuth, nutritionController.history);
r.post('/log',      requireAuth, nutritionController.logMeal);
export default r;
