// Materi demo: hasil AI yang sudah jadi (storyboard + semua scene), diputar TANPA memanggil AI.
// Berguna untuk mencoba/menilai aplikasi saat kuota model habis atau tanpa koneksi ke backend.
// Setiap demo dimuat terpisah (lazy) agar halaman utama tetap ringan.
// Format berkas: { file: {name}, storyboard, scenes[] } — diperiksa oleh `npm test` (scripts/check-demos.mjs).
//
// Suara demo: <id>.audio.json (peta "peran|teks" → file MP3 di public/demo-audio/), dibuat SEKALI
// dengan `npm run demo-audio` di backend. Bila belum ada, demo memakai suara biasa.

// Peta audio opsional; dimuat hanya bila berkasnya ada.
const AUDIO = import.meta.glob('./*.audio.json')

const loadAudio = async (id) => (await AUDIO[`./${id}.audio.json`]?.())?.default ?? null

export const DEMOS = [
  {
    id: 'navigasi-android',
    title: 'Navigasi Antar Layar Android',
    subtitle: 'Pemrograman mobile · 4 scene',
    load: () => import('./navigasi-android.json'),
    loadAudio: () => loadAudio('navigasi-android'),
  },
  {
    id: 'siklus-air',
    title: 'Siklus Air',
    subtitle: 'IPA SD · 5 scene',
    load: () => import('./siklus-air.json'),
    loadAudio: () => loadAudio('siklus-air'),
  },
]
