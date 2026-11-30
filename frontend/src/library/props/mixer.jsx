// Properti "mixer" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

const INK = '#2B2118'

export default function Mixer() {
  return (
    <g>
      {[-26, 26].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-12" r="12" fill={INK} />
          <circle cx={x} cy="-12" r="5" fill="#9AA3A8" />
        </g>
      ))}
      <rect x="-44" y="-30" width="88" height="10" rx="3" fill="#5A6572" />
      <path d="M-36,-30 L36,-30 L26,-80 Q0,-104 -26,-80Z" fill="#E0684B" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-30,-46 L30,-46 M-26,-62 L26,-62" stroke="#C9503A" strokeWidth="4" />
      <rect x="34" y="-52" width="20" height="6" rx="3" fill="#9AA3A8" />
    </g>
  )
}