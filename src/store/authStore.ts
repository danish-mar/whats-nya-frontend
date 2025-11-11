/**
 * File: Auth Store (Fixed persistence)
 * Path: ./client/src/store/authStore.ts
 */

import { create } from 'zustand';
import { User, AuthTokens } from '@/types';
import { storage, STORAGE_KEYS } from '@/utils/storage';

interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  setUser: (user: User) => void;
  setTokens: (tokens: AuthTokens) => void;
  logout: () => void;
  loadAuth: () => void;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  tokens: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => {
    set({ user, isAuthenticated: true, isLoading: false });
  },

  setTokens: (tokens) => {
    set({ tokens });
    storage.set(STORAGE_KEYS.AUTH_TOKEN, tokens.accessToken);
    storage.set(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
  },

  logout: () => {
    set({ user: null, tokens: null, isAuthenticated: false });
    storage.remove(STORAGE_KEYS.AUTH_TOKEN);
    storage.remove(STORAGE_KEYS.REFRESH_TOKEN);
    storage.remove(STORAGE_KEYS.ACTIVE_SESSION);
  },

  loadAuth: () => {
    const accessToken = storage.get<string>(STORAGE_KEYS.AUTH_TOKEN);
    const refreshToken = storage.get<string>(STORAGE_KEYS.REFRESH_TOKEN);
    
    if (accessToken && refreshToken) {
      set({ 
        tokens: { accessToken, refreshToken },
        isAuthenticated: true, // Mark as authenticated
        isLoading: false,
      });
    } else {
      set({ isLoading: false });
    }
  },

  // New method to fetch user profile
  initialize: async () => {
    const state = get();
    if (state.tokens && !state.user) {
      try {
        // You can fetch user profile here if you have an endpoint
        // For now, just mark as authenticated
        set({ isAuthenticated: true, isLoading: false });
      } catch (error) {
        console.error('Failed to initialize auth:', error);
        get().logout();
      }
    } else {
      set({ isLoading: false });
    }
  },
}));
