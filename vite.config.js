import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages serves this site from https://amklenk.github.io/AK-React-Portfolio/
  base: '/AK-React-Portfolio/',
  build: {
    // keep CRA's output folder so the deploy script and .gitignore stay the same
    outDir: 'build',
  },
  server: {
    port: 3000,
  },
});
