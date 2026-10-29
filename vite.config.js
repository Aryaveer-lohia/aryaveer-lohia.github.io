import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // GitHub Pages deployment via Actions uses the repo root URL.
  // base: '/' means all asset paths are absolute from the domain root.
  // If you deploy to a project page (username.github.io/repo-name/),
  // change this to: base: '/repo-name/'  — replace repo-name with your actual repository name.
  // For a custom domain or user page (username.github.io), keep base: '/'.
  base: '/',

  build: {
    // Increase chunk size warning threshold so Three.js doesn't trigger false alarms
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('three') || id.includes('@react-three')) {
            return 'three-bundle';
          }
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'react-vendor';
          }
        }
      }
    }
  }
})
