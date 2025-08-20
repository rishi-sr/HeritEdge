import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    allowedHosts: [
      'wondering-popularity-anticipated-locale.trycloudflare.com'
    ],
    proxy: {
      '/login': 'http://localhost:8000',
      '/signup': 'http://localhost:8000'
    }
  },
  
})


