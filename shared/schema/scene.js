// Skema zod untuk JSON scene (CLAUDE.md bagian 5).
//
// JSON ini adalah keluaran panggilan Claude "Scene". Pemutar hanya menerima
// scene yang lolos `parseScene`. Selain bentuk data, skema juga memeriksa
// referensi silang (id pembicara, indeks sorotan, rentang penggeser, jawaban kuis)
// agar kesalahan AI tertangkap sebelum diputar, bukan saat diputar.
import { z } from 'zod'
import { CURVE_KINDS } from '../compute.js'
import {
  BACKGROUND_NAMES, EXPRESSIONS, HAIR_STYLES, HATS, ITEMS,
  PROP_NAMES, STAGE_H, STAGE_W, MASCOT_ID,
} from '../catalog.js'

z.config(z.locales.id())

// ---------- Primitif ----------
const hex = z.string().regex(/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, { error: 'Warna harus heksadesimal, mis. #2B2118' })
const stageX = z.number().min(0).max(STAGE_W)
const stageY = z.number().min(0).max(STAGE_H)
const scale = z.number().positive().max(4)
const shortText = (max) => z.string().trim().min(1).max(max)

export const expressionSchema = z.enum(EXPRESSIONS)

// ---------- Properti & tokoh ----------
export const propSchema = z.object({
  asset: z.enum(PROP_NAMES),
  x: z.number().min(-200).max(STAGE_W + 200),
  y: stageY,
  scale: scale.optional(),
})

export const figureSchema = z.object({
  skin: hex,
  hair: z.object({ style: z.enum(HAIR_STYLES), color: hex }),
  hat: z.enum(HATS).default('none'),
  top: hex,
  bottom: hex,
  vest: z.boolean().optional(),
  labcoat: z.boolean().optional(),
  item: z.enum(ITEMS).default('none'),
})

export const extraSchema = z.object({
  id: z.string().regex(/^[a-z][a-z0-9_-]{0,23}$/, { error: 'id harus huruf kecil tanpa spasi, mis. "dina"' }),
  name: shortText(24),
  x: stageX,
  y: stageY,
  scale: scale.default(1.18),
  expr: expressionSchema.default('neutral'),
  tag: hex.default('#8DB7E8'),
  fig: figureSchema,
})

// ---------- Papan tulis ----------
const sliderSchema = z
  .object({
    label: shortText(20),
    min: z.number(),
    max: z.number(),
    start: z.number(),
    unit: z.string().max(8).optional(),
  })
  .refine((s) => s.min < s.max, { error: 'slider.min harus lebih kecil dari slider.max' })
  .refine((s) => s.start >= s.min && s.start <= s.max, { error: 'slider.start harus di antara min dan max', path: ['start'] })

/** Kurva dihitung oleh kode (shared/compute.js); AI hanya memilih jenis & parameter. */
const curveSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('abrams'), A: z.number().positive(), B: z.number().gt(1) }),
  z.object({ kind: z.literal('linear'), m: z.number(), c: z.number() }),
  z.object({ kind: z.literal('exp'), A: z.number(), k: z.number() }),
])
if (curveSchema.options.length !== CURVE_KINDS.length) {
  throw new Error('curveSchema tidak sinkron dengan CURVES di shared/compute.js')
}

const axisSchema = z
  .object({
    min: z.number(),
    max: z.number(),
    label: shortText(30),
    step: z.number().positive().optional(),
    unit: z.string().max(8).optional(),
  })
  .refine((a) => a.min < a.max, { error: 'sumbu: min harus lebih kecil dari max' })
  .refine((a) => !a.step || (a.max - a.min) / a.step <= 12, { error: 'sumbu: terlalu banyak titik (maks. 12)', path: ['step'] })

const boardBase = {
  title: shortText(48),
  note: z.string().max(70).optional(),
}

export const lineChartSchema = z.object({
  type: z.literal('LineChart'),
  ...boardBase,
  f: curveSchema,
  x: axisSchema,
  y: axisSchema,
  zones: z
    .array(z.object({ from: z.number(), to: z.number(), label: shortText(14), color: hex }))
    .min(1)
    .max(4),
  slider: sliderSchema,
})

export const timelineSchema = z.object({
  type: z.literal('Timeline'),
  ...boardBase,
  events: z
    .array(z.object({ year: shortText(8), label: shortText(16), detail: shortText(150) }))
    .min(2)
    .max(4),
})

export const flowChainSchema = z.object({
  type: z.literal('FlowChain'),
  ...boardBase,
  // Tata letak saat ini adalah lingkaran 4 kotak.
  steps: z.array(z.object({ label: shortText(14), detail: shortText(110) })).length(4),
  meter: shortText(20),
  slider: sliderSchema,
})

export const boardSchema = z.discriminatedUnion('type', [lineChartSchema, timelineSchema, flowChainSchema])

// ---------- Dialog & aksi ----------
export const actionSchema = z.discriminatedUnion('op', [
  z.object({ op: z.literal('showBoard') }),
  z.object({ op: z.literal('point') }),
  z.object({ op: z.literal('rest') }),
  z.object({ op: z.literal('hop') }),
  z.object({ op: z.literal('setSlider'), to: z.number() }),
  z.object({ op: z.literal('highlight'), i: z.number().int().min(0) }),
])

export const lineSchema = z.object({
  who: z.string().min(1),
  expr: expressionSchema,
  /** Ekspresi lawan bicara (maskot ↔ tokoh tambahan pertama). */
  other: expressionSchema.optional(),
  text: shortText(240),
  act: z.array(actionSchema).max(6).optional(),
})

export const quizSchema = z.object({
  q: shortText(160),
  opts: z.array(shortText(80)).min(2).max(5),
  ans: z.number().int().min(0),
  ok: shortText(240),
  no: shortText(240),
})

// ---------- Scene ----------
export const sceneSchema = z
  .object({
    // Metadata tampilan (opsional; diisi aplikasi, bukan wajib dari AI).
    key: z.string().optional(),
    tab: z.string().max(24).optional(),
    sub: z.string().max(40).optional(),
    source: z.string().max(80).optional(),

    background: z.enum(BACKGROUND_NAMES),
    props: z.array(propSchema).max(16).default([]),
    extras: z.array(extraSchema).min(1).max(2),
    board: boardSchema,
    lines: z.array(lineSchema).min(1).max(20),
    explore: shortText(200),
    /** Kuis opsional; ditampilkan di bagian Kuis halaman, bukan di dalam pemutar. */
    quiz: quizSchema.optional(),
  })
  .superRefine((s, ctx) => {
    const issue = (path, message) => ctx.addIssue({ code: 'custom', path, message })

    // Id tokoh unik dan tidak memakai id maskot.
    const ids = new Set([MASCOT_ID])
    s.extras.forEach((x, i) => {
      if (ids.has(x.id)) issue(['extras', i, 'id'], `id "${x.id}" sudah dipakai`)
      ids.add(x.id)
    })

    // Jumlah item yang bisa disorot di papan.
    const b = s.board
    const highlightCount = b.type === 'Timeline' ? b.events.length : b.type === 'FlowChain' ? b.steps.length : 0
    const slider = 'slider' in b ? b.slider : null

    if (b.type === 'LineChart') {
      b.zones.forEach((z, i) => {
        if (z.from >= z.to) issue(['board', 'zones', i], 'zona: from harus lebih kecil dari to')
        if (z.from < b.x.min || z.to > b.x.max) issue(['board', 'zones', i], 'zona harus berada di dalam rentang sumbu x')
      })
      if (b.slider.min < b.x.min || b.slider.max > b.x.max) issue(['board', 'slider'], 'rentang penggeser harus di dalam rentang sumbu x')
    }

    s.lines.forEach((l, li) => {
      if (!ids.has(l.who)) issue(['lines', li, 'who'], `pembicara "${l.who}" tidak dikenal (pilihan: ${[...ids].join(', ')})`)
      l.act?.forEach((a, ai) => {
        const path = ['lines', li, 'act', ai]
        if (a.op === 'highlight' && a.i >= highlightCount) {
          issue(path, highlightCount ? `highlight.i harus < ${highlightCount}` : `papan ${b.type} tidak mendukung highlight`)
        }
        if (a.op === 'setSlider') {
          if (!slider) issue(path, `papan ${b.type} tidak punya penggeser`)
          else if (a.to < slider.min || a.to > slider.max) issue(path, `setSlider.to harus di antara ${slider.min} dan ${slider.max}`)
        }
      })
    })

    if (s.quiz && s.quiz.ans >= s.quiz.opts.length) issue(['quiz', 'ans'], `ans harus < ${s.quiz.opts.length} (jumlah opsi)`)
  })

/**
 * Memvalidasi data mentah (objek atau string JSON).
 * @returns {{ok: true, scene: object} | {ok: false, errors: string[]}}
 */
export function parseScene(input) {
  let data = input
  if (typeof input === 'string') {
    try {
      data = JSON.parse(input)
    } catch (e) {
      return { ok: false, errors: [`JSON tidak valid: ${e.message}`] }
    }
  }
  const r = sceneSchema.safeParse(data)
  if (r.success) return { ok: true, scene: r.data }
  return {
    ok: false,
    errors: r.error.issues.map((i) => `${i.path.length ? i.path.join('.') : '(akar)'}: ${i.message}`),
  }
}
