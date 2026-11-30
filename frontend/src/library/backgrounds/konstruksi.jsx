// Latar "konstruksi" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Menggambar seluruh panggung 960×540; tanah mulai sekitar y 410–420.
import { useId } from 'react'

function Sky({ c1, c2, height }) {
  const id = useId()
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="960" height={height} fill={`url(#${id})`} />
    </>
  )
}
export default function Konstruksi() {
  const towers = [[250, 58, 130], [318, 48, 92], [372, 70, 168], [556, 60, 112], [630, 80, 152], [722, 52, 98], [860, 60, 126]]
  return (
    <g>
      <Sky c1="#9FD3EA" c2="#E8F5F9" height={420} />
      {towers.map(([x, w, h], i) => (
        <rect key={i} x={x} y={412 - h} width={w} height={h} fill="#C5D9E3" />
      ))}
      <circle cx="900" cy="64" r="30" fill="#FFE9A8" />
      <rect y="410" width="960" height="130" fill="#C9A77A" />
      <rect y="410" width="960" height="9" fill="#B58F5E" />
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={20 + i * 125} y="500" width="60" height="6" rx="3" fill="#B58F5E" />
      ))}
    </g>
  )
}