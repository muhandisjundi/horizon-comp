// Deskripsi pustaka aset untuk prompt AI. Dipakai bersama oleh Agent 1 (Sutradara,
// perlu tahu GUNA tiap aset) dan Agent 2 (Animator, perlu tahu UKURAN & posisi).
// Nama aset diambil dari shared/catalog.js; bila aset baru ditambahkan di sana tanpa
// deskripsi di sini, modul ini melempar error saat dimuat (agar tidak terlupa).
import { BACKGROUND_NAMES, BOARD_TYPES, PROP_NAMES, TRANSITIONS } from '@horizon/shared/catalog'

export const BACKGROUNDS_DESC = {
  konstruksi: 'langit biru, siluet gedung, tanah cokelat proyek — teknik, bangunan, pekerjaan lapangan',
  sejarah: 'langit senja krem, pepohonan kering, lantai paving — sejarah, budaya, peristiwa masa lalu',
  alam: 'langit cerah, padang rumput hijau — sains alam, lingkungan, geografi, biologi',
}

// [guna, ukuran & penempatan]; titik (x,y) properti = DASAR benda.
export const PROPS_DESC = {
  crane: ['derek proyek', 'tinggi ±350, lengan ke kanan ±180; tepi kiri (x 60–110), y 412'],
  mixer: ['truk molen beton', '±90×100; di tanah, y 470–485'],
  cone: ['kerucut lalu lintas', 'kecil; di tanah, y 460–480'],
  bricks: ['tumpukan bata', '±90×30; di tanah, y 470–485'],
  pillar: ['tiang + balok jembatan', '±200×186; y 412, kanan belakang tokoh (x 760–820)'],
  flag: ['tiang bendera merah-putih', 'tinggi ±120; di tanah, y 412–430'],
  building: ['gedung bergaya kolonial', '±250×166; y 412, di tepi (x 90–130 atau 830–870)'],
  tree: ['pohon', '±70×120; di tanah, y 420–480'],
  mountain: ['gunung bersalju', '±380×220; y 424, di tepi (x 780–840 atau 120–180)'],
  cloud: ['awan bergerak', 'di langit, y 30–90'],
  sun: ['matahari', 'di langit, y 50–90, biasanya x 850–900'],
  sea: ['laut selebar panggung', 'selalu x 480, y 424 (cocok untuk latar "alam")'],
}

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
    'proses/siklus TEPAT 4 tahap (mis. siklus air, tahap pembuatan); plus satu meter yang naik-turun mengikuti penggeser (mis. suhu → laju penguapan)',
    'steps: TEPAT 4 {label ≤14, detail ≤110}; meter: ≤20 karakter; slider: {label SATU kata ≤8 huruf (mis. "suhu"), min, max, start, unit?}.',
  ],
}

export const TRANSITIONS_DESC = {
  cut: 'potong langsung (konsep berlanjut di tempat yang sama)',
  fade: 'memudar (pergantian topik yang tenang)',
  pan: 'kamera bergeser ke latar baru (pindah lokasi)',
  zoom: 'kamera mendekat lalu berganti (masuk ke detail)',
  walk: 'maskot berjalan keluar lalu masuk di latar baru (perjalanan/langkah berikutnya)',
}

// Pastikan setiap aset di katalog punya deskripsi.
for (const [names, desc, label] of [
  [BACKGROUND_NAMES, BACKGROUNDS_DESC, 'latar'],
  [PROP_NAMES, PROPS_DESC, 'properti'],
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
