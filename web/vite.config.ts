import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    // while developing, passes /health on to flask on port 5000
    proxy: {
      '/health': 'http://127.0.0.1:5000',
    },
  },
})
