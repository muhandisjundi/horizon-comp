// Uji Agent 2 "Animator" dengan storyboard contoh — MEMANGGIL API BERBAYAR.
// Jalankan: npm run try:animator [path-storyboard.json]
// Hasil disimpan di backend/.out/ (tidak di-commit).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseStoryboard } from '@horizon/shared/schema/storyboard'
import { runAnimator } from '../agents/animator.js'
import { getConfig } from '../lib/config.js'

// Harga Claude Opus 5.5 per 1 juta token (USD). Penulisan cache ≈ 1,25× input.
const PRICE = { input: 4, output: 20, cacheWrite: 5, cacheRead: 0.2 }

const file = process.argv[2] ?? fileURLToPath(new URL('../../shared/fixtures/storyboard-siklus-air.json', import.meta.url))
const sb = parseStoryboard(readFileSync(file, 'utf8'))
if (!sb.ok) {
  console.error('Storyboard tidak valid:\n- ' + sb.errors.join('\n- '))
  process.exit(1)
}
const storyboard = sb.storyboard
const cfg = getConfig()
const n = storyboard.scenes.length
console.log(`Materi: ${storyboard.lesson.title} — ${n} scene, model ${cfg.agents.animator.map((r) => r.model).join(' → ')}\n`)

const t0 = Date.now()
const totals = { input: 0, output: 0, cacheWrite: 0, cacheRead: 0 }
const addUsage = (list) => {
  for (const u of list ?? []) {
    totals.input += u.input_tokens ?? 0
    totals.output += u.output_tokens ?? 0
    totals.cacheWrite += u.cache_creation_input_tokens ?? 0
    totals.cacheRead += u.cache_read_input_tokens ?? 0
  }
}

async function one(i) {
  const s = Date.now()
  try {
    const out = await runAnimator({ storyboard, index: i, cfg })
    addUsage(out.usage)
    const u = out.usage.at(-1) ?? {}
    console.log(
      `✓ scene ${i + 1} "${storyboard.scenes[i].title}" — ${((Date.now() - s) / 1000).toFixed(1)} dtk, ` +
        `${out.scene.lines.length} baris, papan ${out.scene.board.type}` +
        `${out.repaired ? ', DIPERBAIKI' : ''}${out.failures.length ? ', pakai CADANGAN' : ''}` +
        ` (cache baca ${u.cache_read_input_tokens ?? 0} token)`,
    )
    return out.scene
  } catch (e) {
    console.log(`✗ scene ${i + 1} gagal — ${e.message}\n  ${(e.failures ?? [e.issues ?? '']).join('\n  ')}`)
    return null
  }
}

// Scene 1 dulu (menulis cache prompt), lalu sisanya paralel (membaca cache).
const first = await one(0)
const rest = await Promise.all(Array.from({ length: n - 1 }, (_, k) => one(k + 1)))
const scenes = [first, ...rest]

const cost =
  (totals.input * PRICE.input + totals.output * PRICE.output + totals.cacheWrite * PRICE.cacheWrite + totals.cacheRead * PRICE.cacheRead) / 1e6
console.log(`\nSelesai ${((Date.now() - t0) / 1000).toFixed(1)} dtk, ${scenes.filter(Boolean).length}/${n} scene berhasil.`)
console.log(`Token: input ${totals.input}, output ${totals.output}, tulis cache ${totals.cacheWrite}, baca cache ${totals.cacheRead}`)
console.log(`Perkiraan biaya: $${cost.toFixed(3)}`)

const dir = join(import.meta.dirname, '..', '.out')
mkdirSync(dir, { recursive: true })
const outFile = join(dir, `animator-${Date.now()}.json`)
writeFileSync(outFile, JSON.stringify({ storyboard: storyboard.lesson.title, scenes }, null, 2))
console.log(`Hasil: ${outFile}`)
