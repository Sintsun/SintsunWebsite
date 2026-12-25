import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the repository root, so the build writes index.html,
// assets/ and images/ there. The page source lives in src/.
export default defineConfig({
  root: 'src',
  base: './',
  publicDir: '../public',
  plugins: [react()],
  build: { outDir: '..', emptyOutDir: false },
})
