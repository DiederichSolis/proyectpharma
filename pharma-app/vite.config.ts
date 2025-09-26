// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),    
  ],
  resolve: {
    alias: {
      '@components': path.resolve(__dirname, 'src/components'),
      '@hooks':      path.resolve(__dirname, 'src/hooks'),
      '@lib':        path.resolve(__dirname, 'src/lib'),
      '@pages':      path.resolve(__dirname, 'src/pages'),
      '@types':      path.resolve(__dirname, 'src/types'),
      '@utils':      path.resolve(__dirname, 'src/utils'),
      '@assets':     path.resolve(__dirname, 'src/assets'),
    },
  },
})