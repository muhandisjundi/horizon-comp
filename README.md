# Study With Juna

Study With Juna mengubah materi pelajaran dalam bentuk PDF menjadi video belajar animasi 2D yang interaktif dan bisa ditonton langsung di browser.

Karya ini dibuat untuk lomba Web Development Horizon 2026 dengan fokus SDG 4 (Pendidikan Berkualitas), pada sub-tema platform pembelajaran digital interaktif lewat visualisasi dan simulasi.

Website: _(isi tautan hosting di sini)_

## Latar belakang

Sebagian besar materi belajar dibagikan sebagai PDF atau slide yang padat teks. Banyak siswa dan mahasiswa kesulitan memahaminya hanya dengan membaca, apalagi untuk konsep yang abstrak seperti proses, alur, atau hubungan antar angka. Di sisi lain, guru dan dosen jarang punya waktu atau keahlian untuk membuat animasi, simulasi, dan kuis untuk setiap materi yang mereka ajarkan.

## Tujuan

- Membantu pelajar memahami materi lewat cerita, visual, dan simulasi, tidak sekadar membaca teks.
- Membantu pengajar menghasilkan media belajar interaktif dalam hitungan menit dari materi yang sudah mereka punya.
- Menjaga proses belajar tetap aktif, karena penonton ikut menggeser, mengeklik, dan menjawab kuis.

## Fitur

- Unggah PDF lalu jadi video belajar. Dua agen AI bekerja berurutan. Agen pertama (Sutradara) membaca seluruh PDF dan menyusun storyboard: ringkasan, tujuan belajar, tokoh, 3 sampai 13 scene, pilihan latar, properti, dan papan tulis, transisi, serta kuis. Agen kedua (Animator) menulis naskah tiap scene, mulai dari dialog, ekspresi, aksi, sampai isi papan tulis. Scene pertama dibuat lebih dulu supaya bisa langsung ditonton.
- Animasi 2D yang diputar di browser, bukan file video. Profesor Juna dan tokoh pendamping berdialog di panggung yang menyesuaikan materi, misalnya ruang kelas, ruang kerja, laboratorium, kota, lokasi konstruksi, suasana sejarah, atau alam.
- Sembilan jenis papan tulis interaktif: grafik garis dengan penggeser, linimasa, siklus proses, daftar langkah, peta konsep, tabel perbandingan, grafik batang, potongan kode program, dan tampilan layar ponsel. Angka pada grafik dihitung oleh kode, bukan ditulis AI, supaya hasilnya tidak keliru.
- Suara dialog dari ElevenLabs, dengan teks dan suara yang selalu berjalan bersamaan. Suara bawaan browser hanya dipakai sebagai cadangan otomatis bila ElevenLabs sedang tidak tersedia.
- Kuis yang boleh dikerjakan atau dilewati, baik per scene maupun kuis penutup, lengkap dengan umpan balik. Ada juga rangkuman materi berisi ringkasan, tujuan belajar, konsep kunci, dan inti tiap scene beserta nomor halaman sumbernya.
- Materi demo yang bisa langsung dicoba tanpa mengunggah apa pun dan tanpa memanggil AI.
- Tampilan responsif untuk laptop dan ponsel, dengan kontrol putar dan jeda, kecepatan 0,75 sampai 2 kali, serta lompat ke scene mana pun.

## Cara penggunaan

1. Buka website, lalu klik "+ Unggah PDF" atau seret berkas PDF ke halaman (maksimal 4 MB). Kalau ingin langsung mencoba, pilih "atau coba materi demo".
2. Tunggu sebentar selagi Profesor Juna membaca materi, biasanya 1 sampai 3 menit. Scene muncul satu per satu, dan scene pertama sudah bisa diputar lebih dulu.
3. Tonton dialognya, lalu coba papan tulisnya dengan mengeklik item atau menggeser penggeser. Setelah itu tekan "Scene berikutnya".
4. Gulir ke bawah untuk mengerjakan kuis dan membaca rangkuman materi.

Tombol speaker di pemutar dipakai untuk menyalakan atau mematikan suara.

### Catatan untuk juri

- Untuk melihat hasil akhir dengan cepat, silakan mulai dari "atau coba materi demo". Materi demo sudah diproses sebelumnya, jadi langsung bisa diputar lengkap dengan suara, kuis, dan rangkuman tanpa menunggu AI.
- Untuk mencoba unggah PDF sendiri, gunakan PDF berbasis teks yang pendek, sekitar 3 sampai 10 halaman dan maksimal 4 MB. PDF hasil pindaian (gambar tanpa teks) kurang cocok.
- Proses unggahan memakai layanan AI tier gratis (Google Gemini dan OpenRouter) serta ElevenLabs untuk suara. Layanan ini punya kuota dan kadang sedang sibuk, sehingga sesekali pembuatan materi bisa lebih lama atau gagal. Bila itu terjadi, tunggu beberapa menit lalu coba lagi, atau gunakan tombol "Coba lagi" pada scene yang gagal.
- Bila kuota suara ElevenLabs habis, pemutar otomatis beralih ke suara bawaan browser. Materi tetap bisa diputar, hanya suaranya terdengar lebih kaku.
- Untuk mencegah penyalahgunaan, server membatasi jumlah permintaan dari satu alamat IP per jam. Bila muncul pesan "Terlalu banyak permintaan", tunggu sebentar lalu coba lagi.

## Tech stack

| Bagian | Teknologi |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, animasi SVG dan Web Animations API |
| Backend | Node.js 22 (fungsi serverless) dengan endpoint `/api/storyboard`, `/api/scene`, dan `/api/tts` |
| Validasi data | zod, setiap keluaran AI diperiksa sebelum diputar dan diperbaiki sekali bila ada yang salah |
| AI | Google Gemini untuk Sutradara (membaca PDF), OpenRouter atau Claude untuk Animator, masing-masing dengan model cadangan |
| Suara | ElevenLabs text-to-speech, dengan Web Speech API sebagai cadangan |
| Struktur | npm workspaces: `frontend/`, `backend/`, dan `shared/` (skema dan katalog aset yang dipakai bersama) |

## Menjalankan secara lokal

Dibutuhkan Node.js 22 atau yang lebih baru.

```bash
npm install                            # sekali saja, dari folder root
cp backend/.env.example backend/.env   # lalu isi kunci API sesuai petunjuk di dalamnya
npm run dev:backend                    # terminal 1, http://localhost:3001/api/health
npm run dev:frontend                   # terminal 2, http://localhost:5173
```

Perintah lain yang tersedia: `npm test` untuk menguji skema, aset, dan materi demo; `npm run build` untuk membangun frontend; dan `npm run demo-audio -w backend` untuk membuat audio materi demo (cukup sekali).

## Privasi dan keamanan

- Tidak ada login dan tidak ada database. PDF hanya diproses di memori server dan tidak disimpan.
- Isi PDF dikirim ke penyedia AI pihak ketiga untuk diproses, yaitu Google (Gemini) dan OpenRouter atau penyedia model yang dipakai (misalnya Baidu ERNIE atau Anthropic Claude). Teks dialog juga dikirim ke ElevenLabs untuk dijadikan suara. Karena itu, sebaiknya jangan mengunggah dokumen yang berisi data pribadi atau rahasia.
- Kunci API hanya disimpan di server sebagai environment variable. Server membatasi jumlah permintaan per pengguna, hanya menerima permintaan dari domain website ini, dan memeriksa bahwa berkas yang diunggah memang PDF.
- Semua keluaran AI diperiksa terhadap skema. AI hanya memilih dan menyusun aset yang sudah tersedia, tidak menulis kode yang dijalankan.

## Aset dan lisensi

- Semua ilustrasi (tokoh, latar, properti, dan papan tulis) digambar sendiri sebagai SVG di dalam kode proyek ini.
- Suara materi demo dibuat dengan ElevenLabs (Voice generated by ElevenLabs).
- Font Plus Jakarta Sans dan JetBrains Mono dari Google Fonts, dengan lisensi SIL Open Font License.

## Struktur repo

```
frontend/   aplikasi web (React): pemutar, pustaka aset SVG, halaman unggah, kuis, dan rangkuman
backend/    fungsi serverless: agen Sutradara dan Animator, suara, pembatasan permintaan
shared/     skema zod, katalog aset, dan fungsi hitung papan tulis (dipakai frontend dan backend)
docs/       panduan menambah aset baru
```
