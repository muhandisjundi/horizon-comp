// Fungsi matematika untuk papan tulis. Angka di papan dihitung oleh kode ini,
// bukan ditulis oleh AI: AI hanya memilih `kind` dan parameternya.

export const CURVES = {
  /** Hukum Abrams: kuat tekan beton = A / B^(w/c). */
  abrams: ({ A, B }) => (w) => A / Math.pow(B, w),
  /** Garis lurus y = m·x + c. */
  linear: ({ m, c }) => (x) => m * x + c,
  /** Peluruhan/pertumbuhan eksponensial y = A·e^(k·x). */
  exp: ({ A, k }) => (x) => A * Math.exp(k * x),
}

export const CURVE_KINDS = Object.keys(CURVES)

/** Membuat fungsi kurva dari spesifikasi `{kind, ...params}`. */
export function makeCurve(f) {
  const make = CURVES[f.kind]
  if (!make) throw new Error(`Jenis kurva tidak dikenal: ${f.kind}`)
  return make(f)
}

/** Softmax yang stabil secara numerik (disiapkan untuk komponen attention). */
export function softmax(xs) {
  const m = Math.max(...xs)
  const ex = xs.map((x) => Math.exp(x - m))
  const s = ex.reduce((a, b) => a + b, 0)
  return ex.map((e) => e / s)
}
