import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/ai-solution/',
  server: {
    proxy: {
      '/ai-solution/api': {
        target: 'http://localhost',
        changeOrigin: true,
      },
    },
  },
})
