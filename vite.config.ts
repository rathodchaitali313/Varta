import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    proxy: {
      // Mirrors the Vercel serverless route in api/explain-notice.ts so the
      // AI action works in local development too.
      '/api/explain-notice': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});
