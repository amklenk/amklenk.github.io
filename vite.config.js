import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages serves this site from the root of https://amklenk.github.io/
  // (this repo is named amklenk.github.io, GitHub's special name for an account's root site)
  base: '/',
  build: {
    // keep CRA's output folder so the deploy script and .gitignore stay the same
    outDir: 'build',
  },
  server: {
    port: 3000,
  },
});
