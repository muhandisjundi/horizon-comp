// Suara ElevenLabs: dipakai oleh endpoint /api/tts (unggahan asli) dan skrip
// pembuat audio materi demo (scripts/make-demo-audio.js).
const API = 'https://api.elevenlabs.io/v1'
export const ROLES = ['mascot', 'male', 'female']

/** Galat dengan kode status ElevenLabs (401/402/429 ≈ kunci salah / kuota habis). */
export class TtsError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

// Id suara per peran, dipilih sekali dari akun (atau dari env) lalu disimpan di memori.
let voiceCache = null

export async function pickVoices(cfg) {
  if (voiceCache) return voiceCache
  const fixed = cfg.tts.voices
  let list = []
  if (!fixed.mascot || !fixed.male || !fixed.female) {
    const r = await fetch(`${API}/voices`, { headers: { 'xi-api-key': cfg.keys.elevenlabs }, signal: AbortSignal.timeout(15_000) })
    if (!r.ok) throw new TtsError(r.status, 'Daftar suara ElevenLabs tidak bisa dimuat.')
    list = (await r.json()).voices ?? []
  }
  const males = list.filter((v) => v.labels?.gender === 'male')
  const females = list.filter((v) => v.labels?.gender === 'female')
  const any = list[0]?.voice_id
  voiceCache = {
    mascot: fixed.mascot ?? males[0]?.voice_id ?? any,
    male: fixed.male ?? males[1]?.voice_id ?? males[0]?.voice_id ?? any,
    female: fixed.female ?? females[0]?.voice_id ?? any,
  }
  const name = (id) => list.find((v) => v.voice_id === id)?.name ?? id
  console.log('[tts] suara dipakai:', Object.fromEntries(Object.entries(voiceCache).map(([k, v]) => [k, name(v)])))
  return voiceCache
}

/**
 * Mengubah satu kalimat menjadi MP3.
 * @returns {Promise<Response>} respons ElevenLabs (body = audio/mpeg) — sudah dicek ok.
 */
export async function synthesize(cfg, text, role) {
  const voices = await pickVoices(cfg)
  if (!voices[role]) throw new TtsError(503, 'Akun ElevenLabs belum punya suara yang bisa dipakai.')
  const res = await fetch(`${API}/text-to-speech/${voices[role]}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': cfg.keys.elevenlabs, 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify({
      text,
      model_id: cfg.tts.model,
      language_code: 'id',
      voice_settings: { stability: 0.5, similarity_boost: 0.75 },
    }),
    signal: AbortSignal.timeout(30_000),
  })
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new TtsError(res.status, `ElevenLabs ${res.status}: ${detail.slice(0, 200)}`)
  }
  return res
}
