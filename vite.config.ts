import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  root: 'workbench',
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      '@poetic/ui/editor': fileURLToPath(new URL('./src/editor.ts', import.meta.url)),
      '@poetic/ui/charts': fileURLToPath(new URL('./src/charts.ts', import.meta.url)),
      '@poetic/ui/tree': fileURLToPath(new URL('./src/tree.ts', import.meta.url)),
      '@poetic/ui/dither': fileURLToPath(new URL('./src/lib/dither/index.ts', import.meta.url)),
      '@poetic/ui/glass': fileURLToPath(new URL('./src/glass.ts', import.meta.url)),
      '@poetic/ui/blocks': fileURLToPath(new URL('./src/blocks.ts', import.meta.url)),
      '@poetic/ui/icons': fileURLToPath(new URL('./src/icons.ts', import.meta.url)),
      '@poetic/ui/agent': fileURLToPath(new URL('./src/agent.ts', import.meta.url)),
      '@poetic/ui': fileURLToPath(new URL('./src/index.ts', import.meta.url)),
    },
  },
  server: {
    port: 5180,
    strictPort: false,
  },
})
