// Pembungkus tipis Gemini API: satu panggilan → objek JSON sesuai skema zod.
// Validasi penuh (termasuk superRefine) dilakukan di lib/llm/index.js.
import { GoogleGenAI } from '@google/genai'
import { z } from 'zod'

let client = null
function getClient(apiKey) {
  if (!client) client = new GoogleGenAI({ apiKey })
  return client
}

// Batasan yang membuat Gemini menolak skema besar ("too many states for serving").
// Batasan ini tetap diperiksa oleh zod setelah jawaban diterima (lib/llm/index.js),
// dan pelanggaran memicu satu kali perbaikan — jadi aman dibuang dari skema kiriman.
const HEAVY_KEYWORDS = new Set([
  'minLength', 'maxLength', 'pattern', 'format',
  'minItems', 'maxItems', 'minimum', 'maximum', 'exclusiveMinimum', 'exclusiveMaximum', 'multipleOf',
  'default', '$schema',
])

/** Salinan JSON Schema tanpa batasan berat (rekursif). */
export function lightenSchema(node) {
  if (Array.isArray(node)) return node.map(lightenSchema)
  if (!node || typeof node !== 'object') return node
  const out = {}
  for (const [k, v] of Object.entries(node)) {
    if (HEAVY_KEYWORDS.has(k)) continue
    // Nama properti (bukan kata kunci skema) jangan dibuang walau namanya sama, mis. field "format".
    out[k] = k === 'properties' ? Object.fromEntries(Object.entries(v).map(([p, s]) => [p, lightenSchema(s)])) : lightenSchema(v)
  }
  return out
}

/** Parameter sama dengan claude.js agar kedua provider bisa saling menggantikan. */
export async function generateJson({ apiKey, model, system, userText, pdfBase64, schema }) {
  const parts = []
  if (pdfBase64) parts.push({ inlineData: { mimeType: 'application/pdf', data: pdfBase64 } })
  parts.push({ text: userText })

  const res = await getClient(apiKey).models.generateContent({
    model,
    contents: [{ role: 'user', parts }],
    config: {
      systemInstruction: [system].flat().join('\n\n'),
      responseMimeType: 'application/json',
      // Batas waktu agar permintaan yang macet (mis. model sedang penuh) tidak menggantung.
      // SDK bawaannya mengulang hingga 5× (5 × batas waktu ≈ 15 menit!) — dimatikan, karena
      // lib/llm/index.js sudah punya perbaikan sekali + pindah ke model cadangan.
      httpOptions: { timeout: 200_000, retryOptions: { attempts: 1 } },
      responseJsonSchema: lightenSchema(z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' })),
    },
  })

  const text = res.text ?? ''
  if (!text) throw new Error(`Gemini tidak mengembalikan teks (finishReason: ${res.candidates?.[0]?.finishReason ?? '?'})`)
  return { json: JSON.parse(text), text, model, usage: res.usageMetadata ?? {} }
}
