// Bagian kecil yang dipakai bersama oleh komponen papan tulis.
import { WrappedText } from '../Text'

export const INK = '#2B2118'

/** Kotak penjelasan di bagian bawah papan (atau di kanan, lewat x & w). */
export function DetailPanel({ x = 262, y, w = 436, h, text, fill = '#D5ECEF', maxChars = 56, lineHeight = 19 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={fill} />
      <WrappedText x={x + 16} y={y + 22} text={text} maxChars={maxChars} lineHeight={lineHeight} />
    </g>
  )
}

/** Elemen yang bisa diklik / ditekan Enter untuk memilih item ke-i. */
export function Pick({ i, label, onPick, children }) {
  return (
    <g
      className="click"
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={() => onPick(i)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onPick(i)
        }
      }}
    >
      {children}
    </g>
  )
}
