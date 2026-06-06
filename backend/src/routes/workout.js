import { Router } from 'express';
import { workoutController } from '../controllers/workoutController.js';
import { requireAuth }        from '../middleware/auth.js';

const r = Router();
r.post('/generate', workoutController.generate);
r.get('/history',   requireAuth, workoutController.history);
r.post('/log',      requireAuth, workoutController.logWorkout);
export default r;
