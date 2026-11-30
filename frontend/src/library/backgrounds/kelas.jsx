// Latar "kelas" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Menggambar seluruh panggung 960×540; tanah mulai sekitar y 410–420.
import { useId } from 'react'

function Window({ x }) {
  return (
    <g>
      <rect x={x} y="70" width="150" height="190" rx="6" fill="#FFFDF8" />
      <rect x={x + 10} y="80" width="130" height="170" fill="#BFE3F1" />
      <ellipse cx={x + 52} cy="118" rx="24" ry="9" fill="#FFFFFF" opacity=".9" />
      <ellipse cx={x + 98} cy="140" rx="18" ry="7" fill="#FFFFFF" opacity=".75" />
      <rect x={x + 73} y="80" width="4" height="170" fill="#FFFDF8" />
      <rect x={x + 10} y="163" width="130" height="4" fill="#FFFDF8" />
      <rect x={x - 6} y="256" width="162" height="10" rx="3" fill="#E6D3B3" />
    </g>
  )
}

export default function Kelas() {
  const wall = useId()
  return (
    <g>
      <defs>
        <linearGradient id={wall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3E6CF" />
          <stop offset="1" stopColor="#FBF4E6" />
        </linearGradient>
      </defs>
      <rect width="960" height="420" fill={`url(#${wall})`} />
      <rect width="960" height="14" fill="#E6D3B3" />

      {/* panel kayu di bagian bawah dinding */}
      <rect y="318" width="960" height="100" fill="#E9D8BB" />
      <rect y="312" width="960" height="8" fill="#D8C19B" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={i * 60 + 6} y="330" width="48" height="76" rx="4" fill="#E2CFAE" />
      ))}

      <Window x={40} />
      <Window x={770} />

      {/* lantai ubin */}
      <rect y="418" width="960" height="122" fill="#D9C4A0" />
      <rect y="412" width="960" height="8" fill="#B99A6B" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={i * 80 + 40} y="420" width="2" height="120" fill="#CBB38A" />
      ))}
      {[464, 508].map((y) => (
        <rect key={y} y={y} width="960" height="2" fill="#CBB38A" />
      ))}
    </g>
  )
}
