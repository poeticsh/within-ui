import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  root: 'workbench',
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: { '@poetic/ui': fileURLToPath(new URL('./src/index.ts', import.meta.url)) },
  },
  server: {
    port: 5180,
    strictPort: false,
  },
})
