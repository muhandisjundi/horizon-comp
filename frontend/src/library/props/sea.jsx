// Properti "sea" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.

export default function Sea() {
  return (
    <g>
      <rect x="-480" y="-40" width="960" height="40" fill="#4BA3D9" />
      <g>
        {Array.from({ length: 33 }, (_, k) => {
          const i = k - 16
          return <path key={i} d={`M${i * 30},-24 q7,-7 15,0 t15,0`} fill="none" stroke="#BFE3F5" strokeWidth="3" strokeLinecap="round" />
        })}
        <animateTransform attributeName="transform" type="translate" values="0 0;-30 0;0 0" dur="5s" repeatCount="indefinite" />
      </g>
    </g>
  )
}