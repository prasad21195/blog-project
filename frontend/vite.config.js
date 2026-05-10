import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config - tells Vite how to build our React app
export default defineConfig({
  plugins: [react()],
})
