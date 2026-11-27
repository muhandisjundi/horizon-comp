# CLAUDE.md — Proyek lomba Horizon 2026 (Web Development, "Crack the Egg")

Dokumen ini adalah ringkasan serah terima dari diskusi brainstorming di claude.ai. Baca seluruhnya sebelum mulai. Bahasa komunikasi dengan pemilik proyek: Bahasa Indonesia.

## 1. Lomba dan aturan (dari guidebook)
- Tema "Crack the Egg": kompetisi pemecahan kasus, membuat **website responsive** untuk SDG 4 (pendidikan berkualitas).
- Sub-tema (pilih satu): (1) pendidikan inklusif untuk ABK, atau (2) **platform pembelajaran digital interaktif lewat visualisasi dan simulasi** ← proyek ini masuk sub-tema 2.
- Tim 1–3 orang, 1 karya. Karya harus orisinal. **Template instan (WordPress/Wix dsb.) dilarang.**
- AI boleh dipakai, tapi pengembang bertanggung jawab: etis, melindungi data dan privasi pengguna, tanpa celah keamanan, bebas pelanggaran hak cipta.
- Karya harus **ready to use / sudah di-deploy** (disarankan Netlify atau Vercel).
- Pengumpulan: tautan repo GitHub + tautan hosting. Repo wajib punya `README.md` berisi: latar belakang, tujuan, fitur, tech stack, cara penggunaan.
- Jadwal di guidebook: pendaftaran 7–18 Nov 2026, pengerjaan 18–25 Nov, **pengumpulan 25 Nov 2026 23.59 WIB**, penjurian 28 Nov. Pemilik proyek menyebut waktu pengerjaan sampai Desember → **konfirmasi ke panitia** apakah jadwal berubah. Kriteria penilaian tidak ada di guidebook.

## 2. Konsep produk
Pengguna mengunggah materi (PDF) → sistem membaca dan membongkar materi → menentukan latar, karakter, dan alur animasi yang sesuai → menulis naskah/dialog → menyuarakan → memutar **video animasi 2D interaktif langsung di browser** (bukan merender file video).

Rumusan masalah: materi belajar umumnya PDF padat teks yang sulit dipahami; guru jarang punya waktu/kemampuan membuat media visual interaktif.

Referensi gaya (video yang dikirim pemilik proyek): Reel Skill (maskot tetap + panggung berganti), Ferron Labs (grafik interaktif + maskot), beton jembatan dan Geotextiles (ilustrasi datar 2D, latar berganti), Obsidian (isometrik), 25 Nabi 1 Peta (peta 3D, dilewati). Target kualitas: 2D datar, bukan 3D.

## 3. Keputusan yang sudah diambil
- **Karakter pengajar tetap: "Telu"** (maskot telur, cocok tema "Crack the Egg"). Tema web tetap. Yang berubah per materi: latar, properti, tokoh tambahan, isi papan tulis.
- **Tidak merender video.** Animasi SVG diputar di browser (Framer Motion/animasi bawaan). Kamera sinematik ditiru dengan pan/zoom layer.
- **AI memilih dan menyusun, tidak menulis kode animasi.** Claude mengembalikan JSON scene yang divalidasi (zod), lalu pemutar merender dari pustaka aset buatan developer. Objek yang tidak ada di pustaka boleh digambar AI sebagai SVG sederhana, **disaring (whitelist tag, tanpa skrip/ref eksternal)** lalu di-cache.
- **Tanpa n8n.** Orkestrasi cukup 3 fungsi serverless (Vercel/Netlify): `/api/analyze`, `/api/scene`, `/api/tts`. Alasan: n8n menambah dependensi yang bisa mati saat juri menilai, dan repo harus berisi kodenya.
- **LLM: Claude API** (output JSON terstruktur, panggilan scene dibuat **paralel**, pertimbangkan prompt caching, scene pertama diputar begitu siap). API key hanya di sisi server, beri rate limit.
- **Suara: ElevenLabs direncanakan**, dengan fallback Web Speech API.
  - Free plan: sekitar 10 ribu kredit/bulan (~10 menit TTS), **tanpa lisensi komersial dan wajib atribusi**; Starter ~$6/bulan memberi lisensi komersial dan 30 ribu kredit. Satu video ±4 menit, jadi kuota free sangat kecil.
  - Rencana: audio materi demo di-pre-generate; unggahan pengguna pakai ElevenLabs bila kuota ada, otomatis jatuh ke Web Speech bila habis/gagal; cache audio per kalimat.
  - Ada endpoint `/v1/text-to-speech/{voice_id}/with-timestamps` (waktu per karakter) dan endpoint dialog dengan timestamp. **Dukungan TTS bahasa Indonesia belum diverifikasi** — tes suaranya dulu.
- Baca PDF: pdf.js di browser untuk PDF teks; untuk PDF banyak gambar bisa kirim PDF langsung ke Claude (lebih mahal). PDF hasil scan (butuh OCR) ditunda.
- Stack: **React + Vite + Tailwind CSS**, SVG untuk visual, zod untuk validasi.
- Privasi: jangan simpan PDF di server, cantumkan di README bahwa isi dikirim ke penyedia AI; tanpa login; progres di localStorage/IndexedDB.

## 4. Alur pipeline (target)
1. Unggah PDF → ekstrak teks per halaman (pdf.js), potong per bagian.
2. **Analisis** (Claude #1): topik, tujuan belajar, konsep kunci, tingkat kesulitan.
3. **Sutradara** (Claude #2): pilih latar, tokoh tambahan, metafora, outline 6–8 scene beserta halaman sumber.
4. **Scene** (Claude #3, paralel): dialog, ekspresi, aksi, isi papan tulis, kuis → JSON.
5. Validasi zod (perbaiki sekali; gagal → tampilan cadangan).
6. TTS per baris dialog.
7. Pemutar: subtitle, kontrol, jeda untuk eksplorasi dan kuis. Jawaban benar membuat Telu/efek bintang (opsional: cangkang retak).
8. Cache hasil berdasarkan hash PDF. Siapkan 2–3 materi demo yang sudah jadi untuk juri (hemat kuota API).

## 5. Prototipe di folder `prototypes/` (HTML mandiri, bisa dibuka di browser)
- `v3-tiga-materi.html` — **yang terbaru dan terpenting.** Satu mesin, tiga materi (beton, sejarah Proklamasi, siklus air). Berisi: pustaka latar (`BGS`), properti (`PROPS`), pembuat tokoh (`makeFigure`), maskot Telu (`makeTelu`), komponen papan tulis (`LineChart`, `Timeline`, `FlowChain` di `COMPONENTS`), player, dan array `SCENES` yang **adalah contoh skema JSON scene**.
- `v2-karakter-dialog.html` — versi awal karakter (Telu + Bima) untuk scene "Kenapa dibagi √d_k".
- `v1-grafik-transformer.html` — versi grafik saja, 10 scene dari materi Transformer (referensi komponen matriks/attention).
- `sample/` berisi PPTX materi contoh (Deep Learning Session 6: Transformers) untuk menguji pipeline.

### Skema scene dari v3 (jadikan dasar skema zod)
```
{ background: 'konstruksi'|'sejarah'|'alam',
  props:[{asset, x, y, scale?}],
  extras:[{id, name, x, y, scale, expr, tag, fig:{skin, hair:{style:'short'|'long'|'none',color}, hat:'none'|'helm'|'peci', top, bottom, vest?, labcoat?, item:'none'|'clipboard'|'flag'|'beaker'}}],
  board:{type:'LineChart'|'Timeline'|'FlowChain', title, note, ...spesifik komponen},
  lines:[{who, expr:'neutral'|'happy'|'confused'|'surprised'|'think', other?, text, act?:[{op:'showBoard'|'point'|'rest'|'setSlider'|'highlight'|'hop', ...}]}],
  explore:'teks instruksi eksplorasi',
  quiz:{q, opts:[], ans, ok, no} }
```
Catatan: angka di papan tulis sebaiknya **dihitung oleh kode** (mis. `compute:'softmax'`), bukan ditulis AI. Di v1, cara ini menemukan angka yang tidak cocok di slide sumber (slide 30, baris "am": materi menulis [0.175, 0.319, 0.506], hitung ulang [0.163, 0.297, 0.541]).

## 6. Langkah berikutnya yang disarankan
1. Inisialisasi proyek Vite + React + Tailwind, pindahkan pustaka dari v3 menjadi modul/komponen (latar, properti, tokoh, komponen papan tulis, player).
2. Tulis skema zod dari bagian 5 dan renderer yang membaca JSON.
3. Tulis system prompt untuk 3 panggilan Claude (analisis, sutradara, scene) dan uji dengan `sample/` serta 1–2 PDF lain.
4. Fungsi serverless + rate limit + cache; deploy ke Vercel sejak awal.
5. Perbanyak pustaka (latar, properti, komponen: grafik batang, diagram sel, dsb.), lalu integrasi TTS.
6. Tulis README sesuai syarat lomba sejak awal, cantumkan sumber/lisensi aset (aset di prototipe digambar sendiri dengan SVG).

## 7. Hal yang belum diputuskan
- Akses/biaya API: Claude API (sudah dipilih), plan ElevenLabs (free vs Starter), dan apakah suara Indonesia-nya memadai.
- Jadwal pengumpulan sebenarnya (25 Nov vs Desember).
- Cakupan minimal untuk pengumpulan, bila waktu sempit: 1 latar, Telu + 1–2 tokoh, 3–4 komponen papan tulis, 1 materi demo yang jalan dari PDF sampai video.
