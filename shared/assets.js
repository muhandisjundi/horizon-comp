// DAFTAR ASET GAMBAR (latar & properti) — satu-satunya tempat deskripsi aset.
//
// Menambah aset baru = 2 langkah:
//   1. taruh file gambarnya di frontend/src/library/backgrounds/<name>.jsx
//      atau frontend/src/library/props/<name>.jsx
//   2. tambahkan satu entri di daftar di bawah (name harus sama dengan nama file)
// Lalu jalankan `npm run check:assets` dari root untuk memastikan semuanya benar.
// Panduan & prompt untuk membuat aset dengan Claude chat: docs/prompts/.
//
// Daftar ini dibaca oleh: skema zod (nama yang sah), Agent 1 (kapan aset cocok dipakai),
// dan Agent 2 (ukuran & posisi di panggung).

/**
 * Latar: menggambar seluruh panggung 960×540. Tanah/lantai mulai sekitar y 410–420.
 * @type {Array<{name: string, look: string, topics: string}>}
 *   look   = seperti apa tampilannya
 *   topics = materi apa yang cocok memakai latar ini
 */
export const BACKGROUNDS = [
  { name: 'konstruksi', look: 'langit biru, siluet gedung, tanah cokelat proyek', topics: 'teknik sipil, bangunan, pekerjaan lapangan' },
  { name: 'sejarah', look: 'langit senja krem, pepohonan kering, lantai paving', topics: 'sejarah, budaya, peristiwa masa lalu' },
  { name: 'alam', look: 'langit cerah, padang rumput hijau', topics: 'sains alam, lingkungan, geografi, biologi' },
]

/**
 * Properti: benda di panggung. Titik (0,0) = DASAR benda (tengah bawah), y negatif ke atas.
 * @type {Array<{name: string, use: string, size: string, place: string}>}
 *   use   = benda apa / untuk materi apa
 *   size  = perkiraan lebar×tinggi dalam satuan panggung
 *   place = saran posisi (x, y) di panggung 960×540
 */
export const PROPS = [
  { name: 'crane', use: 'derek proyek', size: 'tinggi ±350, lengan ke kanan ±180', place: 'tepi kiri (x 60–110), y 412' },
  { name: 'mixer', use: 'truk molen beton', size: '±90×100', place: 'di tanah, y 470–485' },
  { name: 'cone', use: 'kerucut lalu lintas', size: 'kecil ±36×42', place: 'di tanah, y 460–480' },
  { name: 'bricks', use: 'tumpukan bata', size: '±90×30', place: 'di tanah, y 470–485' },
  { name: 'pillar', use: 'tiang + balok jembatan', size: '±200×186', place: 'y 412, kanan belakang tokoh (x 760–820)' },
  { name: 'flag', use: 'tiang bendera merah-putih', size: 'tinggi ±120', place: 'di tanah, y 412–430' },
  { name: 'building', use: 'gedung bergaya kolonial', size: '±250×166', place: 'y 412, di tepi (x 90–130 atau 830–870)' },
  { name: 'tree', use: 'pohon', size: '±70×120', place: 'di tanah, y 420–480' },
  { name: 'mountain', use: 'gunung bersalju', size: '±380×220', place: 'y 424, di tepi (x 780–840 atau 120–180)' },
  { name: 'cloud', use: 'awan bergerak', size: '±100×40', place: 'di langit, y 30–90' },
  { name: 'sun', use: 'matahari', size: '±120×120 (titik = pusat)', place: 'di langit, y 50–90, biasanya x 850–900' },
  { name: 'sea', use: 'laut selebar panggung', size: '960×40', place: 'selalu x 480, y 424 (cocok untuk latar "alam")' },
]
