// Materi demo: hasil AI yang sudah jadi (storyboard + semua scene), diputar TANPA memanggil AI.
// Berguna untuk mencoba/menilai aplikasi saat kuota model habis atau tanpa koneksi ke backend.
// Setiap demo dimuat terpisah (lazy) agar halaman utama tetap ringan.
// Format berkas: { file: {name}, storyboard, scenes[] } — diperiksa oleh `npm test` (scripts/check-demos.mjs).

export const DEMOS = [
  {
    id: 'navigasi-android',
    title: 'Navigasi Antar Layar Android',
    subtitle: 'Pemrograman mobile · 4 scene',
    load: () => import('./navigasi-android.json'),
  },
  {
    id: 'siklus-air',
    title: 'Siklus Air',
    subtitle: 'IPA SD · 5 scene',
    load: () => import('./siklus-air.json'),
  },
]
