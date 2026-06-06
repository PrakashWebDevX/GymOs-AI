import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateMetrics } from '../utils/fitnessCalculator.js';
import { getXPLevel } from '../utils/fitnessCalculator.js';

const DEFAULT_PROFILE = {
  name: '', age: 25, gender: 'male', height: 175, weight: 70,
  bodyFat: null, goal: 'muscle_gain', activityLevel: 'moderate',
  foodPreference: 'non_veg', experience: 'beginner', budget: '200',
  onboardingComplete: false,
};

export const useUserStore = create(
  persist(
    (set, get) => ({
      profile: DEFAULT_PROFILE,
      metrics: null,
      xp: 0,
      streak: 0,
      totalWorkouts: 0,
      theme: 'gym_red',

      setProfile: (profile) => {
        const metrics = generateMetrics(profile);
        set({ profile: { ...get().profile, ...profile, onboardingComplete: true }, metrics });
      },
      updateProfile: (updates) => {
        const newProfile = { ...get().profile, ...updates };
        const metrics = generateMetrics(newProfile);
        set({ profile: newProfile, metrics });
      },
      addXP: (amount) => set((s) => ({ xp: s.xp + amount })),
      incrementStreak: () => set((s) => ({ streak: s.streak + 1 })),
      resetStreak: () => set({ streak: 0 }),
      incrementWorkouts: () => set((s) => ({ totalWorkouts: s.totalWorkouts + 1 })),
      setTheme: (theme) => set({ theme }),
      getLevelInfo: () => getXPLevel(get().xp),
    }),
    { name: 'gymos-user' }
  )
);
