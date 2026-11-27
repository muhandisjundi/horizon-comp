// PUSTAKA: PROPERTI. Titik (0,0) = dasar objek, y negatif ke atas.
// Posisi & skala diatur dari luar (lihat <PlacedProp/>).
import { useState } from 'react'

const INK = '#2B2118'

function Crane() {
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

function Mixer() {
  return (
    <g>
      {[-26, 26].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-12" r="12" fill={INK} />
          <circle cx={x} cy="-12" r="5" fill="#9AA3A8" />
        </g>
      ))}
      <rect x="-44" y="-30" width="88" height="10" rx="3" fill="#5A6572" />
      <path d="M-36,-30 L36,-30 L26,-80 Q0,-104 -26,-80Z" fill="#E0684B" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-30,-46 L30,-46 M-26,-62 L26,-62" stroke="#C9503A" strokeWidth="4" />
      <rect x="34" y="-52" width="20" height="6" rx="3" fill="#9AA3A8" />
    </g>
  )
}

function Cone() {
  return (
    <g>
      <rect x="-18" y="-6" width="36" height="6" rx="2" fill={INK} />
      <polygon points="-14,-6 14,-6 6,-42 -6,-42" fill="#F28C28" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="-9" y="-26" width="18" height="6" fill="#fff" />
    </g>
  )
}

function Bricks() {
  const pos = [[-30, -12, '#D8644A'], [0, -12, '#C9503A'], [30, -12, '#C9503A'], [-15, -26, '#D8644A'], [15, -26, '#C9503A']]
  return (
    <g>
      {pos.map(([x, y, fill], i) => (
        <rect key={i} x={x - 14} y={y} width="28" height="14" rx="2" fill={fill} stroke={INK} strokeWidth="2" />
      ))}
    </g>
  )
}

function Pillar() {
  return (
    <g>
      <rect x="-24" y="-150" width="48" height="150" fill="#9AA3A8" />
      <rect x="-34" y="-162" width="68" height="14" fill="#7E888E" />
      <rect x="-100" y="-186" width="200" height="24" fill="#8A949A" />
      <line x1="-100" y1="-186" x2="100" y2="-186" stroke="#6C767C" strokeWidth="3" />
    </g>
  )
}

function Flag() {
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

function Building() {
  return (
    <g>
      <polygon points="-124,-112 0,-166 124,-112" fill="#D9BF8E" stroke="#B79B68" strokeWidth="3" />
      <rect x="-110" y="-112" width="220" height="112" fill="#E8D2A6" stroke="#B79B68" strokeWidth="3" />
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={i} x={-96 + i * 40} y="-102" width="14" height="96" fill="#F4E6C4" stroke="#B79B68" strokeWidth="2" />
      ))}
      <rect x="-14" y="-52" width="28" height="52" rx="4" fill="#8A6A3F" />
      <circle cx="0" cy="-128" r="8" fill="#F4E6C4" stroke="#B79B68" strokeWidth="2" />
    </g>
  )
}

function Tree() {
  return (
    <g>
      <rect x="-7" y="-60" width="14" height="60" fill="#8A6A3F" />
      {[[0, -86, 34], [-24, -66, 26], [24, -66, 26]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#5FA64A" stroke="#3F7F33" strokeWidth="3" />
      ))}
    </g>
  )
}

function Mountain() {
  return (
    <g>
      <polygon points="-190,0 0,-220 190,0" fill="#7E95A8" />
      <polygon points="-190,0 0,-220 40,0" fill="#6C8296" />
      <polygon points="-42,-168 0,-220 42,-168 20,-176 0,-160 -20,-176" fill="#fff" />
    </g>
  )
}

function Cloud() {
  // Durasi acak sekali per instans agar awan tidak bergerak serempak.
  const [dur] = useState(() => 12 + Math.random() * 8)
  return (
    <g className="drift" style={{ animationDuration: `${dur}s` }}>
      {[[0, 0, 34, 18], [30, -10, 26, 18], [-30, -6, 24, 16], [8, 6, 36, 14]].map(([x, y, rx, ry], i) => (
        <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#fff" opacity=".95" />
      ))}
    </g>
  )
}

function Sun() {
  return (
    <g>
      <circle cx="0" cy="0" r="34" fill="#F7C948">
        <animate attributeName="r" dur="3s" repeatCount="indefinite" values="34;38;34" />
      </circle>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6
        return (
          <line key={i} x1={Math.cos(a) * 46} y1={Math.sin(a) * 46} x2={Math.cos(a) * 60} y2={Math.sin(a) * 60} stroke="#F7C948" strokeWidth="5" strokeLinecap="round" />
        )
      })}
    </g>
  )
}

function Sea() {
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

export const PROPS = {
  crane: Crane,
  mixer: Mixer,
  cone: Cone,
  bricks: Bricks,
  pillar: Pillar,
  flag: Flag,
  building: Building,
  tree: Tree,
  mountain: Mountain,
  cloud: Cloud,
  sun: Sun,
  sea: Sea,
}

/** Properti yang sudah diletakkan di panggung sesuai entri JSON `props`. */
export function PlacedProp({ asset, x, y, scale = 1 }) {
  const C = PROPS[asset]
  if (!C) return null
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <C />
    </g>
  )
}
