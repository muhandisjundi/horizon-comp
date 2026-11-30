// Uji skema storyboard. Jalankan dari root repo: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseStoryboard } from './storyboard.js'

const fixture = JSON.parse(readFileSync(new URL('../fixtures/storyboard-siklus-air.json', import.meta.url), 'utf8'))
const clone = () => structuredClone(fixture)
const errorsOf = (data) => {
  const r = parseStoryboard(data)
  assert.equal(r.ok, false, 'seharusnya ditolak')
  return r.errors.join('\n')
}

test('contoh storyboard siklus air valid', () => {
  const r = parseStoryboard(fixture)
  assert.equal(r.ok, true, r.errors?.join('\n'))
  assert.equal(r.storyboard.scenes.length, 5)
})

test('menerima string JSON dan menolak JSON rusak', () => {
  assert.equal(parseStoryboard(JSON.stringify(fixture)).ok, true)
  assert.match(errorsOf('{ bukan json'), /JSON tidak valid/)
})

test('tokoh di scene harus ada di cast', () => {
  const s = clone()
  s.scenes[1].cast = ['budi']
  assert.match(errorsOf(s), /scenes\.1\.cast\.0: tokoh "budi" tidak ada/)
})

test('cast tidak boleh memakai id maskot', () => {
  const s = clone()
  s.cast[0].id = 'juna'
  s.scenes.forEach((sc) => (sc.cast = ['juna']))
  assert.match(errorsOf(s), /cast\.0\.id: id "juna" dipakai maskot/)
})

test('transisi wajib kecuali scene terakhir', () => {
  const s = clone()
  delete s.scenes[2].transitionToNext
  assert.match(errorsOf(s), /scenes\.2\.transitionToNext/)
  const ok = clone()
  delete ok.scenes[4].transitionToNext
  assert.equal(parseStoryboard(ok).ok, true)
})

test('jumlah scene 3 sampai 13', () => {
  const few = clone()
  few.scenes = few.scenes.slice(0, 2)
  errorsOf(few)
  const many = clone()
  many.scenes = Array.from({ length: 14 }, () => ({ ...fixture.scenes[0] }))
  errorsOf(many)
})

test('latar, properti, papan, dan transisi harus dari katalog', () => {
  const s = clone()
  s.scenes[0].background = 'luar-angkasa'
  s.scenes[0].props = ['roket']
  s.scenes[0].board.type = 'Diagram3D'
  s.scenes[0].transitionToNext = 'teleport'
  const e = errorsOf(s)
  for (const path of ['scenes.0.background', 'scenes.0.props.0', 'scenes.0.board.type', 'scenes.0.transitionToNext']) {
    assert.ok(e.includes(path), `kesalahan untuk ${path} tidak muncul:\n${e}`)
  }
})
