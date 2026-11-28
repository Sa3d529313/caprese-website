import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// On GitHub Pages the site lives under /<repo>/, set by the deploy workflow.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
