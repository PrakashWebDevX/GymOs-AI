import { Router } from 'express';
import authRoutes         from './auth.js';
import profileRoutes      from './profile.js';
import workoutRoutes      from './workout.js';
import nutritionRoutes    from './nutrition.js';
import aiRoutes           from './ai.js';
import progressRoutes     from './progress.js';
import achievementRoutes  from './achievements.js';

const router = Router();

router.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString(), service: 'GYMOS AI API' }));

router.use('/auth',         authRoutes);
router.use('/profile',      profileRoutes);
router.use('/workout',      workoutRoutes);
router.use('/nutrition',    nutritionRoutes);
router.use('/ai',           aiRoutes);
router.use('/progress',     progressRoutes);
router.use('/achievements', achievementRoutes);

export default router;
