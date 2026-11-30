// Pembungkus OpenRouter: satu kunci untuk banyak model (termasuk model gratis ":free").
// API OpenRouter kompatibel dengan format OpenAI Chat Completions, dipanggil lewat fetch.
// Antarmuka sama dengan claude.js & gemini.js agar bisa saling menggantikan.
import { z } from 'zod'

const ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions'

/**
 * @returns {Promise<{json: unknown, text: string, model: string, usage: object}>}
 */
export async function generateJson({ apiKey, model, system, userText, pdfBase64, schema }) {
  const content = [{ type: 'text', text: userText }]
  if (pdfBase64) {
    // Model yang tidak bisa membaca PDF akan dibantu parser PDF milik OpenRouter.
    content.unshift({ type: 'file', file: { filename: 'materi.pdf', file_data: `data:application/pdf;base64,${pdfBase64}` } })
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${apiKey}`,
      'content-type': 'application/json',
      // Identitas aplikasi (opsional) untuk dashboard OpenRouter; tanpa data pribadi.
      'x-title': 'Crack the Egg',
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: [system].flat().join('\n\n') },
        { role: 'user', content },
      ],
      response_format: {
        type: 'json_schema',
        json_schema: { name: 'output', strict: false, schema: z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }) },
      },
      // Hanya arahkan ke penyedia yang benar-benar mendukung response_format (JSON terstruktur).
      provider: { require_parameters: true },
    }),
    signal: AbortSignal.timeout(180_000),
  })

  const body = await res.json().catch(() => null)
  if (!res.ok || body?.error) {
    const err = new Error(body?.error?.message ?? `HTTP ${res.status}`)
    err.status = body?.error?.code ?? res.status
    throw err
  }

  const choice = body?.choices?.[0]
  const text = choice?.message?.content ?? ''
  if (!text) throw new Error(`OpenRouter tidak mengembalikan teks (finish_reason: ${choice?.finish_reason ?? '?'})`)
  if (choice.finish_reason === 'length') throw new Error('Keluaran terpotong (batas panjang model)')
  // Sebagian model membungkus JSON dengan ```json … ```; buang pembungkusnya.
  const clean = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  return { json: JSON.parse(clean), text: clean, model: body.model ?? model, usage: body.usage ?? {} }
}
