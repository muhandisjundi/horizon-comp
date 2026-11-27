import { useRef } from 'react'
import { clamp, svgPoint } from '../../lib/svg'

/**
 * Penggeser SVG terkendali (controlled). Nilai dipegang oleh pemilik
 * (pemutar), komponen ini hanya menggambar dan melaporkan perubahan.
 */
export function Slider({ x1, x2, y, min, max, value, onChange, color = '#2A7F8E', label }) {
  const dragging = useRef(false)
  const x = x1 + ((clamp(value, min, max) - min) / (max - min)) * (x2 - x1)

  const fromEvent = (e) => {
    const p = svgPoint(e.currentTarget.ownerSVGElement, e)
    onChange(clamp(min + ((p.x - x1) / (x2 - x1)) * (max - min), min, max))
  }

  const onKeyDown = (e) => {
    const step = (max - min) / 50
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange(clamp(value + step, min, max))
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange(clamp(value - step, min, max))
    else return
    e.preventDefault()
  }

  return (
    <g className="click">
      <line x1={x1} y1={y} x2={x2} y2={y} stroke="#E4DACA" strokeWidth="8" strokeLinecap="round" />
      <line x1={x1} y1={y} x2={x} y2={y} stroke={color} strokeWidth="8" strokeLinecap="round" />
      <circle cx={x} cy={y} r="13" fill="#fff" stroke={color} strokeWidth="4" />
      <rect
        x={x1 - 16}
        y={y - 22}
        width={x2 - x1 + 32}
        height="44"
        fill="transparent"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={Number(value.toFixed(2))}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          dragging.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          fromEvent(e)
        }}
        onPointerMove={(e) => dragging.current && fromEvent(e)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      />
    </g>
  )
}
