// Mockup layar ponsel dengan navigasi tab bawah (aplikasi mobile, UI).
// Klik tab (di ponsel atau di daftar kanan) untuk berpindah layar & membaca penjelasannya.
import { fitLabel, T } from '../Text'
import { DetailPanel, INK, Pick } from './parts'

const PX = 286, PY = 80, PW = 112, PH = 240

export function PhoneMockup({ spec, highlight, onHighlight }) {
  const n = spec.tabs.length
  const sel = highlight ?? 0
  const tab = spec.tabs[sel]
  const tabW = (PW - 16) / n
  return (
    <g>
      {/* ponsel */}
      <rect x={PX} y={PY} width={PW} height={PH} rx="16" fill={INK} stroke={INK} strokeWidth="2.5" />
      <rect x={PX + 8} y={PY + 12} width={PW - 16} height={PH - 24} rx="6" fill="#FFFDF8" />
      <rect x={PX + 8} y={PY + 12} width={PW - 16} height="26" rx="6" fill="#2A7F8E" />
      <rect x={PX + 8} y={PY + 30} width={PW - 16} height="8" fill="#2A7F8E" />
      <T x={PX + PW / 2} y={PY + 30} cls="t12 b" textAnchor="middle" style={{ fill: '#FFFDF8' }}>{fitLabel(tab.label, 12)}</T>
      {spec.items.map((it, k) => (
        <g key={k}>
          <rect x={PX + 14} y={PY + 46 + k * 34} width={PW - 28} height="26" rx="5" fill={['#D5ECEF', '#FCE7B8', '#FADBD2', '#E3F4E8'][k % 4]} />
          <T x={PX + 20} y={PY + 63 + k * 34} cls="t12" style={{ fontSize: 10 }}>{fitLabel(it, 15)}</T>
        </g>
      ))}
      <rect x={PX + 8} y={PY + PH - 44} width={PW - 16} height="32" fill="#EFE6D3" />
      {spec.tabs.map((t, i) => {
        const cx = PX + 8 + tabW * (i + 0.5)
        const on = i === sel
        return (
          <Pick key={i} i={i} label={`Tab ${t.label}`} onPick={onHighlight}>
            <rect x={cx - tabW / 2} y={PY + PH - 44} width={tabW} height="32" fill="transparent" />
            <circle cx={cx} cy={PY + PH - 34} r="5" fill={on ? '#2A7F8E' : '#B8BEC2'} />
            <T x={cx} y={PY + PH - 18} cls="t12 b" textAnchor="middle" style={{ fontSize: 8.5, fill: on ? '#2A7F8E' : '#857A6C' }}>
              {fitLabel(t.label, 8)}
            </T>
          </Pick>
        )
      })}
      <rect x={PX + PW / 2 - 10} y={PY + 4} width="20" height="4" rx="2" fill="#5A6572" />

      {/* daftar tab di kanan */}
      <T x={420} y={98} cls="t12 b muted">{spec.appTitle}</T>
      {spec.tabs.map((t, i) => {
        const on = i === sel
        return (
          <Pick key={i} i={i} label={t.label} onPick={onHighlight}>
            <rect x="420" y={108 + i * 36} width="278" height="30" rx="15" fill={on ? '#F2B134' : '#fff'} stroke={INK} strokeWidth={on ? 2.5 : 1.5} />
            <T x={440} y={128 + i * 36} cls="t14 b">{`${i + 1}. ${t.label}`}</T>
          </Pick>
        )
      })}
      <DetailPanel x={420} w={278} y={Math.max(116 + n * 36, 232)} h={86} text={tab.detail} maxChars={32} lineHeight={18} />
    </g>
  )
}
