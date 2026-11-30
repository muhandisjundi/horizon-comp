// Properti "sun" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

export default function Sun() {
  return (
    <g>
      <circle cx="0" cy="0" r="34" fill="#F7C948">
        <animate attributeName="r" dur="3s" repeatCount="indefinite" values="34;38;34" />
      </circle>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6
        return (
          <line key={i} x1={Math.cos(a) * 46} y1={Math.sin(a) * 46} x2={Math.cos(a) * 60} y2={Math.sin(a) * 60} stroke="#F7C948" strokeWidth="5" strokeLinecap="round" />
        )
      })}
    </g>
  )
}