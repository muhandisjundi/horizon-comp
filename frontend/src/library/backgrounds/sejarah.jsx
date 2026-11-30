// Latar "sejarah" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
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
export default function Sejarah() {
  const trees = [[230, 8], [300, 6], [640, 9], [720, 7], [800, 8]]
  return (
    <g>
      <Sky c1="#F3D9A4" c2="#FBEFD6" height={420} />
      <circle cx="870" cy="86" r="38" fill="#F7C948" opacity=".7" />
      {trees.map(([x, s]) => (
        <g key={x}>
          <rect x={x - 3} y={412 - s * 14} width="6" height={s * 14} fill="#C9A878" />
          <ellipse cx={x} cy={412 - s * 14} rx={s * 4} ry={s * 2.2} fill="#BFA06B" />
        </g>
      ))}
      <rect y="410" width="960" height="130" fill="#BFA57A" />
      <rect y="410" width="960" height="9" fill="#A98C5F" />
      {Array.from({ length: 6 }, (_, r) =>
        Array.from({ length: 16 }, (_, c) => (
          <rect key={`${r}-${c}`} x={c * 64 + (r % 2) * 32} y={424 + r * 20} width="60" height="16" rx="3" fill={r % 2 ? '#C7AE84' : '#B79B6F'} />
        )),
      )}
    </g>
  )
}