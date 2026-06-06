# GYMOS AI — Deployment Guide

## Overview
| Layer    | Service | Free Tier |
|----------|---------|-----------|
| Frontend | Vercel  | ✅ Yes    |
| Backend  | Render  | ✅ Yes    |
| Database | Supabase| ✅ Yes    |
| AI       | Anthropic Claude | Pay-per-use |

---

## Step 1 — Supabase Setup

1. Go to [supabase.com](https://supabase.com) → New Project
2. Copy your **Project URL** and **anon key** (Settings → API)
3. Go to SQL Editor → paste and run `backend/src/database/schema.sql`
4. Enable Google OAuth: Authentication → Providers → Google → enable, add Client ID & Secret
5. Add your domain to: Authentication → URL Configuration → Site URL + Redirect URLs

---

## Step 2 — Backend on Render

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → New Web Service → connect repo
3. Set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Node Version**: 18+

4. Add Environment Variables (Render Dashboard → Environment):
```
PORT=3001
NODE_ENV=production
ANTHROPIC_API_KEY=sk-ant-...
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...
JWT_SECRET=<openssl rand -hex 64>
FRONTEND_URL=https://your-app.vercel.app
```

5. Deploy — your API will be at `https://gymos-api.onrender.com`

---

## Step 3 — Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) → Import Git Repository
2. Set:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Framework**: Vite

3. Add Environment Variables (Vercel Dashboard → Settings → Environment Variables):
```
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
VITE_API_URL=https://gymos-api.onrender.com/api
```

4. Deploy → live at `https://gymos-ai.vercel.app`

---

## Step 4 — Domain (Optional)

1. Buy domain (Namecheap, GoDaddy, etc.)
2. Vercel: Project → Domains → Add domain → follow DNS instructions
3. Update `FRONTEND_URL` in Render to your custom domain
4. Update Supabase redirect URLs

---

## Step 5 — Post-Deployment Checklist

- [ ] `/api/health` returns `{ status: "ok" }`
- [ ] Supabase RLS policies are active
- [ ] Google OAuth redirects correctly
- [ ] PWA installs on mobile (Android + iOS)
- [ ] Rate limiting is working (test with curl)
- [ ] Error monitoring set up (Sentry recommended)

---

## Local Development

```bash
# Clone the repo
git clone https://github.com/yourusername/gymos-ai

# Backend
cd backend
cp .env.example .env    # fill in your keys
npm install
npm run dev             # runs on :3001

# Frontend (new terminal)
cd frontend
cp .env.example .env    # fill in your keys
npm install
npm run dev             # runs on :5173
```

---

## Environment Variables Summary

### Frontend (`frontend/.env`)
| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `VITE_API_URL` | Backend API base URL |

### Backend (`backend/.env`)
| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 3001) |
| `ANTHROPIC_API_KEY` | Your Claude API key |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (secret!) |
| `JWT_SECRET` | 64+ char random string |
| `FRONTEND_URL` | Your deployed frontend URL |
