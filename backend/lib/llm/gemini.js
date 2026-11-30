// Pembungkus tipis Gemini API: satu panggilan → objek JSON sesuai skema zod.
// Validasi penuh (termasuk superRefine) dilakukan di lib/llm/index.js.
import { GoogleGenAI } from '@google/genai'
import { z } from 'zod'

let client = null
function getClient(apiKey) {
  if (!client) client = new GoogleGenAI({ apiKey })
  return client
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
      // Batas waktu agar permintaan yang macet (mis. model sedang penuh) tidak menggantung selamanya.
      httpOptions: { timeout: 180_000 },
      responseJsonSchema: z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
    },
  })

  const text = res.text ?? ''
  if (!text) throw new Error(`Gemini tidak mengembalikan teks (finishReason: ${res.candidates?.[0]?.finishReason ?? '?'})`)
  return { json: JSON.parse(text), text, model, usage: res.usageMetadata ?? {} }
}
