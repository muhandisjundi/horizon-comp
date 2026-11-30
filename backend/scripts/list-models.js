// Menguji kunci API dan menampilkan model yang tersedia, TANPA biaya
// (hanya memanggil endpoint daftar model, bukan membuat jawaban).
// Jalankan: npm run models
import Anthropic from '@anthropic-ai/sdk'
import { GoogleGenAI } from '@google/genai'

const safe = (e) => String(e?.message ?? e).split('\n')[0].slice(0, 200)

async function claude() {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) return console.log('Claude : kunci belum diisi')
  try {
    const ids = []
    for await (const m of new Anthropic({ apiKey: key }).models.list()) ids.push(m.id)
    console.log(`Claude : kunci OK, ${ids.length} model`)
    console.log('  ' + ids.join('\n  '))
  } catch (e) {
    console.log('Claude : GAGAL →', e?.status ?? '', safe(e))
  }
}

async function gemini() {
  const key = process.env.GEMINI_API_KEY
  if (!key) return console.log('Gemini : kunci belum diisi')
  try {
    const rows = []
    const pager = await new GoogleGenAI({ apiKey: key }).models.list()
    for await (const m of pager) {
      if (m.supportedActions?.includes('generateContent')) rows.push(m.name.replace(/^models\//, ''))
    }
    console.log(`Gemini : kunci OK, ${rows.length} model yang bisa generateContent`)
    console.log('  ' + rows.join('\n  '))
  } catch (e) {
    console.log('Gemini : GAGAL →', e?.status ?? '', safe(e))
  }
}

// OpenRouter: daftar model publik; tampilkan model GRATIS yang mendukung JSON terstruktur.
async function openrouter() {
  try {
    const res = await fetch('https://openrouter.ai/api/v1/models', { signal: AbortSignal.timeout(30_000) })
    const { data } = await res.json()
    const free = data
      .filter((m) => Number(m.pricing?.prompt) === 0 && Number(m.pricing?.completion) === 0)
      .filter((m) => m.supported_parameters?.includes('structured_outputs') || m.supported_parameters?.includes('response_format'))
      .sort((a, b) => (b.context_length ?? 0) - (a.context_length ?? 0))
    const key = process.env.OPENROUTER_API_KEY ? 'kunci ada' : 'kunci BELUM diisi'
    console.log(`OpenRouter : ${key}; ${free.length} model gratis dengan JSON terstruktur`)
    for (const m of free) {
      const pdf = m.architecture?.input_modalities?.includes('file') ? ', baca file' : ''
      console.log(`  ${m.id}  (konteks ${Math.round((m.context_length ?? 0) / 1000)}k${pdf})`)
    }
  } catch (e) {
    console.log('OpenRouter : GAGAL →', safe(e))
  }
}

const only = process.argv[2]
if (!only || only === 'claude') await claude()
if (!only || only === 'gemini') await gemini()
if (!only || only === 'openrouter') await openrouter()
