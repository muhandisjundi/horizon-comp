// Properti "pillar" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

export default function Pillar() {
  return (
    <g>
      <rect x="-24" y="-150" width="48" height="150" fill="#9AA3A8" />
      <rect x="-34" y="-162" width="68" height="14" fill="#7E888E" />
      <rect x="-100" y="-186" width="200" height="24" fill="#8A949A" />
      <line x1="-100" y1="-186" x2="100" y2="-186" stroke="#6C767C" strokeWidth="3" />
    </g>
  )
}