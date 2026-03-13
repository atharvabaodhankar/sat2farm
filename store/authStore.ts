import { create } from 'zustand';
import { setToken, removeToken } from '../services/storage/authStorage';

interface User {
  id: string;
  name: string;
  phone?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (userData: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  login: async (user, token) => {
    await setToken(token);
    set({ user, token, isAuthenticated: true });
  },
  logout: async () => {
    await removeToken();
    set({ user: null, token: null, isAuthenticated: false });
  },
}));
