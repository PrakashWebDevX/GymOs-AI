import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      isAuthenticated: false,
      isLoading: false,

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setSession: (session) => set({ session }),
      setLoading: (isLoading) => set({ isLoading }),

      logout: () => set({ user: null, session: null, isAuthenticated: false }),
    }),
    { name: 'gymos-auth', partialize: (s) => ({ user: s.user, session: s.session, isAuthenticated: s.isAuthenticated }) }
  )
);
