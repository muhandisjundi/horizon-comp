// Properti "crane" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

const INK = '#2B2118'

export default function Crane() {
  const braces = []
  for (let y = -320; y < 0; y += 40) braces.push(y)
  return (
    <g>
      <rect x="-9" y="-330" width="18" height="330" fill="#E9A93A" />
      {braces.map((y) => (
        <g key={y} stroke="#B97A12" strokeWidth="2">
          <line x1="-9" y1={y} x2="9" y2={y + 40} />
          <line x1="9" y1={y} x2="-9" y2={y + 40} />
        </g>
      ))}
      <rect x="-70" y="-342" width="250" height="12" fill="#E9A93A" />
      <rect x="-90" y="-350" width="30" height="28" fill="#8A949A" />
      <g className="trolley">
        <rect x="70" y="-336" width="16" height="10" fill="#5A6572" />
        <g className="hook">
          <line x1="78" y1="-330" x2="78" y2="-250" stroke={INK} strokeWidth="2" />
          <rect x="66" y="-250" width="24" height="14" rx="3" fill="#5A6572" />
          <rect x="62" y="-236" width="32" height="20" fill="#9AA3A8" stroke={INK} strokeWidth="2" />
        </g>
      </g>
    </g>
  )
}