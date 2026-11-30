// Properti "buku-tumpuk" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

const INK = '#2B2118'

function Book({ x, y, w, c, tilt = 0 }) {
  return (
    <g transform={`rotate(${tilt} ${x + w / 2} ${y + 9})`}>
      <rect x={x} y={y} width={w} height="18" rx="3" fill={c} stroke={INK} strokeWidth="2.5" />
      <rect x={x + w - 12} y={y + 4} width="8" height="10" fill="#FFFDF8" />
      <line x1={x + w - 12} y1={y + 7} x2={x + w - 4} y2={y + 7} stroke="#D8CDBA" strokeWidth="1.5" />
      <line x1={x + w - 12} y1={y + 11} x2={x + w - 4} y2={y + 11} stroke="#D8CDBA" strokeWidth="1.5" />
      <rect x={x + 8} y={y + 6} width={w * 0.35} height="3" rx="1.5" fill="#FFFDF8" opacity=".6" />
    </g>
  )
}

export default function BukuTumpuk() {
  return (
    <g strokeLinejoin="round">
      <Book x={-48} y={-18} w={96} c="#4A7FBF" />
      <Book x={-42} y={-36} w={86} c="#E0684B" tilt={-2} />
      <Book x={-38} y={-55} w={78} c="#F2B134" tilt={3} />
      <path d="M8,-55 L8,-38 L13,-43 L18,-38 L18,-55 Z" fill="#2A7F8E" stroke={INK} strokeWidth="1.5" />
    </g>
  )
}
