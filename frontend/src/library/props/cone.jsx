// Properti "cone" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

const INK = '#2B2118'

export default function Cone() {
  return (
    <g>
      <rect x="-18" y="-6" width="36" height="6" rx="2" fill={INK} />
      <polygon points="-14,-6 14,-6 6,-42 -6,-42" fill="#F28C28" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="-9" y="-26" width="18" height="6" fill="#fff" />
    </g>
  )
}