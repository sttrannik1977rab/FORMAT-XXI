import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    open: true,
  },
  resolve: {
    alias: {
      // '@' указывает на папку src
      '@': path.resolve(__dirname, './src'),
    },
  },
})
