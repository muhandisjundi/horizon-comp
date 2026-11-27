// Efek bintang saat jawaban kuis benar.
import { useEffect, useRef } from 'react'

const STAR = '0,-9 3,-3 9,-3 4,1 6,8 0,4 -6,8 -4,1 -9,-3 -3,-3'
const COLORS = ['#F2B134', '#2A7F8E', '#E0684B']

export function Burst({ x, y }) {
  const refs = useRef([])
  useEffect(() => {
    refs.current.forEach((s, k) => {
      if (!s) return
      const a = -Math.PI * (0.15 + (0.7 * k) / 11)
      const d = 70 + ((k * 37) % 60)
      s.animate(
        [
          { opacity: 1, transform: 'translate(0,0) scale(.4)' },
          { opacity: 1, transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(1)`, offset: 0.6 },
          { opacity: 0, transform: `translate(${Math.cos(a) * d * 1.15}px,${Math.sin(a) * d + 30}px) scale(.8)` },
        ],
        { duration: 1400, fill: 'forwards', easing: 'ease-out' },
      )
    })
  }, [])
  return (
    <g transform={`translate(${x},${y})`}>
      {Array.from({ length: 12 }, (_, k) => (
        <polygon key={k} ref={(el) => (refs.current[k] = el)} points={STAR} fill={COLORS[k % 3]} opacity="0" />
      ))}
    </g>
  )
}
