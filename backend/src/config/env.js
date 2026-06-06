import 'dotenv/config';

export const config = {
  port:      parseInt(process.env.PORT || '3001', 10),
  nodeEnv:   process.env.NODE_ENV || 'development',
  isDev:     (process.env.NODE_ENV || 'development') === 'development',

  anthropic: { apiKey: process.env.ANTHROPIC_API_KEY || '' },

  supabase: {
    url:            process.env.SUPABASE_URL || '',
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  },

  jwt: { secret: process.env.JWT_SECRET || 'dev-secret-change-in-production' },

  cors: { origin: process.env.FRONTEND_URL || 'http://localhost:5173' },

  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
    max:      parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
    aiMax:    parseInt(process.env.AI_RATE_LIMIT_MAX || '20', 10),
  },
};
