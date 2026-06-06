import { supabase }    from '../config/supabase.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';

export const profileController = {
  get: asyncHandler(async (req, res) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*, social_links(*), fitness_goals(*), body_metrics(*)')
      .eq('user_id', req.user.id)
      .single();
    if (error) throw new AppError('Profile not found', 404, 'PROFILE_NOT_FOUND');
    res.json({ success: true, data });
  }),

  update: asyncHandler(async (req, res) => {
    const { name, bio, avatarUrl, ...rest } = req.body;
    const { data, error } = await supabase
      .from('profiles')
      .upsert({ user_id: req.user.id, name, bio, avatar_url: avatarUrl, updated_at: new Date().toISOString(), ...rest })
      .select().single();
    if (error) throw new AppError('Failed to update profile', 500, 'UPDATE_FAILED');
    res.json({ success: true, data });
  }),

  updateSocialLinks: asyncHandler(async (req, res) => {
    const { instagram, twitter, linkedin, telegram, website } = req.body;
    const { data, error } = await supabase
      .from('social_links')
      .upsert({ user_id: req.user.id, instagram, twitter, linkedin, telegram, website, updated_at: new Date().toISOString() })
      .select().single();
    if (error) throw new AppError('Failed to update social links', 500, 'UPDATE_FAILED');
    res.json({ success: true, data });
  }),
};
