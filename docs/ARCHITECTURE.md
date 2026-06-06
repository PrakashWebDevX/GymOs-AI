# GYMOS AI — Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         GYMOS AI                                 │
├──────────────────┬──────────────────┬───────────────────────────┤
│   Frontend       │   Backend        │   External Services       │
│   React + Vite   │   Node + Express │                           │
│   Tailwind CSS   │                  │   ┌─────────────────┐     │
│   Framer Motion  │   ┌────────────┐ │   │ Anthropic Claude│     │
│   Zustand        │   │Controllers │ │◄──│ (AI Coach)      │     │
│   ────────────── │   ├────────────┤ │   └─────────────────┘     │
│   Pages:         │   │ Services   │ │                           │
│   • Onboarding   │   ├────────────┤ │   ┌─────────────────┐     │
│   • Dashboard    │◄──│ Routes     │ │   │    Supabase     │     │
│   • Workout      │   ├────────────┤ │◄──│  PostgreSQL DB  │     │
│   • Nutrition    │   │ Middleware │ │   │  Auth + Storage │     │
│   • Supplements  │   ├────────────┤ │   └─────────────────┘     │
│   • Progress     │   │ AI Module  │ │                           │
│   • AI Coach     │   └────────────┘ │   ┌─────────────────┐     │
│   • Profile      │                  │   │    Vercel CDN   │     │
│                  │                  │◄──│  (Frontend Host)│     │
│   Stores:        │                  │   └─────────────────┘     │
│   • authStore    │                  │                           │
│   • userStore    │                  │   ┌─────────────────┐     │
│   • workoutStore │                  │   │    Render.com   │     │
│   • nutritionStore│                 │◄──│  (Backend Host) │     │
│   • progressStore│                  │   └─────────────────┘     │
│   • themeStore   │                  │                           │
└──────────────────┴──────────────────┴───────────────────────────┘
```

## Data Flow

```
User Input → React Component → Zustand Store → API Service
    → Express Controller → Claude AI Service → Anthropic API
    → Response → Store Update → UI Re-render
```

## Key Design Decisions

### 1. Offline-First with Zustand Persist
All user data (profile, metrics, tasks, workouts) persists to localStorage via
Zustand's `persist` middleware. The app is fully functional offline after first load.

### 2. Metrics Computed Client-Side
BMR, TDEE, macros, and fitness scores are calculated in the browser using the
`fitnessCalculator.js` utility. No network request needed for metric updates.

### 3. AI as Enhancement, Not Dependency
The Claude AI Coach enriches the experience but every feature degrades gracefully
without it. Fallback responses are provided if the API is unavailable.

### 4. Row-Level Security
Every Supabase table has RLS enabled. Users can only read/write their own rows,
enforced at the database level — not just application logic.

### 5. PWA for Mobile-Native Feel
Vite PWA plugin generates service worker + manifest automatically. Supports:
- Install to home screen (Android + iOS)
- Offline mode with cached shell
- Push notifications for daily reminders
