// Properti "bricks" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

const INK = '#2B2118'

export default function Bricks() {
  const pos = [[-30, -12, '#D8644A'], [0, -12, '#C9503A'], [30, -12, '#C9503A'], [-15, -26, '#D8644A'], [15, -26, '#C9503A']]
  return (
    <g>
      {pos.map(([x, y, fill], i) => (
        <rect key={i} x={x - 14} y={y} width="28" height="14" rx="2" fill={fill} stroke={INK} strokeWidth="2" />
      ))}
    </g>
  )
}