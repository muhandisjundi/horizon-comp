// Pembuat tokoh tambahan: satu komponen, penampilan diatur lewat parameter `fig`
// (lihat figureSchema di shared/schema/scene.js).
import { Face, INK } from './Face'

function Arm({ side, sleeve, skin }) {
  return (
    <g transform={`translate(${side * 30},8) rotate(${-side * 10})`}>
      <ellipse cx="0" cy="16" rx="8.5" ry="17" fill={sleeve} stroke={INK} strokeWidth="3.5" />
      <circle cx="0" cy="32" r="6" fill={skin} stroke={INK} strokeWidth="2.5" />
    </g>
  )
}

function Torso({ fig }) {
  if (fig.labcoat) {
    return (
      <>
        <rect x="-31" y="-8" width="62" height="58" rx="16" fill="#fff" stroke={INK} strokeWidth="3.5" />
        <path d="M-9,-8 L0,24 L9,-8Z" fill={fig.top} stroke={INK} strokeWidth="2" />
        <line x1="0" y1="24" x2="0" y2="50" stroke="#CFC6B6" strokeWidth="2" />
      </>
    )
  }
  return (
    <>
      <rect x="-30" y="-6" width="60" height="54" rx="16" fill={fig.top} stroke={INK} strokeWidth="3.5" />
      {fig.vest && (
        <>
          <rect x="-30" y="-6" width="22" height="54" rx="10" fill="#F28C28" stroke={INK} strokeWidth="3" />
          <rect x="8" y="-6" width="22" height="54" rx="10" fill="#F28C28" stroke={INK} strokeWidth="3" />
          {[8, 28].map((y) => (
            <g key={y} fill="#FFF2A8">
              <rect x="-30" y={y} width="22" height="6" />
              <rect x="8" y={y} width="22" height="6" />
            </g>
          ))}
        </>
      )}
    </>
  )
}

function Headwear({ fig }) {
  if (fig.hat === 'helm') {
    return (
      <>
        <path d="M-33,-54 Q0,-100 33,-54Z" fill="#F2B134" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <rect x="-39" y="-57" width="78" height="9" rx="4" fill="#E39E1C" stroke={INK} strokeWidth="3" />
        <rect x="-3" y="-96" width="6" height="40" fill="#E39E1C" />
      </>
    )
  }
  if (fig.hat === 'peci') {
    return (
      <>
        <path d="M-27,-58 L-25,-86 Q0,-94 25,-86 L27,-58Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <rect x="-27" y="-64" width="54" height="7" fill="#4A3A2C" />
      </>
    )
  }
  if (fig.hair.style === 'none') return null
  return (
    <path
      d="M-35,-36 Q-38,-72 0,-72 Q38,-72 35,-36 Q24,-55 4,-53 Q-18,-51 -35,-36Z"
      fill={fig.hair.color}
      stroke={INK}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  )
}

function Item({ item }) {
  if (item === 'clipboard') {
    return (
      <>
        <rect x="-56" y="10" width="26" height="34" rx="3" fill="#B98B4F" stroke={INK} strokeWidth="2.5" />
        <rect x="-53" y="15" width="20" height="26" fill="#fff" />
        {[20, 26, 32].map((y) => (
          <line key={y} x1="-50" y1={y} x2="-36" y2={y} stroke="#B8AE9C" strokeWidth="2" />
        ))}
      </>
    )
  }
  if (item === 'flag') {
    return (
      <>
        <line x1="42" y1="-70" x2="42" y2="40" stroke="#8A6A3F" strokeWidth="4" strokeLinecap="round" />
        <rect x="42" y="-70" width="40" height="12" fill="#D32F2F" stroke={INK} strokeWidth="1.5" />
        <rect x="42" y="-58" width="40" height="12" fill="#fff" stroke={INK} strokeWidth="1.5" />
      </>
    )
  }
  if (item === 'beaker') {
    return (
      <>
        <path d="M32,6 L48,6 L48,18 L60,42 L20,42 L32,18Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M26,32 L54,32 L60,42 L20,42Z" fill="#5BC0EB" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </>
    )
  }
  return null
}

/** @param {{fig: object, expr?: string}} props */
export function Figure({ fig, expr = 'neutral' }) {
  const sleeve = fig.labcoat ? '#FFFFFF' : fig.top
  return (
    <g className="bob">
      {fig.hair.style === 'long' && (
        <>
          <path d="M-36,-36 Q-44,18 -26,22 L-20,-30Z" fill={fig.hair.color} stroke={INK} strokeWidth="3" />
          <path d="M36,-36 Q44,18 26,22 L20,-30Z" fill={fig.hair.color} stroke={INK} strokeWidth="3" />
        </>
      )}
      <Arm side={-1} sleeve={sleeve} skin={fig.skin} />
      <Arm side={1} sleeve={sleeve} skin={fig.skin} />
      <rect x="-19" y="42" width="15" height="20" rx="4" fill={fig.bottom} stroke={INK} strokeWidth="3" />
      <rect x="4" y="42" width="15" height="20" rx="4" fill={fig.bottom} stroke={INK} strokeWidth="3" />
      <Torso fig={fig} />
      <circle cx="0" cy="-34" r="34" fill={fig.skin} stroke={INK} strokeWidth="3.5" />
      <Headwear fig={fig} />
      <Face expr={expr} kind="fig" />
      <Item item={fig.item} />
    </g>
  )
}
