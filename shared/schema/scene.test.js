// Uji skema scene. Jalankan dari root repo: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseScene } from './scene.js'

const base = () => ({
  background: 'alam',
  props: [{ asset: 'sun', x: 880, y: 70 }],
  extras: [
    {
      id: 'dina',
      name: 'Dina',
      x: 846,
      y: 428,
      fig: { skin: '#E8BE94', hair: { style: 'long', color: '#2B2118' }, top: '#7BC4A8', bottom: '#3B4A66' },
    },
  ],
  board: {
    type: 'Timeline',
    title: 'Contoh',
    events: [
      { year: '1908', label: 'A', detail: 'Peristiwa A.' },
      { year: '1928', label: 'B', detail: 'Peristiwa B.' },
    ],
  },
  lines: [
    { who: 'dina', expr: 'confused', text: 'Kenapa?' },
    { who: 'juna', expr: 'happy', text: 'Lihat papan ini.', act: [{ op: 'showBoard' }, { op: 'highlight', i: 1 }] },
  ],
  explore: 'Klik tiap peristiwa.',
})

test('scene tanpa kuis valid (kuis opsional)', () => {
  const r = parseScene(base())
  assert.equal(r.ok, true, r.errors?.join('\n'))
  assert.equal(r.scene.quiz, undefined)
})

test('kuis yang ada tetap diperiksa', () => {
  const s = base()
  s.quiz = { q: 'Tahun berapa B?', opts: ['1908', '1928'], ans: 5, ok: 'Benar.', no: 'Coba lagi.' }
  const r = parseScene(s)
  assert.equal(r.ok, false)
  assert.match(r.errors.join('\n'), /quiz\.ans/)
})

test('pembicara harus tokoh yang ada', () => {
  const s = base()
  s.lines[0].who = 'telu'
  assert.match(parseScene(s).errors.join('\n'), /pembicara "telu" tidak dikenal/)
})

test('highlight di luar jumlah item ditolak', () => {
  const s = base()
  s.lines[1].act = [{ op: 'highlight', i: 3 }]
  assert.match(parseScene(s).errors.join('\n'), /highlight\.i harus < 2/)
})
