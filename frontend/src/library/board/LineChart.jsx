// Grafik garis interaktif. Kurva dihitung dari `f` (lihat shared/compute.js);
// penggeser menggerakkan titik di sepanjang kurva.
import { useMemo } from 'react'
import { makeCurve } from '@horizon/shared/compute'
import { INK } from '../characters'
import { fitLabel, T } from '../Text'
import { Slider } from './Slider'

const X0 = 290, X1 = 690, Y0 = 262, Y1 = 124

/** Titik-titik sumbu dari min ke max dengan langkah tetap (tanpa galat float menumpuk). */
function ticks(min, max, step) {
  const n = Math.floor((max - min) / step + 1e-6)
  return Array.from({ length: n + 1 }, (_, i) => min + i * step)
}

export function LineChart({ spec, slider, onSlider }) {
  const { x, y, zones, f } = spec
  const curve = useMemo(() => makeCurve(f), [f])
  const mx = (v) => X0 + ((v - x.min) / (x.max - x.min)) * (X1 - X0)
  const my = (v) => Y0 - ((v - y.min) / (y.max - y.min)) * (Y0 - Y1)
  const xStep = x.step ?? 0.1
  const yStep = y.step ?? 10
  const xDigits = Math.max(0, -Math.floor(Math.log10(xStep) + 1e-9))

  let path = ''
  for (let i = 0; i <= 40; i++) {
    const t = x.min + ((x.max - x.min) * i) / 40
    path += (i ? 'L' : 'M') + mx(t) + ',' + my(curve(t))
  }

  const w = slider
  const v = curve(w)
  const zone = zones.find((z) => w >= z.from && w <= z.to) ?? zones[zones.length - 1]
  const unit = y.unit ? ` ${y.unit}` : ''

  return (
    <g>
      {zones.map((z, i) => (
        <g key={i}>
          <rect x={mx(z.from)} y={Y1} width={mx(z.to) - mx(z.from)} height={Y0 - Y1} fill={z.color} opacity=".6" />
          <T x={(mx(z.from) + mx(z.to)) / 2} y={Y1 + 16} cls="t12" textAnchor="middle">{z.label}</T>
        </g>
      ))}
      <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke={INK} strokeWidth="2" />
      <line x1={X0} y1={Y1} x2={X0} y2={Y0} stroke={INK} strokeWidth="2" />
      {ticks(x.min, x.max, xStep).map((t) => (
        <T key={t} x={mx(t)} y={Y0 + 18} cls="t12 mono muted" textAnchor="middle">{t.toFixed(xDigits)}</T>
      ))}
      {ticks(y.min, y.max, yStep).map((t) => (
        <T key={t} x={X0 - 8} y={my(t) + 4} cls="t12 mono muted" textAnchor="end">{String(Math.round(t * 100) / 100)}</T>
      ))}
      <T x={X1} y={Y0 + 36} cls="t12 muted" textAnchor="end">{x.label}</T>
      <T x={X0 - 8} y={Y1 - 8} cls="t12 muted">{y.label}</T>
      <path d={path} fill="none" stroke="#2A7F8E" strokeWidth="4" strokeLinecap="round" />
      <line x1={mx(w)} x2={mx(w)} y1={my(v)} y2={Y0} stroke={INK} strokeDasharray="4 4" strokeWidth="1.5" />
      <line x1={X0} x2={mx(w)} y1={my(v)} y2={my(v)} stroke={INK} strokeDasharray="4 4" strokeWidth="1.5" />
      <circle cx={mx(w)} cy={my(v)} r="9" fill="#F2B134" stroke={INK} strokeWidth="3" />
      <T x={480} y={100} cls="t16 mono b" textAnchor="middle">
        {`${spec.slider.label} ${w.toFixed(2)}  →  ${v.toFixed(1)}${unit}  (${zone?.label ?? ''})`}
      </T>
      <T x={262} y={310} cls="t14 b">{fitLabel(spec.slider.label)}</T>
      <T x={700} y={314} cls="t16 mono b" textAnchor="end">{w.toFixed(2)}</T>
      <Slider x1={336} x2={640} y={310} min={spec.slider.min} max={spec.slider.max} value={w} onChange={onSlider} label={spec.slider.label} />
    </g>
  )
}
