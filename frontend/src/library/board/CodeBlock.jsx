// Potongan kode program (2–10 baris). Klik baris untuk membaca catatannya.
import { T } from '../Text'
import { DetailPanel, Pick } from './parts'

const LH = 19

export function CodeBlock({ spec, highlight, onHighlight }) {
  const n = spec.lines.length
  const top = 80
  const boxH = n * LH + 14
  const sel = spec.lines[highlight ?? 0]
  return (
    <g>
      <rect x="262" y={top} width="436" height={boxH} rx="10" fill="#1F1913" />
      <rect x="626" y={top + 6} width="64" height="18" rx="9" fill="#3A3027" />
      <T x={658} y={top + 19} cls="t12 mono" textAnchor="middle" style={{ fill: '#CDBFA9', fontSize: 11 }}>{spec.language}</T>
      {spec.lines.map((l, i) => {
        const y = top + 8 + i * LH
        const on = i === (highlight ?? 0)
        return (
          <Pick key={i} i={i} label={`Baris ${i + 1}`} onPick={onHighlight}>
            <rect x="266" y={y} width="428" height={LH - 1} rx="4" fill={on ? '#4A3A1C' : 'transparent'} />
            <T x={286} y={y + 13} cls="t12 mono" textAnchor="end" style={{ fill: '#857A6C' }}>{i + 1}</T>
            <T x={298} y={y + 13} cls="t12 mono" xmlSpace="preserve" style={{ fill: on ? '#FFE19A' : '#F7EFE2' }}>
              {l.code}
            </T>
          </Pick>
        )
      })}
      <DetailPanel
        y={Math.max(top + boxH + 8, 270)}
        h={48}
        text={sel?.note ?? 'Klik baris kode untuk melihat penjelasannya.'}
        fill="#FCE7B8"
        maxChars={58}
        lineHeight={18}
      />
    </g>
  )
}
