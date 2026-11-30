// Properti "router-wifi" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.
// Router dengan gelombang sinyal yang menyala bergantian (jaringan, internet).

const INK = '#2B2118'
const arc = (r) => `M${-r * 0.7},${-70 - r * 0.7} A${r},${r} 0 0 1 ${r * 0.7},${-70 - r * 0.7}`

export default function RouterWifi() {
  return (
    <g strokeLinejoin="round">
      <line x1="-24" y1="-26" x2="-32" y2="-60" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <line x1="24" y1="-26" x2="32" y2="-60" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="-30" y="-6" width="10" height="6" rx="2" fill="#5A6572" />
      <rect x="20" y="-6" width="10" height="6" rx="2" fill="#5A6572" />
      <rect x="-38" y="-30" width="76" height="26" rx="9" fill="#FFFDF8" stroke={INK} strokeWidth="3" />
      {[-20, -10, 0, 10].map((x, i) => (
        <circle key={x} cx={x} cy="-17" r="2.8" fill={i === 3 ? '#F2B134' : '#6BCB77'}>
          <animate attributeName="opacity" values="1;.3;1" dur={`${0.8 + i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <circle cx="0" cy="-70" r="4" fill="#2A7F8E" />
      {[14, 26, 38].map((r, i) => (
        <path key={r} d={arc(r)} fill="none" stroke="#2A7F8E" strokeWidth="5" strokeLinecap="round">
          <animate attributeName="opacity" values="0.15;1;0.15" dur="1.8s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </path>
      ))}
    </g>
  )
}
