// Properti "globe" — bagian dari pustaka aset (lihat shared/assets.js & docs/prompts/).
// Titik (0,0) = DASAR benda (tengah bawah); y negatif ke atas.
// Bola dunia di dudukan; daratannya bergeser pelan seolah berputar.
import { useId } from 'react'

const INK = '#2B2118'
const LAND = 'M-60,-80 q10,-12 22,-6 q8,10 -2,20 q-12,6 -20,-14 Z M-20,-60 q14,-6 20,6 q-2,16 -14,14 q-10,-8 -6,-20 Z M14,-84 q16,-8 26,4 q2,14 -12,16 q-16,-4 -14,-20 Z M30,-56 q10,-4 14,6 q-4,10 -12,8 Z'

export default function Globe() {
  const clip = useId()
  return (
    <g strokeLinejoin="round">
      <defs>
        <clipPath id={clip}>
          <circle cx="0" cy="-70" r="34" />
        </clipPath>
      </defs>
      <rect x="-28" y="-10" width="56" height="10" rx="4" fill="#8A6A3F" stroke={INK} strokeWidth="2.5" />
      <rect x="-4" y="-34" width="8" height="26" fill="#B98B4F" stroke={INK} strokeWidth="2" />
      <circle cx="0" cy="-70" r="34" fill="#8FD0F0" stroke={INK} strokeWidth="3" />
      <g clipPath={`url(#${clip})`}>
        <g>
          <path d={LAND} fill="#5FA64A" />
          <path d={LAND} fill="#5FA64A" transform="translate(120,0)" />
          <animateTransform attributeName="transform" type="translate" values="0 0;-120 0" dur="12s" repeatCount="indefinite" />
        </g>
      </g>
      <ellipse cx="-12" cy="-82" rx="9" ry="5" fill="#FFFFFF" opacity=".5" />
      <path d="M-30,-98 A42,42 0 0 0 26,-34" fill="none" stroke="#B98B4F" strokeWidth="5" strokeLinecap="round" />
    </g>
  )
}
