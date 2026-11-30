// Properti "koin-tumpuk" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

const INK = '#2B2118'

/** Tumpukan n koin; cx = tengah tumpukan. Digambar dari bawah ke atas. */
function Stack({ cx, n }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => {
        const y = -7 - k * 9
        return (
          <g key={k}>
            <path d={`M${cx - 22},${y} L${cx - 22},${y + 7} A22,7 0 0 0 ${cx + 22},${y + 7} L${cx + 22},${y}`} fill="#E39E1C" stroke={INK} strokeWidth="2.5" />
            <ellipse cx={cx} cy={y} rx="22" ry="7" fill="#F2B134" stroke={INK} strokeWidth="2.5" />
          </g>
        )
      })}
      <ellipse cx={cx} cy={-7 - (n - 1) * 9} rx="13" ry="3.6" fill="none" stroke="#F7D57A" strokeWidth="2" />
    </g>
  )
}

export default function KoinTumpuk() {
  return (
    <g strokeLinejoin="round">
      <Stack cx={-22} n={5} />
      <Stack cx={24} n={3} />
    </g>
  )
}
