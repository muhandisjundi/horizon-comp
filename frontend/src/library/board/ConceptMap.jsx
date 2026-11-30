// Peta konsep: satu konsep pusat dikelilingi 2–6 konsep terkait. Klik untuk penjelasan.
import { fitLabel, T } from '../Text'
import { DetailPanel, INK, Pick } from './parts'

const CX = 480, CY = 160, RX = 172, RY = 64
const NW = 124, NH = 28

export function ConceptMap({ spec, highlight, onHighlight }) {
  const n = spec.nodes.length
  const sel = highlight ?? 0
  const pos = spec.nodes.map((_, i) => {
    const a = (-90 + (i * 360) / n) * (Math.PI / 180)
    return [CX + RX * Math.cos(a), CY + RY * Math.sin(a)]
  })
  return (
    <g>
      {pos.map(([x, y], i) => (
        <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke={i === sel ? '#E0684B' : '#C9BBA3'} strokeWidth={i === sel ? 3.5 : 2.5} />
      ))}
      <ellipse cx={CX} cy={CY} rx="76" ry="22" fill="#2A7F8E" stroke={INK} strokeWidth="2.5" />
      <T x={CX} y={CY + 5} cls="t14 b" textAnchor="middle" style={{ fill: '#FFFDF8' }}>{fitLabel(spec.center, 22)}</T>
      {spec.nodes.map((nd, i) => {
        const [x, y] = pos[i]
        const on = i === sel
        return (
          <Pick key={i} i={i} label={nd.label} onPick={onHighlight}>
            <rect x={x - NW / 2} y={y - NH / 2} width={NW} height={NH} rx="14" fill={on ? '#F2B134' : '#fff'} stroke={INK} strokeWidth={on ? 2.5 : 1.8} />
            <T x={x} y={y + 5} cls="t12 b" textAnchor="middle">{fitLabel(nd.label, 18)}</T>
          </Pick>
        )
      })}
      <DetailPanel y={262} h={58} text={spec.nodes[sel].detail} />
    </g>
  )
}
