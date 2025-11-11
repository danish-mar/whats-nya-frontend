/**
 * File: Theme Store
 * Description: Zustand store for theme management
 * Path: ./client/src/store/themeStore.ts
 */

import { create } from 'zustand';
import { ThemeConfig, ThemeMode } from '@/types';
import { storage, STORAGE_KEYS } from '@/utils/storage';
import { applyTheme, getSystemTheme } from '@/utils/theme';

interface ThemeState extends ThemeConfig {
  setMode: (mode: ThemeMode) => void;
  setAccentColor: (color: string) => void;
  setWallpaper: (url: string, blur?: number, opacity?: number) => void;
  removeWallpaper: () => void;
  loadTheme: () => void;
}

const DEFAULT_THEME: ThemeConfig = {
  mode: 'auto',
  accentColor: '147 51 234', // Lavender purple
  wallpaper: undefined,
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  ...DEFAULT_THEME,

  setMode: (mode) => {
    set({ mode });
    
    const effectiveMode = mode === 'auto' ? getSystemTheme() : mode;
    applyTheme(get().accentColor, effectiveMode);
    
    storage.set(STORAGE_KEYS.THEME_CONFIG, get());
  },

  setAccentColor: (color) => {
    set({ accentColor: color });
    
    const mode = get().mode;
    const effectiveMode = mode === 'auto' ? getSystemTheme() : mode;
    applyTheme(color, effectiveMode);
    
    storage.set(STORAGE_KEYS.THEME_CONFIG, get());
  },

  setWallpaper: (url, blur = 0, opacity = 100) => {
    set({
      wallpaper: { url, blur, opacity },
    });
    storage.set(STORAGE_KEYS.THEME_CONFIG, get());
  },

  removeWallpaper: () => {
    set({ wallpaper: undefined });
    storage.set(STORAGE_KEYS.THEME_CONFIG, get());
  },

  loadTheme: () => {
    const saved = storage.get<ThemeConfig>(STORAGE_KEYS.THEME_CONFIG);
    
    if (saved) {
      set(saved);
      const effectiveMode = saved.mode === 'auto' ? getSystemTheme() : saved.mode;
      applyTheme(saved.accentColor, effectiveMode);
    } else {
      // Apply default theme
      applyTheme(DEFAULT_THEME.accentColor, getSystemTheme());
    }
  },
}));

// Listen to system theme changes
if (typeof window !== 'undefined') {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    const theme = useThemeStore.getState();
    if (theme.mode === 'auto') {
      applyTheme(theme.accentColor, getSystemTheme());
    }
  });
}
