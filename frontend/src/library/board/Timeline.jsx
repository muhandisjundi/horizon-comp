// Linimasa: 2–4 peristiwa, klik untuk membaca detail.
import { INK } from '../characters'
import { T, WrappedText } from '../Text'

const Y = 150

export function Timeline({ spec, highlight, onHighlight }) {
  const xs = spec.events.map((_, i) => 296 + i * 120)
  const sel = highlight == null ? null : spec.events[highlight]
  return (
    <g>
      <line x1={xs[0]} y1={Y} x2={xs[xs.length - 1]} y2={Y} stroke="#C9BBA3" strokeWidth="4" strokeLinecap="round" />
      <rect x="262" y="214" width="436" height="106" rx="12" fill="#FCE7B8" />
      <T x={280} y={240} cls="t16 b">{sel ? `${sel.year} · ${sel.label}` : 'Klik sebuah peristiwa'}</T>
      <WrappedText x={280} y={264} text={sel ? sel.detail : 'untuk membaca penjelasannya.'} maxChars={50} lineHeight={22} />
      {spec.events.map((e, i) => {
        const on = i === highlight
        return (
          <g
            key={i}
            className="click"
            role="button"
            tabIndex={0}
            aria-label={`${e.year} ${e.label}`}
            onClick={() => onHighlight(i)}
            onKeyDown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && onHighlight(i)}
          >
            <circle cx={xs[i]} cy={Y} r={on ? 19 : 15} fill={on ? '#F2B134' : '#fff'} stroke={INK} strokeWidth="3" />
            <T x={xs[i]} y={Y - 28} cls="t16 mono b" textAnchor="middle">{e.year}</T>
            <T x={xs[i]} y={Y + 40} cls="t14 b" textAnchor="middle">{e.label}</T>
            <rect x={xs[i] - 54} y={Y - 48} width="108" height="104" fill="transparent" />
          </g>
        )
      })}
    </g>
  )
}
