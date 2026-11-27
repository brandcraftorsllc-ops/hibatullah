import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The API (form submissions) runs in a separate Node process during development
// (server/index.js on API_PORT, default 3001). Vite proxies /api to it.
const apiPort = process.env.API_PORT || 3001;

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': `http://localhost:${apiPort}`,
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
  },
});
