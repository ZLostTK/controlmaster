import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base: GitHub Pages sirve el sitio en /controlmaster/
export default defineConfig({
  plugins: [react()],
  base: '/controlmaster/',
})
