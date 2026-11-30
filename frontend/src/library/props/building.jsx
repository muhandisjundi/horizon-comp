// Properti "building" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

export default function Building() {
  return (
    <g>
      <polygon points="-124,-112 0,-166 124,-112" fill="#D9BF8E" stroke="#B79B68" strokeWidth="3" />
      <rect x="-110" y="-112" width="220" height="112" fill="#E8D2A6" stroke="#B79B68" strokeWidth="3" />
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={i} x={-96 + i * 40} y="-102" width="14" height="96" fill="#F4E6C4" stroke="#B79B68" strokeWidth="2" />
      ))}
      <rect x="-14" y="-52" width="28" height="52" rx="4" fill="#8A6A3F" />
      <circle cx="0" cy="-128" r="8" fill="#F4E6C4" stroke="#B79B68" strokeWidth="2" />
    </g>
  )
}