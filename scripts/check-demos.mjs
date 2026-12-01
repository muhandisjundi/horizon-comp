// Pemeriksa materi demo: setiap berkas di frontend/src/demos/*.json harus lolos skema
// storyboard & scene terbaru (agar demo tidak rusak diam-diam saat skema berubah).
// Dijalankan oleh `npm test` dari root.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseScene } from '../shared/schema/scene.js'
import { parseStoryboard } from '../shared/schema/storyboard.js'

const DIR = join(import.meta.dirname, '..', 'frontend', 'src', 'demos')
const problems = []
const files = readdirSync(DIR).filter((f) => f.endsWith('.json') && !f.endsWith('.audio.json'))

for (const f of files) {
  const d = JSON.parse(readFileSync(join(DIR, f), 'utf8'))
  const sb = parseStoryboard(d.storyboard)
  if (!sb.ok) problems.push(`${f}: storyboard tidak valid — ${sb.errors.slice(0, 3).join('; ')}`)
  if (!d.file?.name) problems.push(`${f}: field file.name kosong`)
  const n = sb.ok ? sb.storyboard.scenes.length : d.scenes?.length ?? 0
  if (!Array.isArray(d.scenes) || d.scenes.length !== n) problems.push(`${f}: jumlah scene (${d.scenes?.length}) ≠ storyboard (${n})`)
  ;(d.scenes ?? []).forEach((s, i) => {
    const r = parseScene(s)
    if (!r.ok) problems.push(`${f}: scene ${i + 1} tidak valid — ${r.errors.slice(0, 3).join('; ')}`)
  })
}

if (problems.length) {
  console.log(`✗ Materi demo bermasalah:\n- ${problems.join('\n- ')}`)
  process.exitCode = 1
} else console.log(`✓ Materi demo OK: ${files.length} berkas.`)
