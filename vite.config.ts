import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel e localhost servem na raiz ('/'); o GitHub Pages serve em /PET-SHOP/.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/PET-SHOP/' : '/',
})
