// Lapisan bersama untuk semua agent:
// 1. memanggil model utama, lalu cadangan bila gagal;
// 2. memvalidasi hasil dengan skema zod penuh;
// 3. bila tidak valid, meminta perbaikan SEKALI dengan menyertakan daftar kesalahan.
import * as claude from './claude.js'
import * as gemini from './gemini.js'
import * as openrouter from './openrouter.js'

const PROVIDERS = { claude, gemini, openrouter }

/**
 * Meringkas error provider menjadi satu baris: kode status + pesan utama.
 * Error mentah Gemini/Claude bisa berupa JSON panjang berisi puluhan baris.
 */
function shortReason(e) {
  const raw = String(e?.message ?? e)
  const status = e?.status ?? raw.match(/"code":\s*(\d{3})/)?.[1]
  const msg = raw.match(/"message":\s*"([^"\\]*)/)?.[1] ?? raw
  return `${status ? `[${status}] ` : ''}${msg.split('\n')[0].trim().slice(0, 160)}`
}

function formatIssues(error) {
  return error.issues.map((i) => `- ${i.path.length ? i.path.join('.') : '(akar)'}: ${i.message}`).join('\n')
}

async function callOnce(ref, keys, args) {
  const apiKey = keys[ref.provider]
  if (!apiKey) throw new Error(`Kunci API untuk ${ref.provider} belum diisi`)
  return PROVIDERS[ref.provider].generateJson({ ...args, apiKey, model: ref.model })
}

/** Satu model: panggil → validasi → (bila perlu) perbaiki sekali. */
async function runWithRepair(ref, keys, args) {
  const first = await callOnce(ref, keys, args)
  const r1 = args.schema.safeParse(first.json)
  if (r1.success) return { data: r1.data, ref, repaired: false, usage: [first.usage] }

  const repairText =
    `${args.userText}\n\n---\nJawaban JSON sebelumnya tidak lolos validasi:\n${formatIssues(r1.error)}\n\n` +
    `JSON sebelumnya:\n${first.text}\n\nKirim ulang JSON lengkap yang sudah diperbaiki.`
  const second = await callOnce(ref, keys, { ...args, userText: repairText })
  const r2 = args.schema.safeParse(second.json)
  if (r2.success) return { data: r2.data, ref, repaired: true, usage: [first.usage, second.usage] }

  const err = new Error(`Hasil ${ref.provider}:${ref.model} tetap tidak valid setelah diperbaiki`)
  err.issues = formatIssues(r2.error)
  throw err
}

/**
 * Menjalankan satu agent dengan rantai model [utama, cadangan?].
 * @param {Array<{provider: string, model: string}>} chain
 * @param {object} keys  {claude, gemini}
 * @param {object} args  {system, userText, pdfBase64?, schema, effort?}
 * @returns {Promise<{data: unknown, ref: object, repaired: boolean, usage: object[], failures: string[]}>}
 */
export async function runAgentModel(chain, keys, args) {
  const failures = []
  for (const ref of chain) {
    try {
      const out = await runWithRepair(ref, keys, args)
      return { ...out, failures }
    } catch (e) {
      const reason = shortReason(e)
      failures.push(`${ref.provider}:${ref.model} → ${reason}`)
      console.error(`[llm] ${ref.provider}:${ref.model} gagal: ${reason}`, e.issues ?? '')
    }
  }
  const err = new Error('Semua model untuk agent ini gagal')
  err.failures = failures
  throw err
}
