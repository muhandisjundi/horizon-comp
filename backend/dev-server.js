// Server pengembangan lokal: menjalankan file di api/*.js persis seperti
// fungsi Vercel (export GET/POST/OPTIONS yang menerima Request, mengembalikan Response).
// Jalankan: npm run dev  →  http://localhost:3001/api/health
import { createServer } from 'node:http'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const PORT = Number(process.env.PORT || 3001)
const API_DIR = join(import.meta.dirname, 'api')

async function toRequest(req) {
  const chunks = []
  for await (const c of req) chunks.push(c)
  const body = chunks.length ? Buffer.concat(chunks) : undefined
  const headers = new Headers()
  for (const [k, v] of Object.entries(req.headers)) {
    if (Array.isArray(v)) v.forEach((x) => headers.append(k, x))
    else if (v != null) headers.set(k, v)
  }
  return new Request(`http://${req.headers.host}${req.url}`, {
    method: req.method,
    headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body,
  })
}

async function send(res, response) {
  res.statusCode = response.status
  response.headers.forEach((v, k) => res.setHeader(k, v))
  res.end(Buffer.from(await response.arrayBuffer()))
}

createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://x')
    const name = pathname.match(/^\/api\/([a-z0-9-]+)\/?$/)?.[1]
    const file = name && join(API_DIR, `${name}.js`)
    if (!file || !existsSync(file)) return send(res, Response.json({ error: 'Tidak ditemukan.' }, { status: 404 }))

    const mod = await import(pathToFileURL(file).href)
    const handler = mod[req.method]
    if (!handler) return send(res, Response.json({ error: 'Metode tidak didukung.' }, { status: 405 }))

    const started = Date.now()
    const response = await handler(await toRequest(req))
    console.log(`${req.method} ${pathname} → ${response.status} (${Date.now() - started} ms)`)
    await send(res, response)
  } catch (e) {
    console.error(e)
    await send(res, Response.json({ error: 'Kesalahan server dev.' }, { status: 500 }))
  }
}).listen(PORT, () => console.log(`Backend dev: http://localhost:${PORT}/api/health`))
