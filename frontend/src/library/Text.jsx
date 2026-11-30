import { wrapWords } from '../lib/svg'

/** Teks SVG dengan kelas gaya panggung (t12/t14/t16/t18, mono, b, muted). */
export function T({ x, y, cls = 't16', children, ...rest }) {
  return (
    <text x={x} y={y} className={cls} {...rest}>
      {children}
    </text>
  )
}

/** Teks SVG multi-baris, dibungkus per kata. */
export function WrappedText({ x, y, text, maxChars, lineHeight, cls = 't14' }) {
  return (
    <text x={x} y={y} className={cls}>
      {wrapWords(text, maxChars).map((l, i) => (
        <tspan key={i} x={x} dy={i ? lineHeight : 0}>
          {l}
        </tspan>
      ))}
    </text>
  )
}

/**
 * Memendekkan label di kiri penggeser papan tulis (ruangnya hanya ±8 huruf tebal),
 * agar tidak tertimpa penggeser bila AI menulis label panjang.
 */
export function fitLabel(label, max = 8) {
  const s = String(label ?? '').trim()
  return s.length <= max ? s : s.slice(0, max - 1).trimEnd() + '…'
}
