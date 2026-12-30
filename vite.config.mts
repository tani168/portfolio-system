import { defineConfig } from 'vite';

// Only Storybook reads this file: the site is built by Next.js. Without it,
// Storybook copies public/ into its output, which is inside public/ and fails.
export default defineConfig({
  publicDir: false,
});
