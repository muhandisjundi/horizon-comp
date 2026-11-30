// Properti "mikroskop" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

const INK = '#2B2118'

export default function Mikroskop() {
  return (
    <g strokeLinejoin="round">
      <rect x="-38" y="-12" width="76" height="12" rx="5" fill="#5A6572" stroke={INK} strokeWidth="2.5" />
      <rect x="8" y="-92" width="16" height="82" rx="7" fill="#9AA3A8" stroke={INK} strokeWidth="3" />
      <rect x="-34" y="-50" width="52" height="8" rx="3" fill="#5A6572" stroke={INK} strokeWidth="2.5" />
      <rect x="-22" y="-56" width="22" height="6" rx="1.5" fill="#D5ECEF" stroke={INK} strokeWidth="1.5" />
      <circle cx="24" cy="-60" r="7" fill="#F2B134" stroke={INK} strokeWidth="2.5" />
      <g transform="translate(-6,-84) rotate(-22)">
        <rect x="-10" y="-34" width="20" height="48" rx="5" fill="#FFFDF8" stroke={INK} strokeWidth="3" />
        <rect x="-8" y="-46" width="16" height="13" rx="3" fill="#5A6572" stroke={INK} strokeWidth="2.5" />
        <rect x="-6" y="13" width="12" height="14" rx="2" fill="#5A6572" stroke={INK} strokeWidth="2.5" />
        <rect x="-10" y="-14" width="20" height="5" fill="#2A7F8E" />
      </g>
    </g>
  )
}
