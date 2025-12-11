/**
 * Vite Configuration
 * 
 * This file configures the Vite build tool for the project.
 * For GitHub Pages deployment, the base path should be set to your repository name.
 */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Base path for GitHub Pages (change to your repository name if not using username.github.io)
  base: '/',
  server: {
    port: 3000,
    open: true
  },
  // Build configuration
  build: {
    outDir: 'dist', // Output directory for production build
    sourcemap: false, // Disable source maps for smaller build size
  }
})

