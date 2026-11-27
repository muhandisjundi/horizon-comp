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
