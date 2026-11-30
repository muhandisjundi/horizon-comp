// Properti "tabung-reaksi" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.
// Rak berisi tiga tabung reaksi dengan cairan berwarna dan gelembung naik.

const INK = '#2B2118'
const TUBES = [
  [-28, '#5BC0EB', -44],
  [0, '#E0684B', -54],
  [28, '#6BCB77', -38],
]

export default function TabungReaksi() {
  return (
    <g strokeLinejoin="round">
      <rect x="-50" y="-60" width="7" height="60" fill="#8A6A3F" stroke={INK} strokeWidth="2" />
      <rect x="43" y="-60" width="7" height="60" fill="#8A6A3F" stroke={INK} strokeWidth="2" />
      <rect x="-54" y="-10" width="108" height="10" rx="3" fill="#B98B4F" stroke={INK} strokeWidth="2.5" />
      {TUBES.map(([x, c, top]) => (
        <g key={x}>
          <path d={`M${x - 8},-84 L${x - 8},-22 A8,8 0 0 0 ${x + 8},-22 L${x + 8},-84`} fill="#FFFDF8" stroke={INK} strokeWidth="2.5" />
          <path d={`M${x - 6},${top} L${x - 6},-22 A6,6 0 0 0 ${x + 6},-22 L${x + 6},${top} Z`} fill={c} />
          <circle cx={x} cy="-24" r="2" fill="#FFFFFF" opacity=".9">
            <animate attributeName="cy" values={`-24;${top + 2}`} dur={`${1.4 + (x + 28) / 40}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values=".9;0" dur={`${1.4 + (x + 28) / 40}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      <rect x="-54" y="-62" width="108" height="10" rx="3" fill="#B98B4F" stroke={INK} strokeWidth="2.5" />
    </g>
  )
}
