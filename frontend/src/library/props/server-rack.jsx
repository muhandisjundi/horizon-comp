// Properti "server-rack" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

const INK = '#2B2118'

export default function ServerRack() {
  return (
    <g strokeLinejoin="round">
      <rect x="-40" y="-8" width="10" height="8" fill="#3B4A56" />
      <rect x="30" y="-8" width="10" height="8" fill="#3B4A56" />
      <rect x="-46" y="-196" width="92" height="190" rx="6" fill="#5A6572" stroke={INK} strokeWidth="3" />
      {Array.from({ length: 5 }, (_, i) => {
        const y = -186 + i * 36
        return (
          <g key={i}>
            <rect x="-38" y={y} width="76" height="28" rx="3" fill="#7E888E" stroke={INK} strokeWidth="2" />
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={-30 + k * 9} y={y + 9} width="5" height="10" rx="1" fill="#5A6572" />
            ))}
            <circle cx="20" cy={y + 14} r="3.2" fill="#6BCB77">
              <animate attributeName="opacity" values="1;.25;1" dur={`${0.9 + i * 0.37}s`} repeatCount="indefinite" />
            </circle>
            <circle cx="30" cy={y + 14} r="3.2" fill={i % 2 ? '#F2B134' : '#6BCB77'}>
              <animate attributeName="opacity" values=".3;1;.3" dur={`${1.3 + i * 0.21}s`} repeatCount="indefinite" />
            </circle>
          </g>
        )
      })}
    </g>
  )
}
