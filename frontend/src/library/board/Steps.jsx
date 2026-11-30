// Daftar langkah berurutan (2–6). Klik langkah untuk membaca penjelasannya.
import { fitLabel, T } from '../Text'
import { DetailPanel, INK, Pick } from './parts'

export function Steps({ spec, highlight, onHighlight }) {
  const n = spec.steps.length
  const rowH = Math.min(36, 172 / n)
  const h = rowH - 6
  const sel = highlight ?? 0
  return (
    <g>
      <line x1={262 + h / 2} y1={84 + h / 2} x2={262 + h / 2} y2={84 + (n - 1) * rowH + h / 2} stroke="#C9BBA3" strokeWidth="3" />
      {spec.steps.map((s, i) => {
        const y = 84 + i * rowH
        const on = i === sel
        return (
          <Pick key={i} i={i} label={`Langkah ${i + 1}: ${s.label}`} onPick={onHighlight}>
            <rect x="262" y={y} width="436" height={h} rx={h / 2} fill={on ? '#F2B134' : '#fff'} stroke={INK} strokeWidth={on ? 2.5 : 1.5} />
            <circle cx={262 + h / 2} cy={y + h / 2} r={h / 2 - 4} fill={on ? '#FFFDF8' : '#F3E7D0'} />
            <T x={262 + h / 2} y={y + h / 2 + 4} cls="t12 b" textAnchor="middle">{i + 1}</T>
            <T x={262 + h + 8} y={y + h / 2 + 5} cls="t14 b">{fitLabel(s.label, 46)}</T>
          </Pick>
        )
      })}
      <DetailPanel y={262} h={58} text={spec.steps[sel].detail} />
    </g>
  )
}
