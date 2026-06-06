import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Dumbbell, Apple, Pill, TrendingUp, Bot, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Home',       icon: Home      },
  { id: 'workout',      label: 'Workout',    icon: Dumbbell  },
  { id: 'nutrition',    label: 'Nutrition',  icon: Apple     },
  { id: 'supplements',  label: 'Supps',      icon: Pill      },
  { id: 'progress',     label: 'Progress',   icon: TrendingUp},
  { id: 'ai',           label: 'AI',         icon: Bot       },
  { id: 'profile',      label: 'Profile',    icon: User      },
];

export function AppLayout({ children, activePage, onNavigate, xp, streak }) {
  return (
    <div className="min-h-screen bg-[var(--gym-bg)] text-[var(--gym-text)] flex flex-col">
      {/* Top Nav */}
      <nav className="sticky top-0 z-40 bg-[var(--gym-bg)]/95 backdrop-blur border-b border-[var(--gym-border)]">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 font-syne font-bold text-lg">
            <div className="w-7 h-7 bg-gradient-to-br from-[var(--gym-accent)] to-[var(--gym-accent2)] rounded-lg flex items-center justify-center text-xs">⚡</div>
            <span>GYMOS<span style={{ color: 'var(--gym-accent)' }}> AI</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 bg-[var(--gym-surface)] rounded-xl p-1">
            {NAV_ITEMS.map(item => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                    active ? 'bg-[var(--gym-accent)] text-white' : 'text-[var(--gym-muted)] hover:text-[var(--gym-text)]'
                  }`}
                >
                  <Icon size={13} />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* XP Badge */}
          <div className="flex items-center gap-2 bg-[var(--gym-surface)] border border-[var(--gym-border)] rounded-full px-3 py-1.5 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-[var(--gym-green)]" />
            <span>{xp?.toLocaleString()} XP</span>
            {streak > 0 && <span className="ml-1">🔥{streak}</span>}
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 pb-24 md:pb-8 pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--gym-bg)]/95 backdrop-blur border-t border-[var(--gym-border)]">
        <div className="flex items-center justify-around h-16 px-2">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all duration-150 ${
                  active ? 'text-[var(--gym-accent)]' : 'text-[var(--gym-muted)]'
                }`}
              >
                <Icon size={18} strokeWidth={active ? 2.5 : 1.5} />
                <span className="text-[9px] font-medium">{item.label}</span>
                {active && <span className="w-1 h-1 rounded-full bg-[var(--gym-accent)]" />}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
