import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createContactHandler } from './contact.js'

const root = fileURLToPath(new URL('../dist/', import.meta.url)).replace(/[\\/]$/, '')
const contact = createContactHandler()
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.woff2': 'font/woff2' }
const server = createServer(async (req, res) => {
  let path
  try { path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname) } catch { res.writeHead(400); res.end(); return }
  if (path === '/api/contact') return contact(req, res)
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end(); return }
  const file = resolve(root, '.' + (path === '/' ? '/index.html' : path))
  if (!file.startsWith(root + sep)) { res.writeHead(404); res.end(); return }
  try {
    const info = await stat(file)
    if (!info.isFile()) throw new Error('Not a file')
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Content-Length': info.size })
    if (req.method === 'HEAD') res.end()
    else createReadStream(file).pipe(res)
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Page not found</title><body style="background:#0a101c;color:#fff;font:18px system-ui;padding:8vw"><h1>Page not found</h1><a style="color:#72afff" href="/">Return to portfolio</a></body></html>')
  }
})
const port = Number(process.env.PORT || 3000)
server.listen(port, () => console.log('Portfolio listening on http://localhost:' + port))
