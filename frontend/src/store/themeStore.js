import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const THEMES = {
  gym_red:  { accent: '#ff4d2e', accent2: '#ff8c42', bg: '#0a0a0f', surface: '#111118', className: '' },
  dark:     { accent: '#7c3aed', accent2: '#a855f7', bg: '#0a0a12', surface: '#111120', className: 'theme-dark' },
  amoled:   { accent: '#ff4d2e', accent2: '#ff8c42', bg: '#000000', surface: '#0a0a0a', className: 'theme-amoled' },
  cyber:    { accent: '#00e676', accent2: '#69f0ae', bg: '#0a110a', surface: '#0f180f', className: 'theme-cyber' },
  gym_blue: { accent: '#448aff', accent2: '#82b1ff', bg: '#0a0f1a', surface: '#0f1520', className: 'theme-blue' },
  neon:     { accent: '#e040fb', accent2: '#ea80fc', bg: '#120a1a', surface: '#180f20', className: 'theme-neon' },
};

export const useThemeStore = create(
  persist(
    (set, get) => ({
      current: 'gym_red',
      themes: THEMES,
      setTheme: (name) => {
        const theme = THEMES[name];
        if (!theme) return;
        const root = document.documentElement;
        root.style.setProperty('--gym-accent', theme.accent);
        root.style.setProperty('--gym-accent2', theme.accent2);
        root.style.setProperty('--gym-bg', theme.bg);
        root.style.setProperty('--gym-surface', theme.surface);
        // Remove all theme classes and apply new one
        Object.values(THEMES).forEach(t => t.className && root.classList.remove(t.className));
        if (theme.className) root.classList.add(theme.className);
        set({ current: name });
      },
      getTheme: () => THEMES[get().current] ?? THEMES.gym_red,
    }),
    { name: 'gymos-theme' }
  )
);
