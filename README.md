# Crack the Egg — Belajar bersama Profesor Juna

**Ubah materi PDF menjadi video belajar animasi 2D yang interaktif, langsung di browser.**

Karya untuk lomba Web Development Horizon 2026, tema *"Crack the Egg"*, **SDG 4 — Pendidikan Berkualitas**,
sub-tema **platform pembelajaran digital interaktif lewat visualisasi dan simulasi**.

🔗 **Website:** _(isi tautan hosting di sini)_

---

## Latar belakang

Sebagian besar materi belajar dibagikan sebagai PDF atau slide yang padat teks. Siswa dan mahasiswa sering
kesulitan memahaminya sendiri, sementara guru dan dosen jarang punya waktu atau keahlian untuk membuat media
visual interaktif (animasi, simulasi, kuis) untuk setiap materi.

## Tujuan

- Membantu pelajar memahami materi lewat **cerita, visual, dan simulasi**, bukan sekadar membaca teks.
- Membantu pengajar menghasilkan **media belajar interaktif dalam hitungan menit** dari materi yang sudah ada.
- Menjaga pembelajaran tetap **aktif**: penonton menggeser, mengeklik, dan menjawab kuis, bukan hanya menonton.

## Fitur

- **Unggah PDF → video belajar.** Dua agen AI bekerja berurutan:
  1. **Sutradara** membaca seluruh PDF dan menyusun *storyboard*: ringkasan, tujuan belajar, tokoh,
     3–13 scene, pilihan latar/properti/papan tulis, transisi, dan kuis.
  2. **Animator** menulis naskah tiap scene (dialog, ekspresi, aksi, isi papan tulis) — scene pertama
     dibuat duluan sehingga bisa langsung ditonton.
- **Animasi 2D di browser (bukan file video).** Profesor Juna dan tokoh pendamping berdialog di panggung
  yang menyesuaikan materi (ruang kelas, ruang kerja, laboratorium, kota, konstruksi, sejarah, alam).
- **Papan tulis interaktif — 9 jenis:** grafik garis dengan penggeser, linimasa, siklus proses, daftar langkah,
  peta konsep, tabel perbandingan, grafik batang, potongan kode program, dan mockup layar ponsel.
  Angka pada grafik **dihitung oleh kode**, bukan ditulis AI, agar tidak salah.
- **Suara dialog.** Suara natural dari ElevenLabs; otomatis beralih ke suara bawaan browser bila tidak tersedia.
  Teks dan suara selalu sinkron.
- **Kuis opsional** (per scene dan kuis penutup) dengan umpan balik, serta **rangkuman** materi: ringkasan,
  tujuan belajar, konsep kunci, dan inti tiap scene beserta nomor halaman sumber.
- **Materi demo** yang bisa langsung dicoba tanpa mengunggah apa pun (tanpa memanggil AI).
- **Responsif** untuk laptop dan ponsel; kontrol putar/jeda, kecepatan 0,75–2×, dan lompat ke scene mana pun.

## Cara penggunaan

1. Buka website, lalu klik **+ Unggah PDF** (atau seret berkas PDF, maks. 4 MB) — atau pilih
   **"atau coba materi demo"** untuk langsung mencoba.
2. Tunggu Profesor Juna membaca materi (±1–3 menit). Scene muncul satu per satu; scene 1 bisa langsung diputar.
3. Tonton dialognya, lalu **eksplorasi papan tulis**: klik item atau geser penggeser. Tekan *Scene berikutnya*.
4. Gulir ke bawah untuk **Kuis (opsional)** dan **Rangkuman materi**.

Tips: suara terdengar paling baik di Microsoft Edge atau Chrome versi terbaru. Tombol 🔊 di pemutar menyalakan/mematikan suara.

## Tech stack

| Bagian | Teknologi |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, animasi SVG + Web Animations API |
| Backend | Node.js 22 (fungsi serverless), endpoint `/api/storyboard`, `/api/scene`, `/api/tts` |
| Validasi data | zod — setiap keluaran AI diperiksa skema sebelum diputar, diperbaiki sekali bila salah |
| AI | Google Gemini (Sutradara, membaca PDF), OpenRouter / Claude (Animator), dengan model cadangan |
| Suara | ElevenLabs (text-to-speech) + Web Speech API sebagai cadangan |
| Struktur | npm workspaces: `frontend/`, `backend/`, `shared/` (skema & katalog aset dipakai bersama) |

## Menjalankan secara lokal

Butuh Node.js 22 atau lebih baru.

```bash
npm install                      # sekali, dari folder root
cp backend/.env.example backend/.env   # lalu isi kunci API (lihat komentar di dalamnya)
npm run dev:backend              # terminal 1 → http://localhost:3001/api/health
npm run dev:frontend             # terminal 2 → http://localhost:5173
```

Perintah lain: `npm test` (uji skema, aset, dan materi demo), `npm run build` (build frontend),
`npm run demo-audio -w backend` (membuat audio materi demo sekali).

## Privasi & keamanan

- **Tanpa login dan tanpa database.** PDF hanya diproses di memori server dan **tidak disimpan**.
- **Isi PDF dikirim ke penyedia AI pihak ketiga** untuk diproses: Google (Gemini) dan OpenRouter/penyedia
  model yang dipilih (mis. Baidu ERNIE atau Anthropic Claude); teks dialog dikirim ke ElevenLabs untuk suara.
  Jangan mengunggah dokumen yang berisi data pribadi atau rahasia.
- Kunci API hanya ada di server (environment variable), ada pembatasan jumlah permintaan per pengguna,
  CORS terbatas, dan berkas yang diunggah diperiksa benar-benar PDF.
- Semua keluaran AI divalidasi skema; AI hanya **memilih dan menyusun** aset yang sudah ada, tidak menulis kode.

## Aset & lisensi

- Seluruh ilustrasi (tokoh, latar, properti, papan tulis) **digambar sendiri sebagai SVG** di dalam kode proyek ini.
- Suara materi demo dibuat dengan **ElevenLabs** (text-to-speech) — atribusi: *Voice generated by ElevenLabs*.
- Font: Plus Jakarta Sans & JetBrains Mono (Google Fonts, SIL Open Font License).

## Struktur repo

```
frontend/   aplikasi web (React): pemutar, pustaka aset SVG, halaman unggah, kuis & rangkuman
backend/    fungsi serverless: agen Sutradara & Animator, suara, rate limit
shared/     skema zod, katalog aset, fungsi hitung papan tulis (dipakai frontend & backend)
docs/       panduan menambah aset baru
```
