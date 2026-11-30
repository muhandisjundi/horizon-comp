// Agent 1 "Sutradara": PDF materi → storyboard yang sudah tervalidasi.
import { storyboardSchema } from '@horizon/shared/schema/storyboard'
import { runAgentModel } from '../lib/llm/index.js'
import { SUTRADARA_SYSTEM } from '../prompts/sutradara.js'

/**
 * @param {object} p
 * @param {string} p.pdfBase64   isi PDF (base64, tanpa baris baru)
 * @param {object} p.cfg         hasil getConfig()
 * @param {string} [p.fileName]  nama berkas (hanya sebagai petunjuk judul)
 * @returns {Promise<{storyboard: object, model: string, repaired: boolean, failures: string[], usage: object[]}>}
 */
export async function runSutradara({ pdfBase64, cfg, fileName }) {
  // Nama berkas berasal dari pengguna: batasi karakter & panjangnya sebelum masuk prompt.
  const safeName = (fileName ?? '').replace(/[^\p{L}\p{N} ._-]/gu, '').slice(0, 80)
  const out = await runAgentModel(cfg.agents.sutradara, cfg.keys, {
    system: SUTRADARA_SYSTEM,
    userText:
      `Buat storyboard untuk materi dalam PDF terlampir${safeName ? ` (nama berkas: "${safeName}")` : ''}. ` +
      'Baca semua halaman sebelum merencanakan.',
    pdfBase64,
    schema: storyboardSchema,
    // Agent 1 perlu memahami seluruh materi → berpikir lebih dalam (dipakai provider yang mendukung).
    effort: 'high',
  })
  return { storyboard: out.data, model: `${out.ref.provider}:${out.ref.model}`, repaired: out.repaired, failures: out.failures, usage: out.usage }
}
