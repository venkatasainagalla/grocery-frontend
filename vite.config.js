import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Sends /api calls to the backend, the same job Nginx will do on the server.
  server: { proxy: { '/api': 'http://127.0.0.1:8000' } },
})
