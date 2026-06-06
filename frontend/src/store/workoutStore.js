import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWorkoutStore = create(
  persist(
    (set, get) => ({
      currentDay: 0,
      completedExercises: {},
      workoutHistory: [],
      activeWorkout: null,
      workoutStartTime: null,

      setCurrentDay: (day) => set({ currentDay: day }),
      toggleExercise: (dayKey, exIdx) => {
        const key = `${dayKey}-${exIdx}`;
        set((s) => {
          const next = { ...s.completedExercises };
          next[key] ? delete next[key] : (next[key] = true);
          return { completedExercises: next };
        });
      },
      startWorkout: () => set({ workoutStartTime: Date.now() }),
      completeWorkout: (dayLabel) => {
        const duration = get().workoutStartTime ? Math.round((Date.now() - get().workoutStartTime) / 60000) : 45;
        const entry = { date: new Date().toISOString(), day: dayLabel, duration, xpEarned: 50 };
        set((s) => ({
          workoutHistory: [entry, ...s.workoutHistory].slice(0, 90),
          completedExercises: {},
          workoutStartTime: null,
        }));
        return entry;
      },
      clearExercises: () => set({ completedExercises: {} }),
    }),
    { name: 'gymos-workout' }
  )
);
