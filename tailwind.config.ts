/**
 * File: Tailwind Configuration
 * Description: Tailwind CSS v4 configuration
 * Path: ./client/tailwind.config.ts
 */

import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;
