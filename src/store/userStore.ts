/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';
import usersData from '@/data/users.json';

interface UserWithPassword extends User {
  password: string;
}

interface UserStore {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id' | 'createdAt'>) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,

      login: async (email: string, password: string) => {
        const users = usersData as UserWithPassword[];
        const user = users.find(
          (u) => u.email === email && u.password === password
        );

        if (user) {
          const { password: _password, ...userWithoutPassword } = user;
          set({ user: userWithoutPassword, isLoggedIn: true });
          return true;
        }
        return false;
      },

      register: async (userData) => {
        const newUser: User = {
          ...userData,
          id: `user_${Date.now()}`,
          createdAt: new Date().toISOString(),
        };

        set({ user: newUser, isLoggedIn: true });
        return true;
      },

      logout: () => {
        set({ user: null, isLoggedIn: false });
      },

      updateProfile: (data) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        }));
      },
    }),
    {
      name: 'user-storage',
    }
  )
);
