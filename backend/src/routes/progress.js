import { Router } from 'express';
import { progressController } from '../controllers/progressController.js';
import { requireAuth }         from '../middleware/auth.js';
import { aiLimiter }           from '../middleware/rateLimiter.js';

const r = Router();
r.use(requireAuth);
r.get('/',              progressController.getLogs);
r.post('/',             progressController.logProgress);
r.post('/weekly-report',aiLimiter, progressController.weeklyReport);
r.post('/photos',       progressController.uploadPhoto);
r.get('/photos',        progressController.getPhotos);
export default r;
