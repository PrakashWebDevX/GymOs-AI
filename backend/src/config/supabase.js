import { createClient } from '@supabase/supabase-js';
import { config } from './env.js';

if (!config.supabase.url || !config.supabase.serviceRoleKey) {
  console.warn('⚠  Supabase credentials not set — DB features disabled');
}

export const supabase = createClient(
  config.supabase.url || 'https://placeholder.supabase.co',
  config.supabase.serviceRoleKey || 'placeholder',
  { auth: { autoRefreshToken: false, persistSession: false } }
);
