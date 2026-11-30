// Registri latar: setiap file <name>.jsx di folder ini otomatis terdaftar dengan
// nama file sebagai nama latar. Deskripsinya ada di shared/assets.js.
import { BACKGROUND_NAMES } from '@horizon/shared/catalog'

const modules = import.meta.glob('./*.jsx', { eager: true })

export const BACKGROUNDS = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => [path.slice(2, -4), mod.default]),
)

if (import.meta.env.DEV) {
  const missing = BACKGROUND_NAMES.filter((n) => !BACKGROUNDS[n])
  if (missing.length) console.warn('[pustaka] latar terdaftar di shared/assets.js tapi filenya belum ada:', missing)
}
