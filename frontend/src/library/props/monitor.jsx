// Properti "monitor" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.
// Monitor di atas meja dengan grafik sederhana di layar (data, statistik, desain).

const INK = '#2B2118'

export default function Monitor() {
  return (
    <g strokeLinejoin="round">
      <rect x="-32" y="-10" width="64" height="10" rx="5" fill="#9AA3A8" stroke={INK} strokeWidth="2.5" />
      <rect x="-6" y="-34" width="12" height="26" fill="#7E888E" stroke={INK} strokeWidth="2.5" />
      <rect x="-58" y="-108" width="116" height="76" rx="6" fill="#5A6572" stroke={INK} strokeWidth="3" />
      <rect x="-51" y="-101" width="102" height="62" rx="2" fill="#D5ECEF" />
      {[[-42, 18], [-28, 30], [-14, 22], [0, 40]].map(([x, h]) => (
        <rect key={x} x={x} y={-45 - h} width="10" height={h} rx="1.5" fill="#2A7F8E" opacity=".75" />
      ))}
      <polyline points="14,-52 24,-60 34,-56 44,-76" fill="none" stroke="#E0684B" strokeWidth="3" strokeLinecap="round" />
      <circle cx="44" cy="-76" r="3" fill="#E0684B" />
    </g>
  )
}
