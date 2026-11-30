// Properti "flag" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

export default function Flag() {
  const A = 'M3,-116 Q22,-122 42,-116 L42,-104 Q22,-98 3,-104Z'
  const B = 'M3,-116 Q22,-110 42,-116 L42,-104 Q22,-110 3,-104Z'
  const A2 = 'M3,-104 Q22,-98 42,-104 L42,-92 Q22,-86 3,-92Z'
  const B2 = 'M3,-104 Q22,-110 42,-104 L42,-92 Q22,-98 3,-92Z'
  return (
    <g>
      <rect x="-2.5" y="-120" width="5" height="120" fill="#8A6A3F" />
      <circle cx="0" cy="-122" r="5" fill="#F2B134" />
      <path d={A} fill="#D32F2F">
        <animate attributeName="d" dur="1.6s" repeatCount="indefinite" values={`${A};${B};${A}`} />
      </path>
      <path d={A2} fill="#fff" stroke="#D9CDB8" strokeWidth="1">
        <animate attributeName="d" dur="1.6s" repeatCount="indefinite" values={`${A2};${B2};${A2}`} />
      </path>
    </g>
  )
}