// GET /api/health — cek cepat bahwa backend hidup dan terkonfigurasi.
// Tidak pernah menampilkan isi kunci API, hanya apakah sudah diisi.
import { json, withApi } from '../lib/http.js'

const api = withApi(
  async (_request, cfg) =>
    json({
      ok: true,
      agents: {
        sutradara: cfg.agents.sutradara.map((r) => `${r.provider}:${r.model}`),
        animator: cfg.agents.animator.map((r) => `${r.provider}:${r.model}`),
      },
      keys: Object.fromEntries(Object.entries(cfg.keys).map(([k, v]) => [k, Boolean(v)])),
    }),
  { rateLimit: false },
)

export const GET = api.handle
export const OPTIONS = api.OPTIONS
