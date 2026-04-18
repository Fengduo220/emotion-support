import { create } from 'zustand';
import { authApi } from '@/services/api/authApi';

type User = {
  id: string;
  name: string;
  account: string;
  avatar: string;
};

type AuthState = {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  loginError: string | null;
  login: (account: string, password: string) => Promise<void>;
  logout: () => void;
  hydrate: () => void;
};

const TOKEN_KEY = 'jingmo_token';
const USER_KEY = 'jingmo_user';

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  loginError: null,

  login: async (account, password) => {
    try {
      const result = await authApi.login({ account, password });

      localStorage.setItem(TOKEN_KEY, result.token);
      localStorage.setItem(USER_KEY, JSON.stringify(result.user));

      set({
        token: result.token,
        user: result.user,
        isAuthenticated: true,
        loginError: null,
      });
    } catch (error) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);

        set({
          token: null,
          user: null,
          loginError: error instanceof Error ? error.message : '登录失败',
          isAuthenticated: false,
        });
        throw error;
      }
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    set({
      token: null,
      user: null,
      isAuthenticated: false,
      loginError: null,
    });
  },

  hydrate: () => {
    const token = localStorage.getItem(TOKEN_KEY);
    const userRaw = localStorage.getItem(USER_KEY);

    if (!token || !userRaw) {
      return;
    }

    try {
      const user = JSON.parse(userRaw);
      set({
        token,
        user,
        isAuthenticated: true,
        loginError: null,
      });
    } catch (error) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);

        set({
          token: null,
          user: null,
          loginError: error instanceof Error ? error.message : '登录失败',
          isAuthenticated: false,
        });
        throw error;
      }
  },
}));