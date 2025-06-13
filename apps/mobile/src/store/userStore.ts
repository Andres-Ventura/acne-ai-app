import { create } from 'zustand';

export interface User {
  id?: string;
  name?: string;
  email?: string;
  // Flexible: any additional profile or onboarding fields
  [key: string]: any;
}

interface UserState {
  user: User | null;
  setUser: (u: User | null) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>(set => ({
  user: null,
  setUser: user => set({ user }),
  clearUser: () => set({ user: null }),
})); 