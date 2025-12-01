import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/coop-white/',
  server: {
    host: '127.0.0.1',
    allowedHosts: ['baptist-regulatory-reef-mortgage.trycloudflare.com'],
  },
})
