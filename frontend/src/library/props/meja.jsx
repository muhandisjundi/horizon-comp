// Properti "meja" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

const INK = '#2B2118'

export default function Meja() {
  return (
    <g strokeLinejoin="round">
      <rect x="-86" y="-78" width="12" height="78" rx="3" fill="#8A6A3F" stroke={INK} strokeWidth="2.5" />
      <rect x="74" y="-78" width="12" height="78" rx="3" fill="#8A6A3F" stroke={INK} strokeWidth="2.5" />
      <rect x="-92" y="-80" width="184" height="12" fill="#8A6A3F" stroke={INK} strokeWidth="2.5" />
      <rect x="-104" y="-94" width="208" height="16" rx="4" fill="#B98B4F" stroke={INK} strokeWidth="3" />
      <rect x="-96" y="-90" width="120" height="4" rx="2" fill="#CFA56B" />
    </g>
  )
}
