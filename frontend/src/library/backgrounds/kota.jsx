// Latar "kota" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Menggambar seluruh panggung 960×540; tanah (trotoar) mulai sekitar y 410–420.
import { useId } from 'react'

const FAR = [[0, 120], [70, 170], [130, 140], [250, 190], [330, 150], [420, 210], [500, 160], [590, 200], [680, 140], [760, 180], [850, 130], [900, 170]]

/** Gedung dekat dengan jendela; (x, top) = kiri atas, dasar di y 360. */
function Tower({ x, w, top, c, win }) {
  const rows = Math.floor((360 - top - 24) / 30)
  const cols = Math.floor((w - 16) / 26)
  return (
    <g>
      <rect x={x} y={top} width={w} height={360 - top} fill={c} />
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, k) => (
          <rect key={`${r}-${k}`} x={x + 12 + k * 26} y={top + 16 + r * 30} width="14" height="18" rx="2" fill={win} />
        )),
      )}
    </g>
  )
}

export default function Kota() {
  const sky = useId()
  return (
    <g>
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A6D6EE" />
          <stop offset="1" stopColor="#E7F5FB" />
        </linearGradient>
      </defs>
      <rect width="960" height="370" fill={`url(#${sky})`} />

      {/* siluet gedung jauh */}
      {FAR.map(([x, h]) => (
        <rect key={x} x={x} y={360 - h} width="74" height={h} fill="#CADCE6" />
      ))}

      {/* gedung dekat di tepi kiri & kanan */}
      <Tower x={0} w={110} top={150} c="#E8D5C0" win="#F8F1E4" />
      <Tower x={112} w={96} top={200} c="#D6E2EA" win="#F4F8FB" />
      <Tower x={752} w={100} top={190} c="#F2D9C9" win="#FBF0E8" />
      <Tower x={854} w={106} top={140} c="#DCE5D6" win="#F4F8F0" />

      {/* jalan raya di belakang */}
      <rect y="360" width="960" height="50" fill="#8E959B" />
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={i * 90 + 10} y="383" width="44" height="4" rx="2" fill="#EDEDED" />
      ))}

      {/* tiang lampu jalan */}
      {[244, 716].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="236" width="6" height="176" fill="#5A6572" />
          <path d={`M${x},240 Q${x},226 ${x + 16},226 L${x + 22},226`} fill="none" stroke="#5A6572" strokeWidth="5" />
          <ellipse cx={x + 24} cy="230" rx="10" ry="5" fill="#F7E7A6" />
        </g>
      ))}

      {/* trotoar tempat tokoh berdiri */}
      <rect y="408" width="960" height="12" fill="#C9C0B2" />
      <rect y="420" width="960" height="120" fill="#E5DED1" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={i * 64 + 30} y="420" width="2" height="120" fill="#D6CEC0" />
      ))}
      <rect y="478" width="960" height="2" fill="#D6CEC0" />
    </g>
  )
}
