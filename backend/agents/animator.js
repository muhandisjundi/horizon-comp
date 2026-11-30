// Agent 2 "Animator": storyboard + nomor scene → JSON scene yang siap diputar.
import { MASCOT_ID } from '@horizon/shared/catalog'
import { sceneSchema } from '@horizon/shared/schema/scene'
import { runAgentModel } from '../lib/llm/index.js'
import { ANIMATOR_SYSTEM } from '../prompts/animator.js'

/** Instruksi per permintaan: hanya nomor scene dan konteks tetangganya. */
function buildUserText(storyboard, index) {
  const scenes = storyboard.scenes
  const plan = scenes[index]
  const prev = scenes[index - 1]
  const next = scenes[index + 1]
  return [
    `Kerjakan SCENE ${index + 1} dari ${scenes.length}: "${plan.title}".`,
    prev ? `Scene sebelumnya: "${prev.title}" (penonton sudah memahami konsepnya).` : 'Ini scene PEMBUKA materi: buka dengan rasa penasaran.',
    next ? `Scene berikutnya: "${next.title}" — boleh diakhiri dengan pengantar singkat ke sana.` : 'Ini scene TERAKHIR: tutup dengan rangkuman singkat.',
    `Tokoh tambahan di scene ini: ${plan.cast.join(', ')}.`,
    '',
    'Rencana scene ini (dari storyboard):',
    JSON.stringify(plan, null, 2),
  ].join('\n')
}

/**
 * Menyamakan data tokoh dengan storyboard: nama, warna label, dan penampilan
 * selalu diambil dari "cast" agar tokoh terlihat sama di semua scene.
 */
function enforceCast(scene, storyboard) {
  const byId = new Map(storyboard.cast.map((c) => [c.id, c]))
  scene.extras = scene.extras.map((x) => {
    const c = byId.get(x.id)
    return c ? { ...x, name: c.name, tag: c.tag, fig: c.fig } : x
  })
  return scene
}

/**
 * @param {object} p
 * @param {object} p.storyboard  storyboard yang SUDAH lolos parseStoryboard
 * @param {number} p.index       nomor scene (mulai 0)
 * @param {object} p.cfg         hasil getConfig()
 * @returns {Promise<{scene: object, model: string, repaired: boolean, failures: string[], usage: object[]}>}
 */
export async function runAnimator({ storyboard, index, cfg }) {
  const plan = storyboard.scenes[index]
  if (!plan) throw new Error(`Scene ${index} tidak ada di storyboard`)

  const out = await runAgentModel(cfg.agents.animator, cfg.keys, {
    // Bagian 1: instruksi & katalog (sama untuk semua materi).
    // Bagian 2: storyboard (sama untuk semua scene materi ini). Keduanya di-cache.
    system: [ANIMATOR_SYSTEM, `# STORYBOARD MATERI\n${JSON.stringify(storyboard)}`],
    userText: buildUserText(storyboard, index),
    schema: sceneSchema,
    effort: 'medium',
  })

  const scene = enforceCast(out.data, storyboard)
  // Pastikan tokoh yang direncanakan memang muncul; maskot tidak masuk extras.
  scene.extras = scene.extras.filter((x) => x.id !== MASCOT_ID)
  Object.assign(scene, {
    key: `scene-${index + 1}`,
    tab: `Scene ${index + 1}`,
    sub: plan.title,
  })
  // Validasi ulang setelah penyesuaian di atas.
  const check = sceneSchema.safeParse(scene)
  if (!check.success) {
    const err = new Error('Scene tidak valid setelah penyesuaian tokoh')
    err.issues = check.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('\n')
    throw err
  }
  return { scene: check.data, model: `${out.ref.provider}:${out.ref.model}`, repaired: out.repaired, failures: out.failures, usage: out.usage }
}
