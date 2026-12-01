import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages serves this site from /portfolio/. Vercel serves it from the root.
export default defineConfig({
  base: process.env.VERCEL === '1' ? '/' : '/portfolio/',
  plugins: [react()],
});
