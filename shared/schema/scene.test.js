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

test('contoh setiap jenis papan valid (shared/fixtures/boards.json)', async () => {
  const { readFileSync } = await import('node:fs')
  const { BOARD_TYPES } = await import('../catalog.js')
  const boards = JSON.parse(readFileSync(new URL('../fixtures/boards.json', import.meta.url), 'utf8'))
  for (const type of BOARD_TYPES) {
    assert.ok(boards[type], `contoh papan ${type} belum ada di fixtures/boards.json`)
    const s = base()
    s.board = boards[type]
    s.lines[1].act = type === 'LineChart' ? [{ op: 'showBoard' }] : [{ op: 'showBoard' }, { op: 'highlight', i: 1 }]
    const r = parseScene(s)
    assert.equal(r.ok, true, `${type}: ${r.errors?.join('\n')}`)
  }
})

test('FlowChain: meter tanpa slider ditolak; setSlider ke papan tanpa slider ditolak', async () => {
  const { readFileSync } = await import('node:fs')
  const boards = JSON.parse(readFileSync(new URL('../fixtures/boards.json', import.meta.url), 'utf8'))
  const s = base()
  s.board = { ...boards.FlowChain, meter: 'laju' }
  assert.match(parseScene(s).errors.join('\n'), /meter hanya boleh diisi bersama slider/)
  const t = base()
  t.board = boards.Steps
  t.lines[1].act = [{ op: 'setSlider', to: 3 }]
  assert.match(parseScene(t).errors.join('\n'), /tidak punya penggeser/)
})

test('judul scene sepanjang batas storyboard (60) diterima', () => {
  // Regresi 30 Nov 2026: judul 41–45 karakter dari storyboard ditolak skema scene (dulu maks 40).
  const s = base()
  s.sub = 'Unit Testing ViewModel dengan Fake Repository dan Hilt Module'.slice(0, 60)
  assert.equal(parseScene(s).ok, true)
})

test('highlight di luar jumlah item ditolak', () => {
  const s = base()
  s.lines[1].act = [{ op: 'highlight', i: 3 }]
  assert.match(parseScene(s).errors.join('\n'), /highlight\.i harus < 2/)
})
