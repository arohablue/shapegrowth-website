import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    // Three HTML entries: the live page, the dev page (hardware first) and the
    // standalone growth-field page. hardware.html is static, under public/.
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        dev: fileURLToPath(new URL('./dev.html', import.meta.url)),
        growthfield: fileURLToPath(new URL('./growthfield.html', import.meta.url)),
        real_growth: fileURLToPath(new URL('./real_growth.html', import.meta.url)),
      },
    },
  },
})
