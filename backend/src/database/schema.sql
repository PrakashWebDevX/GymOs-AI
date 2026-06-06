-- ═══════════════════════════════════════════════════════════════════════════════
-- GYMOS AI — Complete Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Users (managed by Supabase Auth) ────────────────────────────────────────
-- auth.users table is created automatically by Supabase

-- ─── Profiles ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name         TEXT,
  username     TEXT UNIQUE,
  bio          TEXT,
  avatar_url   TEXT,
  phone        TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Social Links ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS social_links (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  instagram   TEXT,
  twitter     TEXT,
  linkedin    TEXT,
  telegram    TEXT,
  website     TEXT,
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Fitness Goals ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS fitness_goals (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  goal           TEXT NOT NULL CHECK (goal IN ('muscle_gain','fat_loss','lean_bulk','weight_loss','maintenance')),
  activity_level TEXT NOT NULL CHECK (activity_level IN ('sedentary','light','moderate','active','very_active')),
  food_pref      TEXT NOT NULL CHECK (food_pref IN ('non_veg','veg','eggetarian','vegan')),
  experience     TEXT NOT NULL CHECK (experience IN ('beginner','intermediate','advanced')),
  budget         TEXT NOT NULL DEFAULT '200',
  days_per_week  INT DEFAULT 3 CHECK (days_per_week BETWEEN 1 AND 7),
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Body Metrics ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS body_metrics (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  age         INT NOT NULL CHECK (age BETWEEN 10 AND 100),
  gender      TEXT NOT NULL CHECK (gender IN ('male','female','other')),
  height      NUMERIC(5,1) NOT NULL CHECK (height BETWEEN 100 AND 250),
  weight      NUMERIC(5,1) NOT NULL CHECK (weight BETWEEN 20 AND 300),
  body_fat    NUMERIC(4,1) CHECK (body_fat BETWEEN 3 AND 70),
  bmi         NUMERIC(4,1),
  bmr         INT,
  tdee        INT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Nutrition Plans ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS nutrition_plans (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  target_cals  INT,
  protein_g    INT,
  carbs_g      INT,
  fats_g       INT,
  water_l      NUMERIC(4,1),
  meals        JSONB,
  generated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Nutrition Logs ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS nutrition_logs (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  meal_time  TEXT,
  foods      TEXT,
  calories   INT,
  protein    INT,
  carbs      INT,
  fats       INT,
  logged_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Workout Plans ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS workout_plans (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name         TEXT NOT NULL,
  split_type   TEXT,
  days_per_week INT,
  plan_data    JSONB,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Workout Logs ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS workout_logs (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  day_label           TEXT,
  duration_minutes    INT,
  exercises_completed INT DEFAULT 0,
  xp_earned          INT DEFAULT 0,
  notes              TEXT,
  completed_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Daily Tasks ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS daily_tasks (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  task_date   DATE NOT NULL DEFAULT CURRENT_DATE,
  water       BOOLEAN DEFAULT FALSE,
  workout     BOOLEAN DEFAULT FALSE,
  protein     BOOLEAN DEFAULT FALSE,
  sleep       BOOLEAN DEFAULT FALSE,
  steps       BOOLEAN DEFAULT FALSE,
  xp_earned   INT DEFAULT 0,
  UNIQUE (user_id, task_date)
);

-- ─── Progress Logs ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS progress_logs (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  weight     NUMERIC(5,1),
  body_fat   NUMERIC(4,1),
  notes      TEXT,
  logged_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Progress Photos ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS progress_photos (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  photo_url    TEXT NOT NULL,
  view         TEXT CHECK (view IN ('front','side','back')),
  uploaded_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Achievements ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS achievements (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  achievement_id TEXT NOT NULL,
  unlocked_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, achievement_id)
);

-- ─── Streaks ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS streaks (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  current_streak  INT DEFAULT 0,
  longest_streak  INT DEFAULT 0,
  last_active     DATE,
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─── XP Ledger ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS xp_ledger (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount      INT NOT NULL,
  reason      TEXT NOT NULL,
  earned_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Notifications ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title      TEXT NOT NULL,
  body       TEXT,
  type       TEXT DEFAULT 'general',
  read       BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ═══════════════════════════════════════════════════════════════════════════════
-- Row Level Security (RLS) — Every user only sees their own data
-- ═══════════════════════════════════════════════════════════════════════════════

ALTER TABLE profiles        ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links    ENABLE ROW LEVEL SECURITY;
ALTER TABLE fitness_goals   ENABLE ROW LEVEL SECURITY;
ALTER TABLE body_metrics    ENABLE ROW LEVEL SECURITY;
ALTER TABLE nutrition_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE nutrition_logs  ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_plans   ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_logs    ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_tasks     ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_logs   ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements    ENABLE ROW LEVEL SECURITY;
ALTER TABLE streaks         ENABLE ROW LEVEL SECURITY;
ALTER TABLE xp_ledger       ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications   ENABLE ROW LEVEL SECURITY;

-- Create policies (user can CRUD their own rows)
DO $$
DECLARE
  tbl TEXT;
  tables TEXT[] := ARRAY[
    'profiles','social_links','fitness_goals','body_metrics',
    'nutrition_plans','nutrition_logs','workout_plans','workout_logs',
    'daily_tasks','progress_logs','progress_photos','achievements',
    'streaks','xp_ledger','notifications'
  ];
BEGIN
  FOREACH tbl IN ARRAY tables LOOP
    EXECUTE format('
      CREATE POLICY "Users manage own %I" ON %I
        FOR ALL USING (auth.uid() = user_id)
        WITH CHECK (auth.uid() = user_id);
    ', tbl, tbl);
  END LOOP;
END $$;

-- ─── Indexes ─────────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_progress_logs_user_date   ON progress_logs(user_id, logged_at DESC);
CREATE INDEX IF NOT EXISTS idx_workout_logs_user_date    ON workout_logs(user_id, completed_at DESC);
CREATE INDEX IF NOT EXISTS idx_nutrition_logs_user_date  ON nutrition_logs(user_id, logged_at DESC);
CREATE INDEX IF NOT EXISTS idx_xp_ledger_user            ON xp_ledger(user_id, earned_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_user_unread ON notifications(user_id, read, created_at DESC);

-- ─── Updated_at auto-trigger ─────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

DO $$
DECLARE tbl TEXT;
DECLARE tables TEXT[] := ARRAY['profiles','social_links','fitness_goals','body_metrics'];
BEGIN
  FOREACH tbl IN ARRAY tables LOOP
    EXECUTE format('
      DROP TRIGGER IF EXISTS trg_updated_at_%I ON %I;
      CREATE TRIGGER trg_updated_at_%I BEFORE UPDATE ON %I
        FOR EACH ROW EXECUTE FUNCTION update_updated_at();
    ', tbl, tbl, tbl, tbl);
  END LOOP;
END $$;
