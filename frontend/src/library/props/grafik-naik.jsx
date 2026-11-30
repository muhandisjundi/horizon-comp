// Properti "grafik-naik" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.
// Papan kecil di atas kaki penyangga berisi grafik batang dan panah naik
// (ekonomi, bisnis, pertumbuhan, statistik).

const INK = '#2B2118'
const BARS = [16, 26, 38, 54]

export default function GrafikNaik() {
  return (
    <g strokeLinejoin="round">
      <line x1="-36" y1="0" x2="-20" y2="-60" stroke="#8A6A3F" strokeWidth="6" strokeLinecap="round" />
      <line x1="36" y1="0" x2="20" y2="-60" stroke="#8A6A3F" strokeWidth="6" strokeLinecap="round" />
      <line x1="0" y1="-4" x2="0" y2="-60" stroke="#8A6A3F" strokeWidth="5" strokeLinecap="round" />
      <rect x="-52" y="-136" width="104" height="82" rx="6" fill="#FFFDF8" stroke={INK} strokeWidth="3" />
      <line x1="-40" y1="-64" x2="40" y2="-64" stroke="#C9BBA3" strokeWidth="2" />
      {BARS.map((h, i) => (
        <rect key={i} x={-38 + i * 19} y={-64 - h} width="13" height={h} rx="2" fill="#2A7F8E" opacity={0.55 + i * 0.15} />
      ))}
      <polyline points="-36,-86 -14,-98 6,-94 30,-122" fill="none" stroke="#E0684B" strokeWidth="4" strokeLinecap="round" strokeDasharray="110" strokeDashoffset="110">
        <animate attributeName="stroke-dashoffset" values="110;0;0" keyTimes="0;.5;1" dur="3s" repeatCount="indefinite" />
      </polyline>
      <path d="M30,-122 L18,-120 M30,-122 L30,-110" fill="none" stroke="#E0684B" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}
