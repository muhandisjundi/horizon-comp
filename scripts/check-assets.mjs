// Pemeriksa pustaka aset gambar. Jalankan dari root: npm run check:assets
//
// Memastikan:
//  1. setiap entri di shared/assets.js punya file di frontend/src/library/{backgrounds,props}/,
//     dan setiap file punya entri (nama file = name);
//  2. entri lengkap (deskripsi tidak kosong, nama huruf kecil);
//  3. file aset AMAN & mandiri: hanya SVG biasa lewat JSX, tanpa skrip, tautan luar,
//     event handler, atau impor selain 'react'.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { BACKGROUNDS, PROPS } from '../shared/assets.js'

const ROOT = join(import.meta.dirname, '..')
const LIB = join(ROOT, 'frontend', 'src', 'library')
const MAX_BYTES = 24 * 1024

// Pola terlarang di file aset (alasan ditampilkan bila ketemu).
const FORBIDDEN = [
  [/<script/i, 'tag <script>'],
  [/<foreignObject/i, 'tag <foreignObject>'],
  [/<image\b/i, 'tag <image> (gambar luar)'],
  [/\b(?:href|xlinkHref|xlink:href)\s*=/, 'atribut href (tautan)'],
  [/url\(\s*['"]?(?:https?:|data:|\/\/)/i, 'url() ke sumber luar'],
  [/dangerouslySetInnerHTML/, 'dangerouslySetInnerHTML'],
  [/\bon[A-Z][a-zA-Z]*\s*=/, 'event handler (onClick, dll.)'],
  [/\b(?:fetch|eval|Function|XMLHttpRequest|WebSocket|importScripts)\s*\(/, 'pemanggilan jaringan/eval'],
  [/\b(?:window|document|localStorage|sessionStorage|navigator|globalThis)\./, 'akses objek browser'],
  [/\bimport\s*\(/, 'impor dinamis'],
]

const problems = []
const warn = []
const err = (file, msg) => problems.push(`${file}: ${msg}`)

function checkFolder(kind, folder, entries, fields) {
  const dir = join(LIB, folder)
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.jsx') && f !== 'index.jsx') : []
  const names = new Set(entries.map((e) => e.name))

  // Entri di daftar ↔ file
  const seen = new Set()
  for (const e of entries) {
    if (seen.has(e.name)) err('shared/assets.js', `${kind} "${e.name}" terdaftar dua kali`)
    seen.add(e.name)
    if (!/^[a-z][a-z0-9-]{1,30}$/.test(e.name)) err('shared/assets.js', `nama ${kind} "${e.name}" harus huruf kecil/angka/tanda hubung`)
    for (const f of fields) if (!e[f] || !String(e[f]).trim()) err('shared/assets.js', `${kind} "${e.name}": field "${f}" kosong`)
    if (!files.includes(`${e.name}.jsx`)) err('shared/assets.js', `${kind} "${e.name}" belum punya file ${folder}/${e.name}.jsx`)
  }
  for (const f of files) {
    const name = f.slice(0, -4)
    if (!names.has(name)) err(`${folder}/${f}`, `belum terdaftar di shared/assets.js (tambahkan entri name: '${name}')`)
  }

  // Isi file
  for (const f of files) {
    const path = join(dir, f)
    const rel = `${folder}/${f}`
    const src = readFileSync(path, 'utf8')
    if (statSync(path).size > MAX_BYTES) err(rel, `terlalu besar (${Math.round(statSync(path).size / 1024)} KB, maks ${MAX_BYTES / 1024} KB)`)
    if (!/export\s+default\s+function\s+[A-Z]\w*\s*\(/.test(src)) err(rel, 'harus punya `export default function NamaKomponen()`')
    for (const m of src.matchAll(/^\s*import\s+[^;]*?\bfrom\s+['"]([^'"]+)['"]/gm)) {
      if (m[1] !== 'react') err(rel, `impor hanya boleh dari 'react' (ketemu '${m[1]}')`)
    }
    for (const [re, why] of FORBIDDEN) if (re.test(src)) err(rel, `tidak boleh ada ${why}`)
    if (kind === 'latar' && !/960/.test(src)) warn.push(`${rel}: latar sebaiknya mengisi lebar 960 penuh`)
  }
  return files.length
}

const nb = checkFolder('latar', 'backgrounds', BACKGROUNDS, ['look', 'topics'])
const np = checkFolder('properti', 'props', PROPS, ['use', 'size', 'place'])

for (const w of warn) console.log('⚠', w)
if (problems.length) {
  console.log(`✗ Pustaka aset bermasalah (${problems.length}):\n- ` + problems.join('\n- '))
  process.exitCode = 1
} else {
  console.log(`✓ Pustaka aset OK: ${nb} latar, ${np} properti.`)
}
