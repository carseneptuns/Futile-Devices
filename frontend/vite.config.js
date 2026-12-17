import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // 127.0.0.1 (not "localhost") avoids IPv6 mismatches with Flask on Windows.
  const proxy = {
    '/api': { target: env.API_PROXY_TARGET || 'http://127.0.0.1:5000', changeOrigin: true },
  }
  return {
    plugins: [react(), tailwindcss()],
    // Tailwind runs as a Vite plugin. This stops Vite loading any postcss.config.js it finds.
    css: { postcss: {} },
    server: { port: 5173, strictPort: true, proxy },
    preview: { port: 4173, proxy },
  }
})
