// Uji Agent 2 "Animator" dengan storyboard contoh — MEMANGGIL API (bisa berbayar).
// Jalankan: npm run try:animator -- [path-storyboard.json] [--model provider:nama-model]
//   --model menimpa ANIMATOR_MODEL di .env untuk uji ini saja (tanpa cadangan).
// Hasil disimpan di backend/.out/ (tidak di-commit).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { parseStoryboard } from '@horizon/shared/schema/storyboard'
import { runAnimator } from '../agents/animator.js'
import { getConfig, parseModelRef } from '../lib/config.js'

const { values: opts, positionals } = parseArgs({ options: { model: { type: 'string' } }, allowPositionals: true })

// Harga Claude Opus 5.5 per 1 juta token (USD). Penulisan cache ≈ 1,25× input.
const PRICE = { input: 4, output: 20, cacheWrite: 5, cacheRead: 0.2 }

const file = positionals[0] ?? fileURLToPath(new URL('../../shared/fixtures/storyboard-siklus-air.json', import.meta.url))
const sb = parseStoryboard(readFileSync(file, 'utf8'))
if (!sb.ok) {
  console.error('Storyboard tidak valid:\n- ' + sb.errors.join('\n- '))
  process.exit(1)
}
const storyboard = sb.storyboard
const cfg = getConfig()
if (opts.model) cfg.agents.animator = [parseModelRef(opts.model, '--model')]
const n = storyboard.scenes.length
console.log(`Materi: ${storyboard.lesson.title} — ${n} scene, model ${cfg.agents.animator.map((r) => r.model).join(' → ')}\n`)

const t0 = Date.now()
const totals = { input: 0, output: 0, cacheWrite: 0, cacheRead: 0 }
// Format pemakaian token berbeda per provider: Claude (input_tokens, ...) vs Gemini (promptTokenCount, ...).
const addUsage = (list) => {
  for (const u of list ?? []) {
    // Claude: input_tokens; OpenRouter: prompt_tokens; Gemini: promptTokenCount.
    totals.input += u.input_tokens ?? u.prompt_tokens ?? (u.promptTokenCount ?? 0) - (u.cachedContentTokenCount ?? 0)
    totals.output += u.output_tokens ?? u.completion_tokens ?? (u.candidatesTokenCount ?? 0) + (u.thoughtsTokenCount ?? 0)
    totals.cacheWrite += u.cache_creation_input_tokens ?? 0
    totals.cacheRead += u.cache_read_input_tokens ?? u.cachedContentTokenCount ?? 0
  }
}
const isClaude = cfg.agents.animator[0].provider === 'claude'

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
        ` (cache baca ${u.cache_read_input_tokens ?? u.cachedContentTokenCount ?? 0} token)`,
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
console.log(isClaude ? `Perkiraan biaya: $${cost.toFixed(3)}` : `Biaya: lihat dashboard ${cfg.agents.animator[0].provider} (model ":free" = $0; harga lain tidak dihitung skrip).`)

const dir = join(import.meta.dirname, '..', '.out')
mkdirSync(dir, { recursive: true })
const slug = cfg.agents.animator[0].model.replace(/[^a-z0-9.-]+/gi, '_')
const outFile = join(dir, `animator-${slug}-${Date.now()}.json`)
writeFileSync(outFile, JSON.stringify({ storyboard: storyboard.lesson.title, scenes }, null, 2))
console.log(`Hasil: ${outFile}`)
