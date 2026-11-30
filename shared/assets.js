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
  // Latar netral: dipakai bila topik tidak cocok dengan latar khusus di atas.
  { name: 'kelas', look: 'ruang kelas: dinding krem, panel kayu, dua jendela, lantai ubin', topics: 'NETRAL — materi sekolah/umum apa pun, bahasa, matematika, pengantar' },
  { name: 'ruang-kerja', look: 'ruang kerja modern: jendela kota, rak buku, lampu gantung, karpet', topics: 'teknologi, pemrograman, desain, bisnis, ekonomi, perkantoran' },
  { name: 'laboratorium', look: 'lab sains: rak labu kimia, meja lab memanjang, lantai ubin', topics: 'kimia, biologi, fisika, kesehatan, percobaan' },
  { name: 'kota', look: 'jalan kota: gedung tinggi, jalan raya, lampu jalan, trotoar', topics: 'sosial, ekonomi, transportasi, tata kota, kewarganegaraan' },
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
  // Teknologi
  { name: 'laptop', use: 'laptop terbuka dengan kode di layar — pemrograman, komputer', size: '±136×80', place: 'di lantai, y 440–480, tepi kiri (x 220–260) atau kanan (x 700–740); scale 1.3–1.6 agar menonjol' },
  { name: 'smartphone', use: 'ponsel besar di dudukan, layar aplikasi + navigasi bawah — aplikasi mobile, UI', size: '±56×116', place: 'di lantai, y 440–480, dekat tokoh (x 230–260 atau 700–730); scale 1.3–1.6 agar menonjol' },
  { name: 'server-rack', use: 'lemari server dengan lampu berkedip — jaringan, cloud, database', size: '±92×196', place: 'y 412–420, tepi belakang (x 260–290 atau 680–720)' },
  { name: 'monitor', use: 'monitor dengan grafik di layar — data, statistik, desain, komputer', size: '±116×108', place: 'di lantai, y 440–480, tepi kiri (x 230–260) atau kanan (x 700–730)' },
  { name: 'router-wifi', use: 'router dengan sinyal wifi berkedip — internet, jaringan, komunikasi', size: '±76×110', place: 'di lantai, y 440–480, tepi kiri (x 230–260) atau kanan (x 700–730)' },
  // Belajar & sains
  { name: 'buku-tumpuk', use: 'tumpukan tiga buku — membaca, literasi, materi umum', size: '±96×58', place: 'di lantai, y 450–485, dekat tokoh (x 230–260 atau 700–730)' },
  { name: 'meja', use: 'meja kayu — kelas, kantor, ruang kerja', size: '±208×94', place: 'di lantai, y 440–470, tepi kiri (x 250–280) atau kanan (x 680–710)' },
  { name: 'globe', use: 'bola dunia berputar di dudukan — geografi, sejarah dunia, bahasa', size: '±76×108', place: 'di lantai, y 450–485, dekat tokoh (x 230–260 atau 700–730)' },
  { name: 'mikroskop', use: 'mikroskop — biologi, sel, mikroorganisme, kesehatan', size: '±76×120', place: 'di lantai, y 450–485, dekat tokoh (x 230–260 atau 700–730)' },
  { name: 'tabung-reaksi', use: 'rak tabung reaksi berisi cairan berwarna — kimia, percobaan', size: '±108×84', place: 'di lantai, y 450–485, dekat tokoh (x 230–260 atau 700–730)' },
  // Kesehatan & ekonomi
  { name: 'jantung', use: 'model jantung berdenyut di dudukan — kesehatan, tubuh manusia, biologi', size: '±84×126', place: 'di lantai, y 450–485, dekat tokoh (x 230–260 atau 700–730)' },
  { name: 'koin-tumpuk', use: 'dua tumpukan koin emas — ekonomi, keuangan, uang, tabungan', size: '±90×52', place: 'di lantai, y 455–485, dekat tokoh (x 230–260 atau 700–730)' },
  { name: 'grafik-naik', use: 'papan kecil berisi grafik batang & panah naik — ekonomi, bisnis, pertumbuhan', size: '±104×136', place: 'di lantai, y 440–480, tepi kiri (x 230–260) atau kanan (x 700–730)' },
]
