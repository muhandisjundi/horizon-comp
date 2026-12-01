# CLAUDE.md — Proyek lomba Horizon 2026 (Web Development, "Crack the Egg")

Dokumen serah terima proyek. Baca seluruhnya sebelum mulai. Bahasa komunikasi dengan pemilik proyek: **Bahasa Indonesia**.

## 0. Aturan kerja dengan pemilik proyek
- **Jangan pernah `git push`.** Pemilik proyek yang melakukan push sendiri. Commit hanya bila diminta.
- **Pecah pekerjaan menjadi update kecil.** Jangan menyerahkan perubahan besar sekaligus. Setelah bekerja, sampaikan daftar update kecil (per kelompok: file mana saja, untuk apa, usulan pesan commit) agar pemilik proyek bisa commit dan push sedikit demi sedikit.
- **Setiap kali mengedit, jelaskan file apa yang diubah dan untuk apa.**
- Banyak sesi berupa **diskusi arah produk**, bukan hanya update kode. Saat pemilik proyek bertanya atau melempar ide, diskusikan dulu (pendapat, untung-rugi, pertanyaan balik), jangan langsung mengubah kode kecuali diminta.

## 1. Lomba dan aturan (dari guidebook)
- Tema "Crack the Egg": kompetisi pemecahan kasus, membuat **website responsive** untuk SDG 4 (pendidikan berkualitas).
- Sub-tema (pilih satu): (1) pendidikan inklusif untuk ABK, atau (2) **platform pembelajaran digital interaktif lewat visualisasi dan simulasi** ← proyek ini masuk sub-tema 2.
- Tim 1–3 orang, 1 karya. Karya harus orisinal. **Template instan (WordPress/Wix dsb.) dilarang.**
- AI boleh dipakai, tapi pengembang bertanggung jawab: etis, melindungi data dan privasi pengguna, tanpa celah keamanan, bebas pelanggaran hak cipta.
- Karya harus **ready to use / sudah di-deploy** (disarankan Netlify atau Vercel).
- Pengumpulan: tautan repo GitHub + tautan hosting. Repo wajib punya `README.md` berisi: latar belakang, tujuan, fitur, tech stack, cara penggunaan.
- Jadwal di guidebook: pengerjaan 18–25 Nov 2026, pengumpulan 25 Nov 2026 23.59 WIB, penjurian 28 Nov. Pemilik proyek menyebut waktu pengerjaan sampai Desember → jadwal sebenarnya **perlu dikonfirmasi ke panitia**. Kriteria penilaian tidak ada di guidebook.

## 2. Konsep produk
Pengguna mengunggah materi (PDF) → sistem membaca dan membongkar materi → menentukan latar, karakter, alur, dan transisi antar scene → menulis naskah/dialog → menyuarakan → memutar **video animasi 2D interaktif langsung di browser** (bukan merender file video).

Rumusan masalah: materi belajar umumnya PDF padat teks yang sulit dipahami; guru jarang punya waktu/kemampuan membuat media visual interaktif.

Referensi gaya: Reel Skill (maskot tetap + panggung berganti), Ferron Labs (grafik interaktif + maskot), video beton jembatan dan Geotextiles (ilustrasi datar 2D, latar berganti). Target kualitas: 2D datar, bukan 3D.

## 3. Keputusan yang sudah diambil
- **Maskot pengajar tetap: "Profesor Juna".** Menggantikan Telu (maskot telur di prototipe). **Bentuknya bukan telur lagi; desain belum ditentukan.** Di kode, id maskot sudah `juna` (`MASCOT_ID`, `MASCOT_NAME` di `catalog.js`); komponen `Mascot.jsx` masih memakai gambar telur sementara dan tinggal diganti isinya setelah desain Profesor Juna ada. Yang berubah per materi: latar, properti, tokoh tambahan, isi papan tulis.
- **Tidak merender video.** Animasi SVG diputar di browser. Kamera sinematik ditiru dengan pan/zoom layer. Alasan: interaktivitas (slider, klik, kuis) adalah inti sub-tema; text-to-video AI mahal, lambat, tokoh tidak konsisten, dan tidak interaktif.
- **AI memilih dan menyusun, tidak menulis kode animasi.** AI mengembalikan JSON yang divalidasi zod, lalu pemutar merender dari pustaka aset buatan developer. Objek yang tidak ada di pustaka boleh digambar AI sebagai SVG sederhana, **disaring (whitelist tag, tanpa skrip/ref eksternal)** lalu di-cache.
- **Dua agent (workflow 2 tahap dengan peran tetap, bukan agent otonom):**
  - **Agent 1 "Sutradara"**: membaca PDF langsung → **storyboard** terstruktur (JSON, divalidasi zod): ringkasan materi, tujuan belajar, daftar scene beserta konsep, latar, tokoh, metafora, transisi ke scene berikutnya, garis besar dialog, ide interaksi, kuis, halaman sumber. Wajib diberi **katalog pustaka aset** di prompt agar hanya memilih yang bisa dirender. Model saat pengembangan: **Gemini `gemini-3.6-flash`** (cadangan `gemini-3.5-flash-lite`), keduanya tier gratis dan sudah teruji bisa membaca PDF + JSON terstruktur. `gemini-4-neon` (pilihan awal) tidak punya kuota gratis. Daftar model yang tersedia untuk kunci yang dipakai: `npm run models` di `backend/`.
  - **Agent 2 "Animator"**: storyboard + nomor scene → **JSON scene** (skema `scene.js`). Dipanggil **per scene, paralel**; scene 1 dipanggil duluan dan langsung diputar. Model saat pengembangan: **`openrouter:baidu/ernie-5.5-flash-preview:free`** (rencana produk: Claude Opus `claude-opus-5-5` setelah saldo diisi), memakai structured outputs + validasi zod, perbaikan sekali bila gagal, lalu tampilan cadangan.
  - Model tiap agent **diatur lewat konfigurasi/env**, dengan **cadangan** (mis. Agent 1 jatuh ke Claude bila Gemini gagal/kuota habis). Provider yang didukung: `claude`, `gemini`, `openrouter`.
  - **Status akses API (30 Nov 2026):** saldo API Anthropic $0 (perlu "Add funds"); `gemini-4-neon` tidak punya kuota gratis (`limit: 0`, perlu billing Google); model Gemini Flash gratis sering 503/timeout. **OpenRouter tier gratis jalan**: uji Agent 2 (storyboard siklus air, 5 scene) → `baidu/ernie-5.5-flash-preview:free` 5/5 lolos tanpa perbaikan, 75 dtk, dialog natural; `nvidia/nemotron-3.5-super-vl:free` 5/5 tapi semua perlu perbaikan, 266 dtk; `google/gemma-4-31b-it:free` tidak mendukung JSON terstruktur. Kuota gratis OpenRouter kecil (±50 permintaan/hari tanpa beli kredit), jadi untuk demo juri tetap perlu model berbayar atau materi demo yang dibuat lebih dulu.
  - **Tanpa tinjauan storyboard oleh pengguna**: unggah → storyboard → animasi langsung. Storyboard boleh ditampilkan di panel "proses AI" untuk juri.
  - **Jumlah scene: 5–9 per materi, ditentukan Agent 1 sesuai kerumitan, maksimal 13** (skema storyboard: min 3, maks 13).
- **Workflow disimpan sebagai kode di repo** (bukan n8n/Make): juri harus bisa melihat kodenya dan tidak boleh ada layanan pihak ketiga yang bisa mati saat penilaian. Endpoint serverless: `/api/storyboard`, `/api/scene`, `/api/tts`. Urutan panggilan diatur frontend sehingga tiap fungsi berumur pendek (aman dari batas waktu serverless); Agent 1 memakai streaming.
- **Backend: JavaScript** (Node), agar skema zod dan katalog aset dipakai bersama frontend dan backend.
- **API key hanya di sisi server** (environment variable di Vercel: `GEMINI_API_KEY`, `ANTHROPIC_API_KEY`), beri rate limit.
- **Suara (1 Des 2026): ElevenLabs + Web Speech.** `/api/tts` (backend/lib/tts.js, model eleven_flash_v2_5, suara otomatis Roger/Charlie/Sarah) untuk UNGGAHAN ASLI; materi demo memakai MP3 yang dibuat SEKALI (`npm run demo-audio -w backend` → frontend/public/demo-audio + demos/*.audio.json, ±3.100 kredit) sehingga demo tidak memanggil API. Cadangan: Web Speech API — `frontend/src/player/speech.js`: suara bahasa Indonesia bawaan browser (Edge: Ardi/Gadis, Chrome: Google), pemutar menunggu suara selesai sebelum pindah baris, tombol on/off + pilihan suara (diingat di localStorage), tanpa suara Indonesia → pemutar tetap jalan tanpa suara. ElevenLabs tetap opsi peningkatan nanti:
  - Free plan: sekitar 10 ribu kredit/bulan (~10 menit TTS), tanpa lisensi komersial dan wajib atribusi; Starter ~$6/bulan memberi lisensi komersial dan 30 ribu kredit.
  - Rencana: audio materi demo di-pre-generate; unggahan pengguna pakai ElevenLabs bila kuota ada, otomatis jatuh ke Web Speech bila habis/gagal; cache audio per kalimat.
  - **Dukungan TTS bahasa Indonesia belum diverifikasi.**
- Stack frontend: **React + Vite + Tailwind CSS**, SVG untuk visual, zod untuk validasi.
- **Tampilan frontend (dirombak 30 Nov 2026):** satu halaman — (1) pratinjau panggung dengan latar dari pustaka + tombol unggah PDF di tengah, (2) pemutar materi di tempat yang sama dengan keterangan berkas di bawahnya, (3) bagian Kuis yang **opsional** (kuis tidak lagi di dalam pemutar), (4) bagian Rangkuman. Tema warna tetap. Tab materi contoh, galeri aset, panel JSON, dan "Coba JSON sendiri" sudah dihapus.
- Privasi: jangan simpan PDF di server; README harus menyebut bahwa isi PDF dikirim ke penyedia AI (**Google dan Anthropic**); tanpa login; progres dan cache hasil di IndexedDB/localStorage.

## 4. Alur pipeline (target)
1. Unggah PDF di browser → kirim ke `/api/storyboard`.
2. **Agent 1 (Sutradara)** membaca PDF → storyboard (validasi zod).
3. **Agent 2 (Animator)** per scene: scene 1 dulu, lalu sisanya paralel → JSON scene (validasi zod; perbaiki sekali; gagal → tampilan cadangan).
4. TTS per baris dialog.
5. Pemutar: subtitle, kontrol, transisi antar scene, jeda untuk eksplorasi dan kuis. Jawaban benar memberi efek bintang.
6. Cache hasil berdasarkan hash PDF. Materi demo untuk juri disimpan sebagai JSON statis di repo (hemat kuota API).

## 5. Struktur repo dan status
Repo adalah **npm workspaces** (`package.json` di root): jalankan `npm install` **sekali dari root**
(tidak lagi per folder). Skrip root: `npm run dev:frontend`, `npm run dev:backend`, `npm run build`, `npm test`.
```
CLAUDE.md
package.json   workspaces: shared, frontend, backend (satu package-lock.json di root)
shared/        paket @horizon/shared, dipakai frontend & backend (impor: '@horizon/shared/...')
  assets.js          DAFTAR LATAR & PROPERTI (nama + deskripsi) — satu-satunya tempat menambah aset gambar
  catalog.js         nama sah (dari assets.js), ekspresi, jenis papan, TRANSITIONS, LEVELS, SCENE_LIMITS, MASCOT_ID
  compute.js         fungsi hitung papan tulis (kurva, softmax)
  schema/scene.js    skema zod scene + parseScene (cek referensi silang)
  schema/storyboard.js  skema zod storyboard (kontrak Agent 1 → Agent 2) + parseStoryboard
  schema/*.test.js   uji node:test (npm test dari root)
  fixtures/storyboard-siklus-air.json  contoh storyboard 5 scene (untuk uji Agent 2)
  fixtures/boards.json  satu contoh per jenis papan (dipakai uji otomatis & halaman ?pustaka)
frontend/      React + Vite + Tailwind; satu halaman (App.jsx)
  prototypes/  HTML mandiri: v1 (grafik Transformer), v2 (karakter+dialog), v3 (tiga materi, paling penting)
  sample/      PPTX materi contoh (Deep Learning Session 6: Transformers) untuk uji pipeline
  src/App.jsx  alur halaman: unggah PDF → /api/storyboard → /api/scene (scene 1 dulu, lalu paralel)
  src/components/  HeroPreview (pratinjau panggung + latar berganti), UploadCard (unggah/seret PDF;
               tombol "(dev) muat hasil uji .json" hanya saat npm run dev), LessonInfo (berkas & daftar scene),
               QuizSection (kuis opsional: kuis scene + kuis penutup), SummarySection (rangkuman)
  src/lib/api.js   klien backend (dev: proxy Vite /api → localhost:3001; produksi: VITE_API_URL)
  src/library/ pustaka aset: tokoh (Mascot, Figure), papan tulis board/ (9 jenis, lihat skema scene),
               backgrounds/<nama>.jsx & props/<nama>.jsx — SATU FILE PER ASET, terdaftar otomatis
               (import.meta.glob); halaman pratinjau dev: http://localhost:5173/?pustaka
docs/prompts/  prompt untuk membuat latar & properti dengan Claude chat (README.md = langkah-langkahnya)
scripts/check-assets.mjs  pemeriksa aset: daftar ↔ file cocok, file aman (tanpa skrip/tautan/event); npm run check:assets
  src/player/  Player (satu scene: dialog → eksplorasi, tanpa kuis), LessonPlayer (semua scene + transisi masuk)
backend/       Node ≥22, ES module; dideploy sebagai project Vercel terpisah (root backend/)
  api/         satu file = satu endpoint (export GET/POST/OPTIONS, format Web Request/Response)
    health.js      cek konfigurasi (tanpa menampilkan isi kunci)
    storyboard.js  Agent 1: terima & periksa PDF (maks 4 MB) → storyboard
    scene.js       Agent 2: {storyboard, index} → scene
  agents/ + prompts/  sutradara.js & animator.js; prompts/catalog.js = deskripsi aset bersama kedua agent
  scripts/try-sutradara.js  uji rantai PDF → storyboard → semua scene (npm run try:sutradara -- file.pdf)
  lib/config.js    satu-satunya pembaca env; model per agent berformat provider:model + cadangan
  lib/http.js      CORS (hanya ALLOWED_ORIGINS), rate limit di memori per instans, error aman
  lib/llm/         claude.js, gemini.js, openrouter.js (antarmuka sama: PDF opsional + skema zod → JSON),
                   index.js (model utama → cadangan, validasi zod, perbaikan sekali)
  dev-server.js    server lokal yang menjalankan api/*.js seperti Vercel (npm run dev, port 3001)
  scripts/check-config.js  periksa .env tanpa memanggil API (npm run check)
  scripts/list-models.js   uji kunci API & daftar model tanpa biaya (npm run models [-- openrouter])
  scripts/try-animator.js  uji Agent 2 dengan storyboard contoh (npm run try:animator -- --model provider:model); hasil di backend/.out/
  agents/animator.js + prompts/animator.js  Agent 2 (sudah jalan; tersambung ke /api/scene)
  .env.example     daftar variabel; .env tidak pernah di-commit
```
Sudah selesai (30 Nov 2026): **alur lengkap jalan dari halaman web** — unggah PDF 3 halaman → Agent 1 (gemini-3.6-flash, ±95 dtk) → 3 scene (Agent 2, ±25–32 dtk/scene) → diputar berurutan dengan transisi, plus kuis opsional dan rangkuman. Skema scene & storyboard + 11 uji lulus.
Belum: uji dengan PDF materi asli yang lebih panjang, TTS, cache hasil (IndexedDB), pesan ramah saat kuota habis, deploy, README lomba, desain visual maskot Profesor Juna.

### Menjalankan secara lokal
`npm install` sekali dari root → terminal 1: `npm run dev:backend` (port 3001) → terminal 2: `npm run dev:frontend` (port 5173) → buka http://localhost:5173.
Backend harus dijalankan dari terminal biasa (butuh akses internet ke penyedia AI). Di Windows, menghentikan `npm` tidak selalu mematikan `node` anaknya; bila port 3001 "already in use", hentikan proses `dev-server.js` yang lama.

### Pelajaran dari uji API sungguhan
- Gemini menolak skema besar ("too many states for serving") bila berisi batasan seperti `maxLength`/`pattern`/`minItems`. `lib/llm/gemini.js` (`lightenSchema`) membuang batasan itu dari skema kiriman; zod tetap memeriksa hasil lengkap + satu kali perbaikan.
- Model gratis bisa tiba-tiba 429 (mis. ERNIE). Karena itu setiap agent diberi cadangan dari penyedia lain: Animator → `gemini:gemini-3.5-flash`.
- SDK Gemini (`@google/genai`) secara bawaan mengulang permintaan gagal hingga 5× — dengan batas waktu 3 menit, satu panggilan Agent 1 pernah memakan 15 menit. `lib/llm/gemini.js` kini memakai `retryOptions: { attempts: 1 }` + batas 200 dtk; kegagalan ditangani perbaikan sekali + model cadangan. Waktu wajar Agent 1 di model gratis: ±60–150 dtk.

### Skema storyboard (`shared/schema/storyboard.js`)
```
{ lesson: {title, subject, level:'SD'|'SMP'|'SMA'|'kuliah'|'umum', summary, objectives[1–5], keyConcepts[1–10]},
  cast: [{id, name, role, fig, tag}] (1–2; penampilan ditetapkan SEKALI agar sama di semua scene),
  scenes: [{title, concept, sourcePages[], background, props[], cast[id], metaphor?,
            board:{type, idea}, beats[3–8], interaction, quiz?:{question, answer, distractors[]},
            transitionToNext?:'cut'|'fade'|'pan'|'zoom'|'walk' (wajib kecuali scene terakhir)}] (3–13),
  finalQuiz: [{question, answer, distractors[]}] (1–5) }
```
Agent 1 hanya menulis garis besar (`beats`, `board.idea`); naskah lengkap dan detail papan ditulis Agent 2. Kuis per scene opsional (dipilih Agent 1), ditambah kuis penutup.

### Skema scene (`shared/schema/scene.js`)
```
{ background: 'konstruksi'|'sejarah'|'alam',
  props:[{asset, x, y, scale?}],
  extras:[{id, name, x, y, scale, expr, tag, fig:{skin, hair:{style:'short'|'long'|'none',color}, hat:'none'|'helm'|'peci', top, bottom, vest?, labcoat?, item:'none'|'clipboard'|'flag'|'beaker'}}],
  board:{type:'LineChart'|'Timeline'|'FlowChain'|'Steps'|'ConceptMap'|'Compare'|'BarChart'|'CodeBlock'|'PhoneMockup', title, note, ...spesifik komponen},
        (FlowChain: meter & slider OPSIONAL; op highlight berlaku untuk semua papan kecuali LineChart; setSlider hanya papan yang punya slider)
  lines:[{who, expr:'neutral'|'happy'|'confused'|'surprised'|'think', other?, text, act?:[{op:'showBoard'|'point'|'rest'|'setSlider'|'highlight'|'hop', ...}]}],
  explore:'teks instruksi eksplorasi',
  quiz?:{q, opts:[], ans, ok, no} }   ← OPSIONAL; ditampilkan di bagian Kuis halaman, bukan di dalam pemutar
```
Angka di papan tulis **dihitung oleh kode** (`shared/compute.js`, mis. `f:{kind:'abrams'}`), bukan ditulis AI. Di v1, cara ini menemukan angka yang tidak cocok di slide sumber (slide 30, baris "am": materi menulis [0.175, 0.319, 0.506], hitung ulang [0.163, 0.297, 0.541]).

## 6. Langkah berikutnya
1. ~~Kerangka backend, folder bersama, skema storyboard, Agent 1 & 2, lapisan lesson, halaman baru~~ (selesai).
2. **Perbanyak pustaka (temuan uji PDF mobile dev 30 Nov):** materi di luar teknik/sejarah/alam mendapat latar & papan yang tidak cocok, dan FlowChain memaksa meter/penggeser tak bermakna.
   - ✅ Latar netral (kelas, ruang-kerja, laboratorium, kota) & 13 properti umum (teknologi, belajar, sains, kesehatan, ekonomi) — dibuat 30 Nov 2026. Aset berikutnya bisa ditambah lewat `docs/prompts/` atau diminta langsung di sesi Claude Code.
   - ✅ Papan umum (30 Nov 2026): Steps (daftar langkah 2–6), ConceptMap (peta konsep), Compare (perbandingan 2 kolom), BarChart (grafik batang dari data materi), CodeBlock (potongan kode), PhoneMockup (layar ponsel + tab); meter/penggeser FlowChain opsional; prompt kedua agent diperbarui.
   - Pilihan lanjutan bila perlu: AI menggambar properti SVG (disaring), AI membuat gambar latar (eksperimen).
3. Pesan ramah saat kuota model habis; cache hasil per hash PDF di IndexedDB.
4. Transisi keluar scene (sekarang hanya animasi masuk) dan kamera pan/zoom yang lebih halus.
5. Cache hasil; deploy ke Vercel (frontend dan backend sebagai dua project dari repo ini; cek dukungan workspaces).
6. Desain dan ganti maskot menjadi Profesor Juna.
7. Integrasi TTS.
8. Tulis README sesuai syarat lomba, cantumkan sumber/lisensi aset (aset digambar sendiri dengan SVG).

## 7. Hal yang belum diputuskan
- **Penyedia model untuk produk**: isi saldo Claude, aktifkan billing Gemini, atau model OpenRouter (gratis/berbayar). Bila memakai model dari penyedia lain (mis. Baidu lewat OpenRouter), README harus menyebut ke mana isi PDF dikirim.
- Model Gemini gratis yang bisa dipakai (cek 30 Nov 2026): `gemini-3.1-flash-lite`, `gemini-3.5-flash`, `gemini-3.5-flash-lite`, `gemini-3.6-flash` — keempatnya lolos uji PDF + JSON. Model lain: 404 (2.5), tanpa kuota gratis (4-argon/carbon/neon), atau sering 503 (3.7/3.8, gemma, 4-hydrogen). Ketersediaan bisa berubah; cek ulang dengan `npm run models`.
- Desain visual Profesor Juna.
- Plan ElevenLabs (free vs Starter) dan apakah suara bahasa Indonesia memadai.
- Jadwal pengumpulan sebenarnya (25 Nov vs Desember).
- **Batas ukuran PDF**: body fungsi Vercel ±4,5 MB, jadi saat ini PDF dibatasi 4 MB. Bila materi sering lebih besar, perlu cara unggah lain (mis. unggah langsung ke penyimpanan, lalu backend membacanya).
