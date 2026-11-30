// Properti "laptop" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

const INK = '#2B2118'
const CODE = [
  [-35, -64, 30, '#2A7F8E'],
  [-35, -56, 46, '#E0684B'],
  [-27, -48, 38, '#F2B134'],
  [-27, -40, 24, '#2A7F8E'],
  [-35, -32, 50, '#7E888E'],
]

export default function Laptop() {
  return (
    <g strokeLinejoin="round">
      <rect x="-48" y="-80" width="96" height="66" rx="6" fill="#5A6572" stroke={INK} strokeWidth="3" />
      <rect x="-41" y="-73" width="82" height="52" rx="2" fill="#D5ECEF" />
      {CODE.map(([x, y, w, c], i) => (
        <rect key={i} x={x} y={y} width={w} height="4" rx="2" fill={c} />
      ))}
      <rect x="18" y="-34" width="3" height="7" fill={INK}>
        <animate attributeName="opacity" values="1;1;0;0" dur="1.1s" repeatCount="indefinite" />
      </rect>
      <path d="M-60,-14 L60,-14 L68,0 L-68,0 Z" fill="#9AA3A8" stroke={INK} strokeWidth="3" />
      <rect x="-14" y="-8" width="28" height="4" rx="2" fill="#7E888E" />
    </g>
  )
}
