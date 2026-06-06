import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useProgressStore = create(
  persist(
    (set, get) => ({
      weightLog: [],
      calorieLog: [],
      tasks: {
        water: false, workout: false, protein: false, sleep: false, steps: false
      },
      taskHistory: [],

      logWeight: (weight) => set((s) => ({
        weightLog: [{ weight, date: new Date().toISOString() }, ...s.weightLog].slice(0, 180)
      })),
      logCalories: (cals) => set((s) => ({
        calorieLog: [{ cals, date: new Date().toISOString() }, ...s.calorieLog].slice(0, 180)
      })),
      toggleTask: (taskId) => set((s) => ({
        tasks: { ...s.tasks, [taskId]: !s.tasks[taskId] }
      })),
      resetDailyTasks: () => set({ tasks: { water: false, workout: false, protein: false, sleep: false, steps: false } }),
      getCompletedCount: () => Object.values(get().tasks).filter(Boolean).length,
    }),
    { name: 'gymos-progress' }
  )
);
