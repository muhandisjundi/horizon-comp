// Latar "ruang-kerja" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Menggambar seluruh panggung 960×540; tanah mulai sekitar y 410–420.
import { useId } from 'react'

const BOOKS = [
  [772, 24, '#4A7FBF'], [798, 18, '#E0684B'], [818, 26, '#F2B134'], [846, 20, '#2A7F8E'], [868, 16, '#9AA3A8'],
]

export default function RuangKerja() {
  const wall = useId()
  return (
    <g>
      <defs>
        <linearGradient id={wall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DCE6EE" />
          <stop offset="1" stopColor="#EEF3F7" />
        </linearGradient>
      </defs>
      <rect width="960" height="420" fill={`url(#${wall})`} />

      {/* jendela besar dengan pemandangan kota */}
      <rect x="34" y="64" width="172" height="212" rx="6" fill="#FFFDF8" />
      <rect x="44" y="74" width="152" height="192" fill="#CFE7F3" />
      {[[48, 60], [76, 96], [112, 72], [140, 110], [168, 84]].map(([x, h]) => (
        <rect key={x} x={x} y={266 - h} width="26" height={h} fill="#B7CCD9" />
      ))}
      <rect x="118" y="74" width="4" height="192" fill="#FFFDF8" />
      <rect x="28" y="274" width="184" height="10" rx="3" fill="#C9D4DC" />

      {/* rak dinding dengan buku & tanaman */}
      <rect x="760" y="150" width="170" height="8" rx="2" fill="#B98B4F" />
      <rect x="760" y="226" width="170" height="8" rx="2" fill="#B98B4F" />
      {BOOKS.map(([x, w, c], i) => (
        <rect key={i} x={x} y={150 - (40 + (i % 3) * 6)} width={w} height={40 + (i % 3) * 6} rx="2" fill={c} />
      ))}
      <path d="M892,150 L912,150 L908,128 L896,128 Z" fill="#E0684B" />
      <ellipse cx="896" cy="120" rx="10" ry="7" fill="#5FA64A" />
      <ellipse cx="910" cy="116" rx="9" ry="7" fill="#6FB65A" />
      <rect x="776" y="200" width="60" height="26" rx="3" fill="#FFFDF8" />
      <rect x="848" y="196" width="50" height="30" rx="3" fill="#D5ECEF" />

      {/* lampu gantung */}
      {[268, 692].map((x) => (
        <g key={x}>
          <rect x={x - 1} y="0" width="2" height="40" fill="#7E888E" />
          <path d={`M${x - 18},58 L${x + 18},58 L${x + 10},40 L${x - 10},40 Z`} fill="#2A7F8E" />
          <ellipse cx={x} cy="66" rx="34" ry="10" fill="#FFF3C4" opacity=".45" />
        </g>
      ))}

      {/* lantai karpet */}
      <rect y="408" width="960" height="10" fill="#A9B5BF" />
      <rect y="418" width="960" height="122" fill="#BCC6CE" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} y={430 + i * 20} width="960" height="3" fill="#B2BCC4" />
      ))}
    </g>
  )
}
