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
      keys: { claude: Boolean(cfg.keys.claude), gemini: Boolean(cfg.keys.gemini) },
    }),
  { rateLimit: false },
)

export const GET = api.handle
export const OPTIONS = api.OPTIONS
