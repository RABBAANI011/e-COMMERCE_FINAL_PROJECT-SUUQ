import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './', // relative paths, so the built site works in any folder or host
  plugins: [react(), tailwindcss()],
});
