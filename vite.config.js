import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'

// SPA fallback so deep links (e.g. /about) work on GitHub Pages
const spaFallback = () => ({
  name: 'spa-404-fallback',
  closeBundle() { copyFileSync('dist/index.html', 'dist/404.html') },
})

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/burgh-copy/' : '/',
  plugins: [react(), spaFallback()],
  server: { port: 4173, host: '0.0.0.0', allowedHosts: true },
  preview: { port: 4173, host: '0.0.0.0', allowedHosts: true },
})
