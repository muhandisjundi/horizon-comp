// Properti "cloud" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.
import { useState } from 'react'

export default function Cloud() {
  // Durasi acak sekali per instans agar awan tidak bergerak serempak.
  const [dur] = useState(() => 12 + Math.random() * 8)
  return (
    <g className="drift" style={{ animationDuration: `${dur}s` }}>
      {[[0, 0, 34, 18], [30, -10, 26, 18], [-30, -6, 24, 16], [8, 6, 36, 14]].map(([x, y, rx, ry], i) => (
        <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#fff" opacity=".95" />
      ))}
    </g>
  )
}