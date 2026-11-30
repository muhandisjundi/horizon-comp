// Latar "alam" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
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
export default function Alam() {
  return (
    <g>
      <Sky c1="#8FD0F0" c2="#E3F5FB" height={430} />
      <rect y="420" width="960" height="120" fill="#8CC56B" />
      <rect y="420" width="960" height="8" fill="#77B056" />
      {Array.from({ length: 14 }, (_, i) => (
        <ellipse key={i} cx={30 + i * 70} cy={470 + (i % 3) * 22} rx="28" ry="6" fill="#7DB85C" />
      ))}
    </g>
  )
}