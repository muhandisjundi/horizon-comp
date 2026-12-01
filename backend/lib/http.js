// Pembantu HTTP bersama untuk semua endpoint (format Web standard Request/Response,
// dipakai oleh fungsi Vercel maupun server dev lokal).
import { getConfig } from './config.js'

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', ...headers } })

/** Kesalahan yang aman ditampilkan ke pengguna (tanpa detail internal). */
export class HttpError extends Error {
  constructor(status, message, extra) {
    super(message)
    this.status = status
    this.extra = extra
  }
}

function corsHeaders(request, allowedOrigins) {
  const origin = request.headers.get('origin')
  if (!origin || !allowedOrigins.includes(origin)) return {}
  return {
    'access-control-allow-origin': origin,
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    vary: 'Origin',
  }
}

// Pembatas laju sederhana di memori: per instans server, hilang saat restart.
// Cukup untuk menahan penyalahgunaan ringan; ganti dengan penyimpanan bersama bila perlu.
const hits = new Map()
function rateLimited(ip, limit) {
  const now = Date.now()
  const hour = 60 * 60 * 1000
  const list = (hits.get(ip) ?? []).filter((t) => now - t < hour)
  list.push(now)
  hits.set(ip, list)
  return list.length > limit
}

/**
 * Membungkus handler endpoint: CORS, preflight, rate limit, dan penanganan error.
 * @param {(request: Request, cfg: object) => Promise<Response>} handler
 * @param {{rateLimit?: boolean, bucket?: string, limit?: (cfg: object) => number}} [opts]
 *   bucket/limit: kuota terpisah per jenis endpoint (mis. suara jauh lebih sering dipanggil).
 */
export function withApi(handler, { rateLimit = true, bucket = 'umum', limit } = {}) {
  const handle = async (request) => {
    let cfg
    try {
      cfg = getConfig()
    } catch (e) {
      console.error('[config]', e.message)
      return json({ error: 'Server belum dikonfigurasi dengan benar.' }, 500)
    }
    const cors = corsHeaders(request, cfg.allowedOrigins)
    const origin = request.headers.get('origin')
    if (origin && !cors['access-control-allow-origin']) {
      return json({ error: 'Origin tidak diizinkan.' }, 403)
    }
    if (rateLimit) {
      const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'lokal'
      if (rateLimited(`${bucket}:${ip}`, limit ? limit(cfg) : cfg.rateLimitPerHour)) {
        return json({ error: 'Terlalu banyak permintaan. Coba lagi nanti.' }, 429, cors)
      }
    }
    try {
      const res = await handler(request, cfg)
      for (const [k, v] of Object.entries(cors)) res.headers.set(k, v)
      return res
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.message, ...e.extra }, e.status, cors)
      console.error('[api]', e)
      return json({ error: 'Terjadi kesalahan di server.' }, 500, cors)
    }
  }
  const OPTIONS = (request) => {
    let allowed = []
    try {
      allowed = getConfig().allowedOrigins
    } catch {
      /* konfigurasi rusak → tanpa header CORS */
    }
    return new Response(null, { status: 204, headers: corsHeaders(request, allowed) })
  }
  return { handle, OPTIONS }
}
