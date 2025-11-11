/**
 * File: Vite Configuration
 * Description: Vite config with Tailwind CSS v4
 * Path: ./client/vite.config.ts
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0', // Listen on all network interfaces
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://192.168.1.72:3080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/v1'),
      },
      '/socket.io': {
        target: 'http://192.168.1.72:3080',
        changeOrigin: true,
        ws: true,
      },
    },
  },
});
