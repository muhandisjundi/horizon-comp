// Membuat audio ElevenLabs SEKALI untuk semua materi demo, lalu menyimpannya sebagai file:
//   frontend/public/demo-audio/<hash>.mp3       — satu file per kalimat (dipakai bersama bila teks & peran sama)
//   frontend/src/demos/<id>.audio.json           — peta "peran|teks" → URL file, dimuat bersama demo
// Demo lalu diputar dengan suara natural TANPA memanggil API (tanpa kredit, tanpa backend).
//
// Jalankan: npm run demo-audio -- --dry   (hitung karakter/kredit saja, tidak memakai kredit)
//           npm run demo-audio            (buat audio; file yang sudah ada dilewati)
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { MASCOT_ID } from '@horizon/shared/catalog'
import { getConfig } from '../lib/config.js'
import { synthesize } from '../lib/tts.js'

const ROOT = join(import.meta.dirname, '..', '..')
const DEMOS = join(ROOT, 'frontend', 'src', 'demos')
const OUT = join(ROOT, 'frontend', 'public', 'demo-audio')
const dry = process.argv.includes('--dry')

/** Peran suara per tokoh — HARUS sama dengan makeVoiceMap di frontend/src/player/speech.js. */
function roleOf(who, cast) {
  if (who === MASCOT_ID) return 'mascot'
  return cast.find((c) => c.id === who)?.fig?.hair?.style === 'long' ? 'female' : 'male'
}
export const audioKey = (role, text) => `${role}|${text}`
const fileOf = (role, text) => createHash('sha1').update(audioKey(role, text)).digest('hex').slice(0, 16) + '.mp3'

const cfg = getConfig()
if (!dry && !cfg.keys.elevenlabs) {
  console.error('ELEVENLABS_API_KEY belum diisi di backend/.env')
  process.exit(1)
}
mkdirSync(OUT, { recursive: true })

let totalChars = 0
let newChars = 0
for (const f of readdirSync(DEMOS).filter((f) => f.endsWith('.json') && !f.endsWith('.audio.json'))) {
  const id = f.slice(0, -5)
  const demo = JSON.parse(readFileSync(join(DEMOS, f), 'utf8'))
  const map = {}
  const jobs = []
  for (const scene of demo.scenes) {
    for (const line of scene?.lines ?? []) {
      const role = roleOf(line.who, demo.storyboard.cast)
      const key = audioKey(role, line.text)
      if (map[key]) continue
      const file = fileOf(role, line.text)
      map[key] = `/demo-audio/${file}`
      totalChars += line.text.length
      if (!existsSync(join(OUT, file))) jobs.push({ role, text: line.text, file })
    }
  }
  const chars = jobs.reduce((n, j) => n + j.text.length, 0)
  newChars += chars
  console.log(`${id}: ${Object.keys(map).length} kalimat, ${jobs.length} belum ada audionya (${chars} karakter)`)
  if (dry) continue

  for (const [k, j] of jobs.entries()) {
    const res = await synthesize(cfg, j.text, j.role)
    writeFileSync(join(OUT, j.file), Buffer.from(await res.arrayBuffer()))
    process.stdout.write(`  ${k + 1}/${jobs.length} ${j.role.padEnd(6)} ${j.text.slice(0, 50)}\n`)
  }
  writeFileSync(join(DEMOS, `${id}.audio.json`), JSON.stringify(map, null, 1) + '\n')
}

console.log(`\nTotal teks demo: ${totalChars} karakter; perlu dibuat sekarang: ${newChars} karakter.`)
console.log(`Perkiraan kredit (model ${cfg.tts.model}): ${/flash|turbo/.test(cfg.tts.model) ? Math.ceil(newChars / 2) : newChars} kredit${dry ? ' — mode --dry, tidak ada kredit terpakai.' : '.'}`)
