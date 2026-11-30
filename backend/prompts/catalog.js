// Deskripsi pustaka untuk prompt AI. Dipakai bersama oleh Agent 1 (Sutradara,
// perlu tahu GUNA tiap aset) dan Agent 2 (Animator, perlu tahu UKURAN & posisi).
// Latar & properti dibaca dari shared/assets.js (tempat menambah aset gambar baru).
// Papan tulis & transisi dideskripsikan di sini; bila jenis baru ditambahkan di
// shared/catalog.js tanpa deskripsi, modul ini melempar error saat dimuat.
import { BACKGROUNDS, PROPS } from '@horizon/shared/assets'
import { BOARD_TYPES, TRANSITIONS } from '@horizon/shared/catalog'

export const BACKGROUNDS_DESC = Object.fromEntries(BACKGROUNDS.map((b) => [b.name, `${b.look} — cocok untuk: ${b.topics}`]))

// [guna, ukuran & penempatan]; titik (x,y) properti = DASAR benda.
export const PROPS_DESC = Object.fromEntries(PROPS.map((p) => [p.name, [p.use, `${p.size}; ${p.place}`]]))

// [kapan dipakai, struktur field untuk Animator]
export const BOARDS_DESC = {
  LineChart: [
    'hubungan dua besaran angka yang bisa dirumuskan (mis. rasio air-semen vs kuat tekan, waktu vs jarak); penonton menggeser nilai x dan melihat y berubah',
    `f: kurva yang DIHITUNG oleh kode, pilih salah satu:
       {kind:"abrams", A, B} → y = A / B^x (A>0, B>1; menurun)
       {kind:"linear", m, c} → y = m·x + c
       {kind:"exp", A, k}    → y = A·e^(k·x)
     x, y: {min, max, label ≤30, step?, unit?}; (max−min)/step ≤ 12. Nilai kurva pada rentang x harus masuk rentang y.
     zones: 1–4 pita {from, to, label ≤14, color pastel hex} di dalam rentang x.
     slider: {label SATU kata ≤8 huruf (mis. "suhu", "w/c"), min, max, start, unit?} di dalam rentang x.`,
  ],
  Timeline: [
    'urutan peristiwa berwaktu (sejarah, kronologi, tahapan bertanggal); 2–4 peristiwa yang bisa diklik',
    'events: 2–4 {year ≤8, label ≤16, detail ≤150}.',
  ],
  FlowChain: [
    'SIKLUS/proses melingkar TEPAT 4 tahap yang kembali ke awal (mis. siklus air). Meter + penggeser OPSIONAL, hanya bila ada besaran angka nyata yang memengaruhi proses (mis. suhu → laju penguapan)',
    'steps: TEPAT 4 {label ≤14, detail ≤110}. meter (≤20 karakter) & slider {label SATU kata ≤8 huruf, min, max, start, unit?} OPSIONAL — JANGAN diisi bila tidak ada besaran angka yang bermakna.',
  ],
  Steps: [
    'langkah/prosedur BERURUTAN 2–6 langkah yang tidak melingkar (mis. cara memasang, alur algoritma, tahapan kerja)',
    'steps: 2–6 {label ≤44, detail ≤110}. Penonton mengeklik langkah untuk membaca detailnya.',
  ],
  ConceptMap: [
    'satu konsep utama dengan 2–6 bagian/ciri/konsep terkait (mis. komponen sebuah sistem, jenis-jenis sesuatu, ciri-ciri)',
    'center ≤22 (konsep utama); nodes: 2–6 {label ≤18, detail ≤110}.',
  ],
  Compare: [
    'membandingkan DUA hal per aspek (mis. padat vs cair, Activity vs Fragment, sebelum vs sesudah, kelebihan vs kekurangan)',
    'left ≤20 & right ≤20 (nama kedua hal); rows: 2–5 {aspect ≤16, left ≤48, right ≤48}.',
  ],
  BarChart: [
    'membandingkan JUMLAH/angka dari data di materi (mis. persentase, populasi, nilai per kategori). Angka HARUS dari materi, jangan dikarang',
    'unit? ≤10 (mis. "%", "juta"); bars: 2–6 {label ≤12, value ≥0, detail? ≤110}.',
  ],
  CodeBlock: [
    'potongan kode program dari materi pemrograman (sintaks, contoh fungsi, konfigurasi); penonton mengeklik baris untuk penjelasannya',
    'language ≤12 (mis. "Kotlin", "Python"); lines: 2–10 {code ≤46 karakter (indentasi spasi boleh), note? ≤110}. Tulis kode yang benar & ringkas; potong bila terlalu panjang.',
  ],
  PhoneMockup: [
    'tampilan aplikasi ponsel / UI / navigasi antar layar (mis. bottom navigation, tab, alur layar aplikasi)',
    'appTitle ≤16; items: 1–4 teks singkat ≤16 (isi layar); tabs: 2–4 {label ≤10 (nama tab/layar), detail ≤110}.',
  ],
}

export const TRANSITIONS_DESC = {
  cut: 'potong langsung (konsep berlanjut di tempat yang sama)',
  fade: 'memudar (pergantian topik yang tenang)',
  pan: 'kamera bergeser ke latar baru (pindah lokasi)',
  zoom: 'kamera mendekat lalu berganti (masuk ke detail)',
  walk: 'maskot berjalan keluar lalu masuk di latar baru (perjalanan/langkah berikutnya)',
}

// Pastikan setiap jenis papan & transisi di katalog punya deskripsi.
for (const [names, desc, label] of [
  [BOARD_TYPES, BOARDS_DESC, 'papan'],
  [TRANSITIONS, TRANSITIONS_DESC, 'transisi'],
]) {
  const missing = names.filter((n) => !desc[n])
  if (missing.length) throw new Error(`prompts/catalog.js: deskripsi ${label} belum ada untuk: ${missing.join(', ')}`)
}

const list = (obj, fmt) => Object.entries(obj).map(([k, v]) => `- ${fmt(k, v)}`).join('\n')

/** Katalog untuk Sutradara: GUNA tiap aset (tanpa detail koordinat). */
export function catalogForPlanning() {
  return [
    '## Latar (background)',
    list(BACKGROUNDS_DESC, (k, v) => `"${k}": ${v}`),
    '## Properti (props)',
    list(PROPS_DESC, (k, [use]) => `${k}: ${use}`),
    '## Jenis papan tulis (board.type)',
    list(BOARDS_DESC, (k, [use]) => `${k}: ${use}`),
    '## Transisi antar scene (transitionToNext)',
    list(TRANSITIONS_DESC, (k, v) => `${k}: ${v}`),
  ].join('\n')
}

/** Katalog untuk Animator: ukuran, posisi, dan struktur field papan. */
export function catalogForStaging() {
  return [
    '## Latar (background)',
    list(BACKGROUNDS_DESC, (k, v) => `"${k}": ${v}`),
    '## Properti (props) — titik (x,y) = DASAR benda; scale opsional (0.6–1.4)',
    list(PROPS_DESC, (k, [use, place]) => `${k}: ${use}, ${place}.`),
    'Aturan: 3–6 properti; jangan menumpuk di x 230–730 bagian bawah karena tertutup tokoh/papan; jangan menutupi tokoh.',
    '## Papan tulis (board) — title ≤48 karakter, note ≤70',
    Object.entries(BOARDS_DESC)
      .map(([k, [use, fields], ], i) => `${i + 1}. ${k} — ${use}.\n   ${fields}`)
      .join('\n'),
  ].join('\n')
}
