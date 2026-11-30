// Rantai proses melingkar 4 tahap (mis. siklus air) + meter yang dikendalikan penggeser.
import { INK } from '../characters'
import { fitLabel, T, WrappedText } from '../Text'
import { Slider } from './Slider'

const POS = [[340, 118], [620, 118], [620, 178], [340, 178]]
const W = 140, H = 38
const ARROWS = [[412, 118, 548, 118], [620, 138, 620, 158], [548, 178, 412, 178], [340, 158, 340, 138]]

export function FlowChain({ spec, slider, onSlider, highlight, onHighlight }) {
  const { min, max } = spec.slider
  const r = (slider - min) / (max - min)
  const level = r < 0.34 ? 'rendah' : r < 0.67 ? 'sedang' : 'tinggi'
  const particles = Math.round(1 + r * 6)
  const sel = spec.steps[highlight ?? 0]
  const unit = spec.slider.unit ?? ''

  return (
    <g>
      {ARROWS.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="2.5" markerEnd="url(#arr)" />
      ))}
      <rect x="262" y="200" width="436" height="58" rx="12" fill="#D5ECEF" />
      <WrappedText x={278} y={223} text={sel.detail} maxChars={56} lineHeight={20} />
      {spec.steps.map((st, i) => (
        <g
          key={i}
          className="click"
          role="button"
          tabIndex={0}
          aria-label={st.label}
          onClick={() => onHighlight(i)}
          onKeyDown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && onHighlight(i)}
        >
          <rect x={POS[i][0] - W / 2} y={POS[i][1] - H / 2} width={W} height={H} rx="19" fill={i === (highlight ?? 0) ? '#F2B134' : '#fff'} stroke={INK} strokeWidth="2.5" />
          <T x={POS[i][0]} y={POS[i][1] + 5} cls="t14 b" textAnchor="middle">{`${i + 1}. ${st.label}`}</T>
        </g>
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <circle
          key={i}
          cx={300 + i * 13}
          cy="106"
          r="4.5"
          fill="#8BC6E8"
          className="rise"
          style={{ animationDelay: `${i * 0.3}s`, opacity: 0, display: i < particles ? undefined : 'none' }}
        />
      ))}
      <T x={262} y={284} cls="t14 b">{spec.meter}</T>
      <rect x="420" y="271" width="200" height="14" rx="7" fill="#EFE6D3" />
      <rect x="420" y="271" width={Math.max(10, 200 * r)} height="14" rx="7" fill="#E0684B" />
      <T x={632} y={284} cls="t14 mono b">{level}</T>
      <T x={262} y={314} cls="t14 b">{fitLabel(spec.slider.label)}</T>
      <T x={700} y={316} cls="t16 mono b" textAnchor="end">{`${Math.round(slider)}${unit ? ' ' + unit : ''}`}</T>
      <Slider x1={336} x2={640} y={310} min={min} max={max} value={slider} onChange={onSlider} color="#E0684B" label={spec.slider.label} />
    </g>
  )
}
