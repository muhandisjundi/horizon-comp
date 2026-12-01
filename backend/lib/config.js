// Konfigurasi backend dari environment variable. Satu-satunya tempat yang
// membaca process.env, agar mudah dicek apa saja yang dibutuhkan.

export const PROVIDERS = ['claude', 'gemini', 'openrouter']

/** Mengurai "provider:nama-model" → {provider, model}. Kosong → null. */
export function parseModelRef(value, envName) {
  if (!value || !value.trim()) return null
  const i = value.indexOf(':')
  const provider = i > 0 ? value.slice(0, i).trim() : ''
  const model = i > 0 ? value.slice(i + 1).trim() : ''
  if (!PROVIDERS.includes(provider) || !model) {
    throw new Error(`${envName} harus berformat provider:nama-model (provider: ${PROVIDERS.join('/')}), sekarang: "${value}"`)
  }
  return { provider, model }
}

/** Rantai model untuk satu agent: [utama, cadangan?]. */
function chain(mainEnv, fallbackEnv) {
  const main = parseModelRef(process.env[mainEnv], mainEnv)
  if (!main) throw new Error(`${mainEnv} belum diisi`)
  const fb = parseModelRef(process.env[fallbackEnv], fallbackEnv)
  return fb ? [main, fb] : [main]
}

export function getConfig() {
  return {
    agents: {
      sutradara: chain('SUTRADARA_MODEL', 'SUTRADARA_FALLBACK'),
      animator: chain('ANIMATOR_MODEL', 'ANIMATOR_FALLBACK'),
    },
    keys: {
      claude: process.env.ANTHROPIC_API_KEY || null,
      gemini: process.env.GEMINI_API_KEY || null,
      openrouter: process.env.OPENROUTER_API_KEY || null,
      elevenlabs: process.env.ELEVENLABS_API_KEY || null,
    },
    allowedOrigins: (process.env.ALLOWED_ORIGINS || 'http://localhost:5173')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    rateLimitPerHour: Number(process.env.RATE_LIMIT_PER_HOUR || 20),
    // Suara ElevenLabs (opsional). Id suara boleh dikosongkan: dipilih otomatis dari akun.
    tts: {
      model: process.env.ELEVENLABS_MODEL || 'eleven_flash_v2_5',
      voices: {
        mascot: process.env.ELEVENLABS_VOICE_MASCOT || null,
        male: process.env.ELEVENLABS_VOICE_MALE || null,
        female: process.env.ELEVENLABS_VOICE_FEMALE || null,
      },
      ratePerHour: Number(process.env.TTS_RATE_LIMIT_PER_HOUR || 400),
    },
  }
}
