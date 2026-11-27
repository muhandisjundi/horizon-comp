/** Easing ease-in-out kuadratik (sama dengan prototipe v3). */
export const easeInOutQuad = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2)

/**
 * Animasi nilai numerik dengan requestAnimationFrame.
 * @returns {() => void} fungsi untuk membatalkan animasi.
 */
export function tween(from, to, duration, onUpdate, onDone) {
  const t0 = performance.now()
  let raf = 0
  const step = (t) => {
    const k = Math.min(1, (t - t0) / duration)
    onUpdate(from + (to - from) * easeInOutQuad(k))
    if (k < 1) raf = requestAnimationFrame(step)
    else onDone?.()
  }
  raf = requestAnimationFrame(step)
  return () => cancelAnimationFrame(raf)
}

/** Memecah teks menjadi baris dengan panjang maksimum `maxChars` karakter. */
export function wrapWords(str, maxChars) {
  const lines = []
  let line = ''
  for (const w of String(str).split(/\s+/)) {
    if (!w) continue
    if ((line + ' ' + w).trim().length > maxChars && line) {
      lines.push(line)
      line = w
    } else line = (line + ' ' + w).trim()
  }
  if (line) lines.push(line)
  return lines
}

/** Konversi koordinat layar (event pointer) ke koordinat SVG. */
export function svgPoint(svg, e) {
  const pt = svg.createSVGPoint()
  pt.x = e.clientX
  pt.y = e.clientY
  return pt.matrixTransform(svg.getScreenCTM().inverse())
}

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
