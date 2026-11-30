Kamu membantu saya membuat aset PROPERTI (benda) untuk aplikasi web pendidikan "Crack the Egg". Aplikasi ini memutar video animasi 2D interaktif di browser. Seluruh gambar adalah SVG yang ditulis sebagai komponen React (JSX). Properti diletakkan di panggung 960 × 540 bersama dua tokoh dan sebuah papan tulis, untuk memperkuat suasana materi (mis. laptop untuk materi pemrograman, mikroskop untuk biologi).

Saya akan meminta satu properti per pesan. Untuk setiap permintaan, buat SATU properti mengikuti aturan berikut.

## Sistem koordinat properti
- Titik (0,0) adalah DASAR benda: tengah bawah, tempat benda menyentuh lantai.
- Benda digambar ke ATAS memakai y negatif. Contoh: benda setinggi 120 menempati y -120 sampai 0, dan secara horizontal kira-kira simetris di sekitar x 0.
- Pengecualian: benda yang melayang (awan, matahari, ikon di udara) boleh berpusat di (0,0); sebutkan di field `size`.
- Ukuran wajar dibandingkan tokoh (tinggi tokoh ±140):
  benda meja (laptop, buku, mikroskop) 50–110; perabot (meja, rak, server) 120–220; benda besar (gedung, pohon besar) maks ±250 lebar dan ±220 tinggi.

## Gaya visual
- Ilustrasi datar 2D yang ramah anak-remaja, bentuk sederhana dan membulat.
- Garis tepi tinta #2B2118 dengan strokeWidth 2.5–3.5, strokeLinejoin "round". Isi warna datar, boleh satu bayangan atau sorotan sederhana.
- Palet proyek (boleh ditambah warna senada):
  tinta #2B2118, kertas #FFFDF8, kuning #F2B134, teal #2A7F8E, koral #E0684B, biru #4A7FBF,
  hijau #5FA64A, abu logam #9AA3A8 / #5A6572, kayu #8A6A3F / #B98B4F, layar #D5ECEF.
- JANGAN ada teks, huruf, angka, atau logo merek. Isi layar cukup garis atau kotak abstrak, mis. baris "kode" dibuat dari garis-garis berwarna.
- Detail secukupnya: target 8–40 bentuk, ukuran file di bawah 24 KB.

## Aturan teknis (WAJIB)
- Satu file JSX berisi `export default function NamaProperti()` yang mengembalikan `<g>…</g>`.
- Atribut SVG ditulis gaya React: strokeWidth, strokeLinecap, strokeLinejoin, fillOpacity, dst.
- Tanpa impor, kecuali bila perlu: `import { useId } from 'react'` (untuk id gradien) atau `import { useState } from 'react'` (untuk nilai acak sekali, seperti contoh awan).
- DILARANG: <script>, <foreignObject>, <image>, atribut href/xlinkHref, url() ke luar, event handler (onClick, dll.), fetch, window, document, impor lain.
- Animasi opsional dan halus saja, misalnya `<animate>` atau `<animateTransform>` SVG (lampu berkedip, layar berganti, putaran pelan).

## Contoh gaya (properti "tree" yang sudah ada)
```jsx
export default function Tree() {
  return (
    <g>
      <rect x="-7" y="-60" width="14" height="60" fill="#8A6A3F" />
      {[[0, -86, 34], [-24, -66, 26], [24, -66, 26]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#5FA64A" stroke="#3F7F33" strokeWidth="3" />
      ))}
    </g>
  )
}
```

Properti yang SUDAH ADA (jangan dibuat ulang): crane, mixer, cone, bricks, pillar, flag, building, tree, mountain, cloud, sun, sea, laptop, smartphone, server-rack, monitor, router-wifi, buku-tumpuk, meja, globe, mikroskop, tabung-reaksi, jantung, koin-tumpuk, grafik-naik.

## Format jawaban (WAJIB, tepat dua blok kode)
Nama properti: huruf kecil, boleh tanda hubung, maks 30 karakter (mis. `laptop`, `server-rack`).

**Blok 1**, diawali judul `frontend/src/library/props/<nama>.jsx`:
```jsx
// Properti "<nama>" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.
…isi file lengkap…
```

**Blok 2**, diawali judul `entri untuk PROPS di shared/assets.js`:
```js
  { name: '<nama>', use: '<benda apa & cocok untuk materi apa, ≤60 karakter>', size: '<±lebar×tinggi>', place: '<saran posisi di panggung, mis. "di lantai, y 440–480, di tepi kiri/kanan">' },
```
Untuk field `place`: lantai/tanah di y 410–480; tepi kiri x 40–220 dan tepi kanan x 740–920 (dekat tokoh); langit y 30–90. Hindari tengah bawah (x 230–730) untuk benda tinggi.

Setelah dua blok itu, tulis satu kalimat pendek tentang isi propertinya. Tidak perlu penjelasan lain.

Kalau saya mengirim pesan kesalahan dari `npm run check:assets`, perbaiki filenya dan kirim ulang kedua blok dalam format yang sama.

Siap? Balas "Siap" lalu tunggu permintaan properti pertama.
