// Bilah kemajuan satu scene: satu segmen per baris dialog + satu segmen eksplorasi.
// Segmen aktif diisi lewat requestAnimationFrame dari jam pemutar (tanpa re-render).
import { useEffect, useRef } from 'react'

export function ProgressBar({ lineCount, idx, phase, clockRef, onSeek, enabled }) {
  const activeRef = useRef(null)

  useEffect(() => {
    if (phase !== 'lines') return
    let raf
    const loop = () => {
      const { elapsed, dur } = clockRef.current
      if (activeRef.current) activeRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, elapsed / dur))})`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [phase, idx, clockRef])

  const total = lineCount + 1
  const fill = (i) => (phase === 'explore' ? 1 : phase === 'lines' && i < idx ? 1 : 0)
  const labelOf = (i) => (i < lineCount ? `Dialog ${i + 1}` : 'Eksplorasi')

  return (
    <div className="flex gap-[3px] bg-frame px-5">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={labelOf(i)}
          title={labelOf(i)}
          disabled={!enabled}
          onClick={() => onSeek(i)}
          className="relative h-1.5 flex-1 cursor-pointer overflow-hidden rounded-sm bg-[#3A3027] disabled:cursor-default"
        >
          <i
            ref={phase === 'lines' && i === idx ? activeRef : undefined}
            className="absolute inset-0 origin-left bg-yolk"
            style={{ transform: `scaleX(${fill(i)})` }}
          />
        </button>
      ))}
    </div>
  )
}
