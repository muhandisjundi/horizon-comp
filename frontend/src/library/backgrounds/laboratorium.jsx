// Latar "laboratorium" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Menggambar seluruh panggung 960×540; tanah mulai sekitar y 410–420.
import { useId } from 'react'

/** Labu erlenmeyer kecil; (x,y) = dasar. */
function Flask({ x, y, c }) {
  return (
    <g>
      <path d={`M${x - 5},${y - 30} L${x + 5},${y - 30} L${x + 5},${y - 20} L${x + 14},${y} L${x - 14},${y} L${x - 5},${y - 20} Z`} fill="#F4FBF9" />
      <path d={`M${x - 9},${y - 10} L${x + 9},${y - 10} L${x + 14},${y} L${x - 14},${y} Z`} fill={c} />
    </g>
  )
}

export default function Laboratorium() {
  const wall = useId()
  return (
    <g>
      <defs>
        <linearGradient id={wall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DDF0EA" />
          <stop offset="1" stopColor="#F1FAF6" />
        </linearGradient>
      </defs>
      <rect width="960" height="420" fill={`url(#${wall})`} />

      {/* rak dinding berisi labu */}
      <rect x="36" y="150" width="172" height="7" rx="2" fill="#9AA3A8" />
      <rect x="36" y="226" width="172" height="7" rx="2" fill="#9AA3A8" />
      <Flask x={60} y={150} c="#8BC6E8" />
      <Flask x={100} y={150} c="#F2B134" />
      <circle cx="140" cy="136" r="13" fill="#F4FBF9" />
      <circle cx="140" cy="140" r="9" fill="#E0684B" />
      <rect x="136" y="116" width="8" height="10" fill="#F4FBF9" />
      <Flask x={180} y={150} c="#6BCB77" />
      <rect x="52" y="196" width="40" height="30" rx="3" fill="#FFFDF8" />
      <rect x="104" y="204" width="26" height="22" rx="3" fill="#CFE3DD" />
      <Flask x={170} y={226} c="#B79CE0" />

      {/* jendela kanan */}
      <rect x="770" y="70" width="150" height="180" rx="6" fill="#FFFDF8" />
      <rect x="780" y="80" width="130" height="160" fill="#BFE3F1" />
      <rect x="843" y="80" width="4" height="160" fill="#FFFDF8" />
      <ellipse cx="810" cy="112" rx="20" ry="8" fill="#FFFFFF" opacity=".9" />

      {/* meja lab memanjang di belakang */}
      <rect y="322" width="960" height="12" fill="#9AA3A8" />
      <rect y="334" width="960" height="82" fill="#E4ECEA" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <rect x={i * 120 + 2} y="340" width="2" height="72" fill="#CFDAD7" />
          <rect x={i * 120 + 52} y="368" width="16" height="4" rx="2" fill="#9AA3A8" />
        </g>
      ))}

      {/* lantai ubin */}
      <rect y="414" width="960" height="6" fill="#9FB6AE" />
      <rect y="420" width="960" height="120" fill="#BFD3CC" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={i * 80 + 40} y="420" width="2" height="120" fill="#AFC5BD" />
      ))}
      {[470, 516].map((y) => (
        <rect key={y} y={y} width="960" height="2" fill="#AFC5BD" />
      ))}
    </g>
  )
}
