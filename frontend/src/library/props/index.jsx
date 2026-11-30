// Registri properti: setiap file <name>.jsx di folder ini otomatis terdaftar dengan
// nama file sebagai nama properti. Deskripsinya ada di shared/assets.js.
import { PROP_NAMES } from '@horizon/shared/catalog'

const modules = import.meta.glob(['./*.jsx', '!./index.jsx'], { eager: true })

export const PROPS = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => [path.slice(2, -4), mod.default]),
)

if (import.meta.env.DEV) {
  const missing = PROP_NAMES.filter((n) => !PROPS[n])
  if (missing.length) console.warn('[pustaka] properti terdaftar di shared/assets.js tapi filenya belum ada:', missing)
}

/** Properti yang sudah diletakkan di panggung sesuai entri JSON `props`. */
export function PlacedProp({ asset, x, y, scale = 1 }) {
  const C = PROPS[asset]
  if (!C) return null
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <C />
    </g>
  )
}
