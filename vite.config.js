import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createContactHandler } from './server/contact.js'

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  const contact = createContactHandler({ env })
  const middleware = server => {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split('?')[0] === '/api/contact') return contact(req, res)
      next()
    })
  }
  return {
    plugins: [react(), { name: 'portfolio-contact', configureServer: middleware, configurePreviewServer: middleware }],
    build: { rollupOptions: { output: { manualChunks(id) {
      if (id.includes('node_modules/three/') || id.includes('node_modules/@react-three/')) return 'three-vendor'
    } } } },
  }
})
