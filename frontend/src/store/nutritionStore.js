import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useNutritionStore = create(
  persist(
    (set, get) => ({
      mealLogs: [],
      currentMealPlan: null,
      waterLog: 0,
      waterGoal: 3.0,

      setMealPlan: (plan) => set({ currentMealPlan: plan }),
      logMeal: (meal) => set((s) => ({ mealLogs: [{ ...meal, loggedAt: new Date().toISOString() }, ...s.mealLogs].slice(0, 100) })),
      addWater: (amount) => set((s) => ({ waterLog: Math.min(s.waterLog + amount, s.waterGoal + 1) })),
      resetWater: () => set({ waterLog: 0 }),
      setWaterGoal: (goal) => set({ waterGoal: goal }),
    }),
    { name: 'gymos-nutrition' }
  )
);
