import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <-- 1. Import plugin ini

// https://js.dev
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss() // <-- 2. Daftarkan plugin di sini
  ],
})
