// Skema zod untuk STORYBOARD: keluaran Agent 1 "Sutradara" dan masukan Agent 2 "Animator".
//
// Storyboard merencanakan seluruh materi: ringkasan, tokoh (tetap sepanjang materi),
// dan 3–13 scene. Tiap scene hanya berisi rencana (garis besar dialog, jenis papan,
// ide interaksi); naskah lengkap dan detail papan ditulis Agent 2 per scene.
//
// Semua pilihan visual (latar, properti, jenis papan, transisi) dibatasi ke katalog,
// sehingga Agent 1 tidak bisa merencanakan sesuatu yang tidak bisa dirender.
import { z } from 'zod'
import {
  BACKGROUND_NAMES, BOARD_TYPES, LEVELS, MASCOT_ID, PROP_NAMES, SCENE_LIMITS, TRANSITIONS,
} from '../catalog.js'
import { figureSchema } from './scene.js'

z.config(z.locales.id())

const text = (max) => z.string().trim().min(1).max(max)
const hex = z.string().regex(/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, { error: 'Warna harus heksadesimal, mis. #2B2118' })

// ---------- Materi ----------
export const lessonInfoSchema = z.object({
  title: text(80),
  subject: text(40), // mapel/bidang, mis. "IPA", "Teknik Sipil"
  level: z.enum(LEVELS),
  summary: text(600),
  objectives: z.array(text(160)).min(1).max(5),
  keyConcepts: z.array(text(60)).min(1).max(10),
})

// ---------- Tokoh tambahan (tetap sepanjang materi) ----------
export const castMemberSchema = z.object({
  id: z.string().regex(/^[a-z][a-z0-9_-]{0,23}$/, { error: 'id harus huruf kecil tanpa spasi, mis. "dina"' }),
  name: text(24),
  /** Peran dalam cerita, mis. "siswi yang penasaran", "mandor proyek". */
  role: text(80),
  /** Penampilan ditetapkan sekali di sini agar sama di semua scene. */
  fig: figureSchema,
  tag: hex.default('#8DB7E8'),
})

// ---------- Rencana per scene ----------
export const quizPlanSchema = z.object({
  question: text(160),
  answer: text(80),
  distractors: z.array(text(80)).min(1).max(4),
})

export const scenePlanSchema = z.object({
  title: text(60),
  /** Konsep yang dijelaskan di scene ini. */
  concept: text(300),
  /** Halaman PDF sumber (mulai dari 1). */
  sourcePages: z.array(z.number().int().min(1)).max(20).default([]),
  background: z.enum(BACKGROUND_NAMES),
  props: z.array(z.enum(PROP_NAMES)).max(8).default([]),
  /** Id tokoh tambahan yang tampil (maskot selalu tampil). */
  cast: z.array(z.string()).min(1).max(2),
  /** Metafora/analogi yang dipakai untuk menjelaskan konsep, bila ada. */
  metaphor: z.string().max(200).optional(),
  board: z.object({
    type: z.enum(BOARD_TYPES),
    /** Apa yang divisualkan di papan, termasuk data/angka penting dari materi. */
    idea: text(400),
  }),
  /** Garis besar dialog per poin (bukan naskah penuh). */
  beats: z.array(text(200)).min(3).max(8),
  /** Ide eksplorasi untuk penonton (geser/klik di papan). */
  interaction: text(200),
  quiz: quizPlanSchema.optional(),
  /** Transisi ke scene berikutnya; wajib kecuali di scene terakhir. */
  transitionToNext: z.enum(TRANSITIONS).optional(),
})

// ---------- Storyboard ----------
export const storyboardSchema = z
  .object({
    lesson: lessonInfoSchema,
    cast: z.array(castMemberSchema).min(1).max(2),
    scenes: z.array(scenePlanSchema).min(SCENE_LIMITS.min).max(SCENE_LIMITS.max),
    /** Kuis penutup di akhir materi. */
    finalQuiz: z.array(quizPlanSchema).min(1).max(5),
  })
  .superRefine((s, ctx) => {
    const issue = (path, message) => ctx.addIssue({ code: 'custom', path, message })

    const ids = new Set()
    s.cast.forEach((c, i) => {
      if (c.id === MASCOT_ID) issue(['cast', i, 'id'], `id "${MASCOT_ID}" dipakai maskot`)
      else if (ids.has(c.id)) issue(['cast', i, 'id'], `id "${c.id}" sudah dipakai`)
      ids.add(c.id)
    })

    const last = s.scenes.length - 1
    s.scenes.forEach((sc, i) => {
      sc.cast.forEach((id, k) => {
        if (!ids.has(id)) issue(['scenes', i, 'cast', k], `tokoh "${id}" tidak ada di daftar cast (pilihan: ${[...ids].join(', ')})`)
      })
      if (i < last && !sc.transitionToNext) issue(['scenes', i, 'transitionToNext'], 'transisi ke scene berikutnya wajib diisi')
    })
  })

/**
 * Memvalidasi data mentah (objek atau string JSON).
 * @returns {{ok: true, storyboard: object} | {ok: false, errors: string[]}}
 */
export function parseStoryboard(input) {
  let data = input
  if (typeof input === 'string') {
    try {
      data = JSON.parse(input)
    } catch (e) {
      return { ok: false, errors: [`JSON tidak valid: ${e.message}`] }
    }
  }
  const r = storyboardSchema.safeParse(data)
  if (r.success) return { ok: true, storyboard: r.data }
  return {
    ok: false,
    errors: r.error.issues.map((i) => `${i.path.length ? i.path.join('.') : '(akar)'}: ${i.message}`),
  }
}
