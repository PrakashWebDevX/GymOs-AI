import { claudeService } from '../ai/claudeService.js';
import { generateMetrics } from '../utils/fitnessCalc.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';

const getMetrics = (profile) => {
  try { return generateMetrics(profile); }
  catch { throw new AppError('Invalid profile data for metric calculation', 422, 'INVALID_PROFILE'); }
};

export const aiController = {
  chat: asyncHandler(async (req, res) => {
    const { messages, profile, metrics } = req.body;
    if (!messages?.length) throw new AppError('messages array is required', 422, 'MISSING_MESSAGES');
    if (!profile)          throw new AppError('profile is required', 422, 'MISSING_PROFILE');

    const resolvedMetrics = metrics || getMetrics(profile);
    const reply = await claudeService.chat(messages, profile, resolvedMetrics);
    res.json({ success: true, data: { reply } });
  }),

  analyzeBody: asyncHandler(async (req, res) => {
    const { profile } = req.body;
    if (!profile) throw new AppError('profile is required', 422, 'MISSING_PROFILE');
    const metrics  = getMetrics(profile);
    const analysis = await claudeService.analyzeBody(profile, metrics);
    res.json({ success: true, data: { analysis, metrics } });
  }),

  generatePlan: asyncHandler(async (req, res) => {
    const { profile } = req.body;
    if (!profile) throw new AppError('profile is required', 422, 'MISSING_PROFILE');
    const metrics  = getMetrics(profile);
    const [mealPlan, supplements] = await Promise.all([
      claudeService.generateMealPlan(profile, metrics),
      claudeService.getSupplementAdvice(profile, metrics),
    ]);
    res.json({ success: true, data: { mealPlan, supplements, metrics } });
  }),

  weeklyReport: asyncHandler(async (req, res) => {
    const { progressData, profile, metrics } = req.body;
    if (!profile || !progressData) throw new AppError('profile and progressData are required', 422, 'MISSING_DATA');
    const resolvedMetrics = metrics || getMetrics(profile);
    const report = await claudeService.generateWeeklyReport(progressData, profile, resolvedMetrics);
    res.json({ success: true, data: { report } });
  }),

  supplementAdvice: asyncHandler(async (req, res) => {
    const { profile } = req.body;
    if (!profile) throw new AppError('profile is required', 422, 'MISSING_PROFILE');
    const metrics     = getMetrics(profile);
    const supplements = await claudeService.getSupplementAdvice(profile, metrics);
    res.json({ success: true, data: { supplements } });
  }),
};
