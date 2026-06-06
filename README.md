<div align="center">

# ⚡ GYMOS AI

### Your AI Fitness & Nutrition Operating System

*Personalized workouts · Smart meal plans · AI coaching · Daily accountability*

![Version](https://img.shields.io/badge/version-1.0.0-ff4d2e)
![React](https://img.shields.io/badge/React-18-61dafb)
![Node](https://img.shields.io/badge/Node-18+-339933)
![License](https://img.shields.io/badge/license-MIT-green)

</div>

---

## Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Coach** | Claude-powered chat coach, fully aware of your profile |
| 🏋️ **Workout Generator** | PPL, Upper/Lower, Arnold Split — by experience level |
| 🍗 **Smart Meal Planner** | 7-meal plans for Non-Veg / Veg / Eggetarian / Vegan |
| 💊 **Supplement Analyzer** | Personalised doses with Indian pricing context |
| 📊 **Body Analysis** | BMI, BMR, TDEE, macros, water — all computed instantly |
| 🎯 **Daily Missions** | XP-earning tasks: water, workout, protein, sleep, steps |
| 🔥 **Streak System** | 7-day, 30-day, and custom streaks with badge unlocks |
| 🏆 **Achievements** | 9+ badges unlocked by XP milestones and consistency |
| 💰 **Budget Optimizer** | Protein-per-rupee rankings for Indian food sources |
| 🎨 **6 Themes** | Gym Red, Dark, AMOLED, Cyber Green, Gym Blue, Neon |
| 📱 **PWA** | Install on Android & iOS, offline support, push notifications |
| 📈 **Progress Tracking** | Weight/calorie/workout charts + progress photo timeline |

---

## Tech Stack

### Frontend
- **React 18** + **Vite 5** — Fast build tooling
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **Zustand** — Lightweight state management with persistence
- **Recharts** — Progress charts
- **vite-plugin-pwa** — PWA + service worker

### Backend
- **Node.js** + **Express** — REST API
- **Anthropic SDK** — Claude AI integration
- **Helmet** + **CORS** — Security headers
- **express-rate-limit** — API protection
- **express-validator** — Input validation

### Infrastructure
- **Supabase** — PostgreSQL + Auth + Storage + RLS
- **Vercel** — Frontend hosting + CDN
- **Render** — Backend hosting

---

## Quick Start

```bash
# 1. Clone
git clone https://github.com/yourusername/gymos-ai && cd gymos-ai

# 2. Backend
cd backend && cp .env.example .env
# → fill ANTHROPIC_API_KEY and SUPABASE_* in .env
npm install && npm run dev

# 3. Frontend (new terminal)
cd frontend && cp .env.example .env
# → fill VITE_SUPABASE_* in .env
npm install && npm run dev

# Open http://localhost:5173
```

---

## Project Structure

```
gymos-ai/
├── frontend/               # React + Vite app
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── pages/          # Route-level pages
│       ├── store/          # Zustand stores (5)
│       ├── utils/          # Fitness calculators
│       ├── constants/      # Workout data, supplement data
│       ├── services/       # Supabase + AI services
│       ├── layouts/        # AppLayout (nav)
│       └── styles/         # Global CSS + theme vars
│
├── backend/                # Node.js + Express API
│   └── src/
│       ├── controllers/    # Request handlers (6)
│       ├── routes/         # Express routers (7)
│       ├── middleware/      # Auth, rate limit, validate, errors
│       ├── ai/             # Claude service + prompt builder
│       ├── config/         # Env, Supabase, Anthropic
│       ├── utils/          # Fitness calc, logger
│       └── database/       # schema.sql
│
└── docs/                   # Architecture + Deployment guides
```

---

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the complete step-by-step guide.

**TL;DR:**
1. Run `database/schema.sql` in Supabase SQL Editor
2. Deploy backend to Render (set env vars)
3. Deploy frontend to Vercel (set env vars)

---

## License

MIT — built with ⚡ by GYMOS AI
