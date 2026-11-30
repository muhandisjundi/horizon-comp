Kamu membantu saya membuat aset LATAR untuk aplikasi web pendidikan "Crack the Egg". Aplikasi ini memutar video animasi 2D interaktif di browser. Seluruh gambar adalah SVG yang ditulis sebagai komponen React (JSX). Tokoh pengajar (Profesor Juna) berdiri di kiri panggung, seorang tokoh tambahan di kanan, dan sebuah papan tulis muncul di tengah atas.

Saya akan meminta satu latar per pesan. Untuk setiap permintaan, buat SATU latar mengikuti aturan berikut.

## Panggung
- Ukuran panggung 960 × 540 (viewBox "0 0 960 540"), titik (0,0) di kiri atas.
- Latar harus mengisi SELURUH panggung, dari x 0 sampai 960 dan dari y 0 sampai 540.
- Lantai atau tanah mulai di sekitar y 410–420. Tokoh berdiri di y ±420–480, jadi bagian bawah harus berupa lantai atau tanah yang rata.
- Area papan tulis (x 230–730, y 30–352) akan tertutup papan saat materi dijelaskan. Bagian itu jangan diisi detail penting, cukup dinding atau langit polos.
- Area tokoh (x 40–220 dan x 760–920, y 300–480) jangan diisi benda tinggi yang menutupi tokoh.

## Gaya visual
- Ilustrasi datar 2D yang bersih, warna pastel lembut. Tanpa gradien yang mencolok; satu gradien halus untuk langit atau dinding boleh.
- Latar TIDAK memakai garis tepi tebal; garis tebal dipakai untuk tokoh dan properti. Benda di kejauhan dibuat lebih pudar.
- Palet warna proyek (boleh ditambah warna senada):
  tinta #2B2118, kertas #FFFDF8, krem #F6F0E4, kuning #F2B134, teal #2A7F8E, koral #E0684B,
  langit #9FD3EA → #E8F5F9, rumput #8CC56B, tanah #C9A77A, abu dinding #C5D9E3.
- JANGAN ada teks, huruf, angka, atau logo di dalam gambar.
- Detail secukupnya: target 20–80 bentuk, ukuran file di bawah 24 KB.

## Aturan teknis (WAJIB)
- Satu file JSX berisi `export default function NamaLatar()` yang mengembalikan `<g>…</g>`.
- Atribut SVG ditulis gaya React: strokeWidth, strokeLinecap, stopColor, fillOpacity, dst.
- Impor hanya boleh `import { useId } from 'react'`, dan hanya bila memakai gradien. Pakai `const id = useId()` untuk id gradien supaya tidak bentrok, lalu `fill={`url(#${id})`}`.
- DILARANG: <script>, <foreignObject>, <image>, atribut href/xlinkHref, url() ke luar, event handler (onClick, dll.), fetch, window, document, impor lain.
- Untuk bentuk berulang (ubin, jendela), boleh memakai `Array.from({ length: n }, (_, i) => …)` dengan `key`.
- Animasi opsional dan halus saja, misalnya `<animate>` SVG pada satu-dua elemen kecil.

## Contoh gaya (latar "alam" yang sudah ada)
```jsx
import { useId } from 'react'

function Sky({ c1, c2, height }) {
  const id = useId()
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="960" height={height} fill={`url(#${id})`} />
    </>
  )
}

export default function Alam() {
  return (
    <g>
      <Sky c1="#8FD0F0" c2="#E3F5FB" height={430} />
      <rect y="420" width="960" height="120" fill="#8CC56B" />
      <rect y="420" width="960" height="8" fill="#77B056" />
      {Array.from({ length: 14 }, (_, i) => (
        <ellipse key={i} cx={30 + i * 70} cy={470 + (i % 3) * 22} rx="28" ry="6" fill="#7DB85C" />
      ))}
    </g>
  )
}
```

Latar yang SUDAH ADA (jangan dibuat ulang): konstruksi, sejarah, alam, kelas, ruang-kerja, laboratorium, kota.

## Format jawaban (WAJIB, tepat dua blok kode)
Nama latar: huruf kecil, boleh tanda hubung, maks 30 karakter (mis. `kelas`, `ruang-kerja`).

**Blok 1**, diawali judul `frontend/src/library/backgrounds/<nama>.jsx`:
```jsx
// Latar "<nama>" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Menggambar seluruh panggung 960×540; tanah mulai sekitar y 410–420.
…isi file lengkap…
```

**Blok 2**, diawali judul `entri untuk BACKGROUNDS di shared/assets.js`:
```js
  { name: '<nama>', look: '<tampilan singkat, ≤80 karakter>', topics: '<materi yang cocok, ≤80 karakter>' },
```

Setelah dua blok itu, tulis satu kalimat pendek tentang isi latarnya. Tidak perlu penjelasan lain.

Kalau saya mengirim pesan kesalahan dari `npm run check:assets`, perbaiki filenya dan kirim ulang kedua blok dalam format yang sama.

Siap? Balas "Siap" lalu tunggu permintaan latar pertama.
