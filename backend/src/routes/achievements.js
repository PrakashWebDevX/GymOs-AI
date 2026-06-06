import { Router } from 'express';
import { achievementController } from '../controllers/achievementController.js';
import { requireAuth }            from '../middleware/auth.js';

const r = Router();
r.use(requireAuth);
r.get('/',        achievementController.getAll);
r.post('/unlock', achievementController.unlock);
r.get('/streak',  achievementController.getStreak);
r.put('/streak',  achievementController.updateStreak);
export default r;
