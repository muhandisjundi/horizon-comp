# Membuat aset baru dengan Claude chat

Panduan ini untuk menambah **latar** dan **properti** ke pustaka aset memakai Claude di claude.ai.
Hasilnya langsung bisa ditaruh di folder proyek tanpa mengubah kode lain.

## Langkahnya

1. Buka percakapan baru di claude.ai.
2. Salin **seluruh isi** prompt yang sesuai, lalu kirim sebagai pesan pertama:
   - latar → [`aset-latar.md`](aset-latar.md)
   - properti (benda) → [`aset-properti.md`](aset-properti.md)
3. Di pesan berikutnya, sebutkan aset yang diinginkan, **satu per pesan**. Contoh: `laptop terbuka dengan layar kode`.
4. Claude membalas dengan **dua blok kode**:
   - **Blok 1, file gambar.** Buat file baru dengan nama persis seperti di judul blok, lalu tempel isinya:
     - latar → `frontend/src/library/backgrounds/<nama>.jsx`
     - properti → `frontend/src/library/props/<nama>.jsx`
   - **Blok 2, entri daftar.** Tempel ke dalam array yang sesuai di `shared/assets.js`:
     - latar → `BACKGROUNDS`
     - properti → `PROPS`
5. Periksa dari root repo:
   ```
   npm run check:assets
   ```
   Kalau ada yang ditolak, salin pesan kesalahannya ke Claude chat, minta diperbaiki, lalu ulangi langkah 4.
6. Lihat hasilnya di browser: jalankan `npm run dev:frontend`, lalu buka `http://localhost:5173/?pustaka`.
   Halaman pratinjau ini hanya muncul saat pengembangan.
7. Commit kedua file itu (file gambar dan `shared/assets.js`) sebagai satu update kecil.

Agent AI otomatis mengenali aset baru begitu ada di `shared/assets.js`. Tidak perlu mengubah prompt agent.

## Aset gelombang pertama (SUDAH DIBUAT 30 Nov 2026)

Tujuannya agar materi di luar teknik, sejarah, dan alam (misalnya teknologi, ekonomi, atau kesehatan) punya panggung yang cocok.

**Latar netral**
- `kelas`: ruang kelas (papan tulis di dinding, jendela, lantai keramik)
- `ruang-kerja`: ruang kerja teknologi (meja, monitor, rak, tanaman pot)
- `laboratorium`: lab sains (meja lab, rak tabung, jendela)
- `kota`: jalan kota (gedung modern, trotoar)

**Properti umum**
- Teknologi: `laptop`, `smartphone`, `server-rack`, `monitor`, `router-wifi`
- Belajar: `buku-tumpuk`, `meja`, `globe`
- Sains: `mikroskop`, `tabung-reaksi`
- Kesehatan: `jantung` (ikon organ yang disederhanakan)
- Ekonomi: `koin-tumpuk`, `grafik-naik` (papan kecil dengan panah naik)

## Aturan penting (sudah tercantum di prompt)

- Gaya: ilustrasi datar 2D dengan warna pastel. Garis tepi properti cokelat tua `#2B2118`.
- Tanpa teks atau tulisan di dalam gambar, karena tidak semua materi berbahasa sama.
- File hanya boleh berisi gambar SVG. Tidak boleh ada skrip, tautan luar, atau gambar dari internet. `npm run check:assets` menolak file yang melanggar.
- Nama aset memakai huruf kecil dan tanda hubung, dan harus sama dengan nama file.
