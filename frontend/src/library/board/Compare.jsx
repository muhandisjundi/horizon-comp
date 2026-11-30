// Perbandingan dua hal per aspek (tabel). Klik baris untuk menyorotnya.
import { fitLabel, T, WrappedText } from '../Text'
import { INK, Pick } from './parts'

const COL = { aspect: [262, 112], left: [378, 158], right: [540, 158] }

export function Compare({ spec, highlight, onHighlight }) {
  const n = spec.rows.length
  const top = 118
  const rowH = Math.min(46, (318 - top) / n)
  return (
    <g>
      <rect x={COL.left[0]} y="82" width={COL.left[1]} height="30" rx="8" fill="#D5ECEF" stroke={INK} strokeWidth="1.8" />
      <rect x={COL.right[0]} y="82" width={COL.right[1]} height="30" rx="8" fill="#FADBD2" stroke={INK} strokeWidth="1.8" />
      <T x={COL.left[0] + COL.left[1] / 2} y={102} cls="t14 b" textAnchor="middle">{fitLabel(spec.left, 20)}</T>
      <T x={COL.right[0] + COL.right[1] / 2} y={102} cls="t14 b" textAnchor="middle">{fitLabel(spec.right, 20)}</T>
      {spec.rows.map((r, i) => {
        const y = top + i * rowH
        const on = i === highlight
        return (
          <Pick key={i} i={i} label={r.aspect} onPick={onHighlight}>
            <rect x="262" y={y} width="436" height={rowH - 4} rx="8" fill={on ? '#FCE7B8' : i % 2 ? '#FFFDF8' : '#F6F0E4'} stroke={on ? INK : 'none'} strokeWidth="1.8" />
            <T x={COL.aspect[0] + 10} y={y + 17} cls="t12 b">{fitLabel(r.aspect, 16)}</T>
            <WrappedText x={COL.left[0] + 8} y={y + 16} text={r.left} maxChars={24} lineHeight={14} cls="t12" />
            <WrappedText x={COL.right[0] + 8} y={y + 16} text={r.right} maxChars={24} lineHeight={14} cls="t12" />
          </Pick>
        )
      })}
    </g>
  )
}
