// Klien backend: unggah PDF → storyboard, lalu storyboard → scene.
// Saat pengembangan memakai proxy Vite (/api → localhost:3001).
// Di produksi isi VITE_API_URL dengan alamat backend, mis. https://horizon-backend.vercel.app
import { parseScene } from '@horizon/shared/schema/scene'
import { parseStoryboard } from '@horizon/shared/schema/storyboard'

const BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')
export const MAX_PDF_BYTES = 4 * 1024 * 1024

async function call(path, init) {
  let res
  try {
    res = await fetch(`${BASE}/api/${path}`, init)
  } catch {
    throw new Error('Tidak bisa terhubung ke server. Periksa koneksi atau pastikan backend berjalan.')
  }
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(body.error ?? `Server membalas ${res.status}.`)
  return body
}

/** PDF → storyboard (Agent 1). Hasil divalidasi ulang di sisi klien. */
export async function requestStoryboard(file) {
  const form = new FormData()
  form.append('pdf', file, file.name)
  const body = await call('storyboard', { method: 'POST', body: form })
  const r = parseStoryboard(body.storyboard)
  if (!r.ok) throw new Error('Storyboard dari server tidak valid.')
  return r.storyboard
}

/** Storyboard + nomor scene → scene siap putar (Agent 2). */
export async function requestScene(storyboard, index) {
  const body = await call('scene', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ storyboard, index }),
  })
  const r = parseScene(body.scene)
  if (!r.ok) throw new Error('Scene dari server tidak valid.')
  return r.scene
}
