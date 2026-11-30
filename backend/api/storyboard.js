// POST /api/storyboard — Agent 1 "Sutradara": PDF → storyboard.
// Menerima multipart/form-data dengan field "pdf". PDF hanya diproses di memori,
// tidak disimpan di server. Balasan: { storyboard, model, repaired }.
import { runSutradara } from '../agents/sutradara.js'
import { HttpError, json, withApi } from '../lib/http.js'

// Batas body fungsi Vercel ±4,5 MB; sisakan ruang untuk overhead multipart.
const MAX_PDF_BYTES = 4 * 1024 * 1024

async function readPdf(request) {
  const type = request.headers.get('content-type') || ''
  if (!type.startsWith('multipart/form-data')) throw new HttpError(415, 'Kirim PDF sebagai multipart/form-data dengan field "pdf".')
  const form = await request.formData()
  const file = form.get('pdf')
  if (!file || typeof file === 'string') throw new HttpError(400, 'Field "pdf" tidak ditemukan.')
  if (file.size > MAX_PDF_BYTES) throw new HttpError(413, 'PDF terlalu besar (maks. 4 MB).')
  const bytes = new Uint8Array(await file.arrayBuffer())
  // Cek tanda tangan berkas, bukan hanya nama/MIME dari klien.
  if (new TextDecoder().decode(bytes.subarray(0, 5)) !== '%PDF-') throw new HttpError(400, 'Berkas bukan PDF.')
  return { name: file.name, bytes }
}

const api = withApi(async (request, cfg) => {
  const pdf = await readPdf(request)
  try {
    const out = await runSutradara({ pdfBase64: Buffer.from(pdf.bytes).toString('base64'), cfg, fileName: pdf.name })
    return json({ storyboard: out.storyboard, model: out.model, repaired: out.repaired })
  } catch (e) {
    console.error('[sutradara]', e.message, e.failures ?? e.issues ?? '')
    throw new HttpError(502, 'Gagal membaca materi. Coba lagi atau gunakan PDF lain.')
  }
})

export const POST = api.handle
export const OPTIONS = api.OPTIONS
