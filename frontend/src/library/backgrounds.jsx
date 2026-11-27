// PUSTAKA: LATAR. Setiap latar menggambar seluruh panggung 960×540.
// Id gradien diberi awalan unik per latar agar tidak bentrok saat dirender
// beberapa kali di halaman yang sama (mis. galeri pustaka).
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

function Konstruksi() {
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

function Sejarah() {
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

function Alam() {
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

export const BACKGROUNDS = { konstruksi: Konstruksi, sejarah: Sejarah, alam: Alam }
