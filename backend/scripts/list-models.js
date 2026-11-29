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

await claude()
await gemini()
