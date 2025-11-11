/**
 * File: Local Storage Utility
 * Description: Type-safe localStorage wrapper
 * Path: ./client/src/utils/storage.ts
 */

export const storage = {
  get: <T>(key: string, defaultValue?: T): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue ?? null;
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error);
      return defaultValue ?? null;
    }
  },

  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
    }
  },

  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  },

  clear: (): void => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  },
};

// Storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'nya_auth_token',
  REFRESH_TOKEN: 'nya_refresh_token',
  THEME_CONFIG: 'nya_theme_config',
  WALLPAPER: 'nya_wallpaper',
  ACTIVE_SESSION: 'nya_active_session',
  UI_STATE: 'nya_ui_state',
} as const;
