// Uji rantai lengkap: PDF → Agent 1 (storyboard) → Agent 2 (semua scene).
// Jalankan: npm run try:sutradara -- <path.pdf> [--model provider:model] [--no-scenes]
//   --model     menimpa SUTRADARA_MODEL untuk uji ini saja (tanpa cadangan)
//   --no-scenes hanya menjalankan Agent 1
// Hasil disimpan di backend/.out/ (tidak di-commit).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { parseArgs } from 'node:util'
import { runAnimator } from '../agents/animator.js'
import { runSutradara } from '../agents/sutradara.js'
import { getConfig, parseModelRef } from '../lib/config.js'

const { values: opts, positionals } = parseArgs({
  options: { model: { type: 'string' }, 'no-scenes': { type: 'boolean' } },
  allowPositionals: true,
})
const file = positionals[0]
if (!file) {
  console.error('Pakai: npm run try:sutradara -- <path.pdf> [--model provider:model] [--no-scenes]')
  process.exit(1)
}
const bytes = readFileSync(file)
if (bytes.subarray(0, 5).toString('latin1') !== '%PDF-') {
  console.error('Berkas bukan PDF.')
  process.exit(1)
}
console.log(`PDF: ${basename(file)} (${(bytes.length / 1024 / 1024).toFixed(2)} MB)${bytes.length > 4 * 1024 * 1024 ? '  ⚠ di atas batas 4 MB endpoint' : ''}`)

const cfg = getConfig()
if (opts.model) cfg.agents.sutradara = [parseModelRef(opts.model, '--model')]
const sec = (t) => ((Date.now() - t) / 1000).toFixed(1)

// ---------- Agent 1 ----------
console.log(`\nAgent 1 (Sutradara): ${cfg.agents.sutradara.map((r) => `${r.provider}:${r.model}`).join(' → ')}`)
let t = Date.now()
let sb
try {
  sb = await runSutradara({ pdfBase64: bytes.toString('base64'), cfg, fileName: basename(file) })
} catch (e) {
  console.error(`✗ Agent 1 gagal (${sec(t)} dtk):\n  ${(e.failures ?? [e.message]).join('\n  ')}`)
  process.exit(1)
}
const { storyboard } = sb
console.log(`✓ storyboard dari ${sb.model} dalam ${sec(t)} dtk${sb.repaired ? ' (DIPERBAIKI)' : ''}${sb.failures.length ? ' (pakai CADANGAN)' : ''}`)
console.log(`  ${storyboard.lesson.title} — ${storyboard.lesson.subject}, ${storyboard.lesson.level}`)
console.log(`  Tokoh: ${storyboard.cast.map((c) => `${c.name} (${c.role})`).join(', ')}`)
storyboard.scenes.forEach((s, i) =>
  console.log(`  ${String(i + 1).padStart(2)}. ${s.title} — ${s.background}, papan ${s.board.type}, hlm ${s.sourcePages.join(',') || '-'}${s.quiz ? ', kuis' : ''}${s.transitionToNext ? ` → ${s.transitionToNext}` : ''}`),
)
console.log(`  Kuis penutup: ${storyboard.finalQuiz.length} soal`)

// ---------- Agent 2 ----------
const scenes = []
if (!opts['no-scenes']) {
  const n = storyboard.scenes.length
  console.log(`\nAgent 2 (Animator): ${cfg.agents.animator.map((r) => `${r.provider}:${r.model}`).join(' → ')}, ${n} scene`)
  t = Date.now()
  const one = async (i) => {
    const s = Date.now()
    try {
      const out = await runAnimator({ storyboard, index: i, cfg })
      console.log(`  ✓ scene ${i + 1} — ${sec(s)} dtk, ${out.scene.lines.length} baris${out.repaired ? ', DIPERBAIKI' : ''}`)
      return out.scene
    } catch (e) {
      console.log(`  ✗ scene ${i + 1} — ${(e.failures ?? [e.message]).join(' | ')}`)
      return null
    }
  }
  scenes.push(await one(0)) // scene 1 dulu, lalu sisanya paralel
  scenes.push(...(await Promise.all(Array.from({ length: n - 1 }, (_, k) => one(k + 1)))))
  console.log(`  ${scenes.filter(Boolean).length}/${n} scene berhasil dalam ${sec(t)} dtk`)
}

const dir = join(import.meta.dirname, '..', '.out')
mkdirSync(dir, { recursive: true })
const outFile = join(dir, `lesson-${basename(file, '.pdf').replace(/[^a-z0-9.-]+/gi, '_').slice(0, 40)}-${Date.now()}.json`)
writeFileSync(outFile, JSON.stringify({ storyboard, scenes }, null, 2))
console.log(`\nHasil: ${outFile}`)
