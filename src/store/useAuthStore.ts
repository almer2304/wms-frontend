import { create } from 'zustand';
import { User } from '@/lib/types';
import Cookies from 'js-cookie';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => Promise<void>;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setAuth: (user, token) => {
    Cookies.set('token', token, { expires: 1 }); // 1 day
    Cookies.set('user', JSON.stringify(user), { expires: 1 });
    set({ user, isAuthenticated: true });
  },
  logout: async () => {
    try {
      const { api } = await import('@/lib/api');
      await api.post('/logout');
    } catch (e) {
      // Ignore errors
    }
    Cookies.remove('token');
    Cookies.remove('user');
    set({ user: null, isAuthenticated: false });
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  },
  initialize: () => {
    try {
      const token = Cookies.get('token');
      const userStr = Cookies.get('user');
      if (token && userStr) {
        set({ user: JSON.parse(userStr), isAuthenticated: true });
      } else {
        set({ user: null, isAuthenticated: false });
      }
    } catch (e) {
      Cookies.remove('token');
      Cookies.remove('user');
      set({ user: null, isAuthenticated: false });
    }
  },
}));
