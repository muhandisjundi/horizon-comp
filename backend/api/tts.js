// GET /api/tts?role=mascot|male|female&text=... — suara satu baris dialog dari ElevenLabs (MP3).
// GET (bukan POST) agar browser & CDN bisa menyimpan audio yang sama → tidak memakan kredit dua kali.
// Bila kunci belum diatur / kuota habis, frontend otomatis memakai suara browser (Web Speech).
// Materi demo TIDAK memakai endpoint ini: audionya sudah dibuat sekali (scripts/make-demo-audio.js).
import { HttpError, withApi } from '../lib/http.js'
import { ROLES, synthesize } from '../lib/tts.js'

const api = withApi(
  async (request, cfg) => {
    if (!cfg.keys.elevenlabs) throw new HttpError(503, 'Suara ElevenLabs belum diatur.')
    const params = new URL(request.url).searchParams
    const text = (params.get('text') ?? '').trim()
    const role = params.get('role') ?? 'mascot'
    if (!text || text.length > 300) throw new HttpError(400, 'Teks kosong atau terlalu panjang (maks. 300).')
    if (!ROLES.includes(role)) throw new HttpError(400, 'Peran suara tidak dikenal.')

    try {
      const res = await synthesize(cfg, text, role)
      return new Response(res.body, {
        status: 200,
        headers: { 'content-type': 'audio/mpeg', 'cache-control': 'public, max-age=31536000, immutable' },
      })
    } catch (e) {
      console.error('[tts]', e.message)
      // 401/402/429 umumnya = kunci salah / kuota habis → frontend pindah ke suara browser.
      throw new HttpError([401, 402, 429].includes(e.status) ? 429 : 502, 'Suara ElevenLabs tidak tersedia saat ini.')
    }
  },
  { bucket: 'tts', limit: (cfg) => cfg.tts.ratePerHour },
)

export const GET = api.handle
export const OPTIONS = api.OPTIONS
