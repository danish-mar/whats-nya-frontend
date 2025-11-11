/**
 * File: Theme Utilities
 * Description: Theme color manipulation and conversion
 * Path: ./client/src/utils/theme.ts
 */

export const hexToRgb = (hex: string): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '147 51 234'; // Default purple
  
  return `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`;
};

export const rgbToHex = (rgb: string): string => {
  const [r, g, b] = rgb.split(' ').map(Number);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

export const applyTheme = (accentColor: string, mode: 'light' | 'dark'): void => {
  const root = document.documentElement;
  
  // Set accent color
  root.style.setProperty('--accent-color', accentColor);
  
  // Calculate hover color (slightly darker)
  const [r, g, b] = accentColor.split(' ').map(Number);
  const hoverColor = `${Math.max(0, r - 20)} ${Math.max(0, g - 20)} ${Math.max(0, b - 20)}`;
  root.style.setProperty('--accent-hover', hoverColor);
  
  // Set theme mode
  if (mode === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }
};

export const getSystemTheme = (): 'light' | 'dark' => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};
