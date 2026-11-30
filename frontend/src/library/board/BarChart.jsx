// Grafik batang dari data materi (2–6 batang). Klik batang untuk keterangannya.
import { fitLabel, T } from '../Text'
import { DetailPanel, INK, Pick } from './parts'

const X0 = 300, X1 = 690, BASE = 244, TOP = 104

/** Batas atas sumbu yang "rapi" (1, 2, 2.5, 5, 10 × 10^n) dan ≥ v. */
function niceMax(v) {
  if (v <= 0) return 1
  const mag = Math.pow(10, Math.floor(Math.log10(v)))
  return [1, 2, 2.5, 5, 10].map((k) => k * mag).find((m) => m >= v)
}

const fmt = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(Math.abs(v) < 10 ? 1 : 0))

export function BarChart({ spec, highlight, onHighlight }) {
  const n = spec.bars.length
  const max = niceMax(Math.max(...spec.bars.map((b) => b.value)))
  const slot = (X1 - X0) / n
  const bw = Math.min(56, slot - 16)
  const unit = spec.unit ? ` ${spec.unit}` : ''
  const sel = highlight == null ? null : spec.bars[highlight]
  return (
    <g>
      <line x1={X0} y1={BASE} x2={X1} y2={BASE} stroke={INK} strokeWidth="2" />
      <line x1={X0} y1={TOP - 8} x2={X0} y2={BASE} stroke={INK} strokeWidth="2" />
      <T x={X0 - 8} y={BASE + 4} cls="t12 mono muted" textAnchor="end">0</T>
      <T x={X0 - 8} y={TOP + 4} cls="t12 mono muted" textAnchor="end">{fmt(max)}</T>
      <line x1={X0} y1={TOP} x2={X1} y2={TOP} stroke="#E4DACA" strokeDasharray="4 4" />
      {spec.bars.map((b, i) => {
        const h = ((BASE - TOP) * b.value) / max
        const cx = X0 + slot * (i + 0.5)
        const on = i === highlight
        return (
          <Pick key={i} i={i} label={`${b.label}: ${fmt(b.value)}${unit}`} onPick={onHighlight}>
            <rect x={cx - slot / 2} y={TOP - 12} width={slot} height={BASE - TOP + 40} fill="transparent" />
            <rect x={cx - bw / 2} y={BASE - h} width={bw} height={Math.max(2, h)} rx="4" fill={on ? '#F2B134' : '#2A7F8E'} stroke={INK} strokeWidth={on ? 2.5 : 1.5} />
            <T x={cx} y={BASE - h - 7} cls="t12 mono b" textAnchor="middle">{fmt(b.value)}</T>
            <T x={cx} y={BASE + 18} cls="t12" textAnchor="middle">{fitLabel(b.label, 12)}</T>
          </Pick>
        )
      })}
      <DetailPanel
        y={274}
        h={44}
        text={sel ? `${sel.label}: ${fmt(sel.value)}${unit}${sel.detail ? ` — ${sel.detail}` : ''}` : 'Klik batang untuk melihat keterangannya.'}
        maxChars={60}
        lineHeight={17}
      />
    </g>
  )
}
