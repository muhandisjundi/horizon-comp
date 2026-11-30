// Pembungkus tipis Claude API: satu panggilan → objek JSON sesuai skema zod.
// Validasi penuh (termasuk superRefine) dilakukan di lib/llm/index.js.
import Anthropic from '@anthropic-ai/sdk'
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'

let client = null
function getClient(apiKey) {
  if (!client) client = new Anthropic({ apiKey })
  return client
}

/**
 * @param {object} p
 * @param {string} p.apiKey
 * @param {string} p.model        mis. 'claude-opus-5-5'
 * @param {string|string[]} p.system  system prompt, boleh beberapa bagian (stabil → di-cache)
 * @param {string} p.userText     instruksi/isi per permintaan
 * @param {string} [p.pdfBase64]  PDF opsional (base64 tanpa baris baru)
 * @param {import('zod').ZodType} p.schema
 * @param {'low'|'medium'|'high'|'xhigh'|'max'} [p.effort]
 * @returns {Promise<{json: unknown, text: string, model: string, usage: object}>}
 */
export async function generateJson({ apiKey, model, system, userText, pdfBase64, schema, effort = 'medium' }) {
  const content = []
  if (pdfBase64) {
    content.push({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: pdfBase64 } })
  }
  content.push({ type: 'text', text: userText })

  // Streaming agar permintaan panjang tidak kena timeout HTTP.
  const stream = getClient(apiKey).beta.messages.stream({
    model,
    max_tokens: 64000,
    thinking: { type: 'adaptive' },
    output_config: { effort, format: zodOutputFormat(schema) },
    // Bila model menolak karena klasifikasi keamanan, API mengulang otomatis di model cadangan.
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    // System prompt (bisa beberapa bagian) sama untuk semua scene → di-cache,
    // lebih murah & cepat. Titik cache di bagian terakhir.
    system: [system].flat().map((text, i, all) => ({
      type: 'text',
      text,
      ...(i === all.length - 1 ? { cache_control: { type: 'ephemeral' } } : {}),
    })),
    messages: [{ role: 'user', content }],
  })
  const msg = await stream.finalMessage()

  if (msg.stop_reason === 'refusal') throw new Error('Claude menolak permintaan ini (refusal)')
  if (msg.stop_reason === 'max_tokens') throw new Error('Keluaran Claude terpotong (max_tokens)')

  const text = msg.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('')
  return { json: JSON.parse(text), text, model: msg.model, usage: msg.usage }
}
