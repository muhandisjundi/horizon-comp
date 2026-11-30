// Properti "smartphone" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.
// Ponsel besar di atas dudukan, layarnya menampilkan aplikasi sederhana dengan
// navigasi bawah (tab aktif berganti) — cocok untuk materi aplikasi/UI.

const INK = '#2B2118'
const ON = '#2A7F8E'
const OFF = '#B8BEC2'
// Tab aktif berpindah 1 → 2 → 3.
const TAB = (k) => [ON, OFF, OFF].map((_, i) => ((i + 3 - k) % 3 === 0 ? ON : OFF)).join(';')

export default function Smartphone() {
  return (
    <g strokeLinejoin="round">
      <path d="M-24,0 L24,0 L15,-12 L-15,-12 Z" fill="#9AA3A8" stroke={INK} strokeWidth="2.5" />
      <rect x="-4" y="-22" width="8" height="12" fill="#7E888E" />
      <rect x="-28" y="-116" width="56" height="98" rx="10" fill="#2B2118" stroke={INK} strokeWidth="3" />
      <rect x="-23" y="-108" width="46" height="82" rx="5" fill="#FFFDF8" />
      <rect x="-23" y="-108" width="46" height="12" rx="5" fill={ON} />
      <rect x="-23" y="-101" width="46" height="5" fill={ON} />
      <rect x="-6" y="-113" width="12" height="3" rx="1.5" fill="#5A6572" />
      <rect x="-18" y="-90" width="36" height="15" rx="3" fill="#D5ECEF" />
      <rect x="-18" y="-71" width="36" height="15" rx="3" fill="#FCE7B8" />
      <rect x="-18" y="-52" width="24" height="10" rx="3" fill="#FADBD2" />
      <rect x="-23" y="-37" width="46" height="11" fill="#EFE6D3" />
      {[-13, 0, 13].map((cx, k) => (
        <circle key={cx} cx={cx} cy="-31.5" r="2.6" fill={OFF}>
          <animate attributeName="fill" values={TAB(k)} dur="4.5s" calcMode="discrete" repeatCount="indefinite" />
        </circle>
      ))}
    </g>
  )
}
