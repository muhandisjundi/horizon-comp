// Properti "tree" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

export default function Tree() {
  return (
    <g>
      <rect x="-7" y="-60" width="14" height="60" fill="#8A6A3F" />
      {[[0, -86, 34], [-24, -66, 26], [24, -66, 26]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#5FA64A" stroke="#3F7F33" strokeWidth="3" />
      ))}
    </g>
  )
}