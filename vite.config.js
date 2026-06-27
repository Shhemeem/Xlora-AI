import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/Xlora-AI/', // Replace Xlora-AI if your repository name is different
  plugins: [
    react(),
    tailwindcss(),
  ],
})