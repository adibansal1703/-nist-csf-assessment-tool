import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative links, so the site works at any address, including GitHub Pages.
  base: './',
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Lets the dev server read the outcome list in ../backend.
  server: { fs: { allow: ['..'] } },
})
