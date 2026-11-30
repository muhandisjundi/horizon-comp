// Properti "mountain" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

export default function Mountain() {
  return (
    <g>
      <polygon points="-190,0 0,-220 190,0" fill="#7E95A8" />
      <polygon points="-190,0 0,-220 40,0" fill="#6C8296" />
      <polygon points="-42,-168 0,-220 42,-168 20,-176 0,-160 -20,-176" fill="#fff" />
    </g>
  )
}