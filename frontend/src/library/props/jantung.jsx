// Properti "jantung" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.
// Model jantung sederhana di atas dudukan, berdenyut pelan (kesehatan, tubuh manusia).

const INK = '#2B2118'
// Bentuk jantung berpusat di (0,0) agar denyut (skala) tetap di tempat.
const HEART = 'M0,30 C-38,10 -42,-26 -20,-34 C-8,-38 0,-28 0,-20 C0,-28 8,-38 20,-34 C42,-26 38,10 0,30 Z'

export default function Jantung() {
  return (
    <g strokeLinejoin="round">
      <rect x="-28" y="-14" width="56" height="14" rx="5" fill="#9AA3A8" stroke={INK} strokeWidth="2.5" />
      <rect x="-3" y="-30" width="6" height="18" fill="#7E888E" />
      <g transform="translate(0,-66)">
        <g>
          <rect x="-14" y="-46" width="10" height="18" rx="4" fill="#4A7FBF" stroke={INK} strokeWidth="2.5" />
          <path d="M2,-30 L2,-44 Q2,-52 12,-52 L20,-52" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
          <path d="M2,-30 L2,-44 Q2,-52 12,-52 L20,-52" fill="none" stroke="#C9503A" strokeWidth="6" strokeLinecap="round" />
          <path d={HEART} fill="#E0684B" stroke={INK} strokeWidth="3" />
          <path d="M-22,-18 Q-26,-6 -18,6" fill="none" stroke="#F7B3A0" strokeWidth="4" strokeLinecap="round" />
          <path d="M6,-10 Q12,4 4,18" fill="none" stroke="#C9503A" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
          <animateTransform attributeName="transform" type="scale" values="1;1.07;1;1.04;1" keyTimes="0;.15;.3;.45;1" dur="1.2s" repeatCount="indefinite" />
        </g>
      </g>
    </g>
  )
}
