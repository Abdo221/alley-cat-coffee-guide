import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// public/ holds the config and the menu data. Vite serves it as plain static files
// and copies it unchanged into the build, so neither is ever compiled into the code.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    include: ['tests/**/*.test.ts'],
  },
});
