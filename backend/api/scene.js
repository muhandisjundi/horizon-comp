// POST /api/scene — Agent 2 "Animator": storyboard + nomor scene → JSON scene.
// Dipanggil frontend sekali per scene (scene 1 dulu, sisanya paralel).
// Body: { storyboard, index }  (index mulai 0)
import { parseStoryboard } from '@horizon/shared/schema/storyboard'
import { runAnimator } from '../agents/animator.js'
import { HttpError, json, withApi } from '../lib/http.js'

const api = withApi(async (request, cfg) => {
  let body
  try {
    body = await request.json()
  } catch {
    throw new HttpError(400, 'Body harus JSON.')
  }
  if (!body || typeof body !== 'object' || !Number.isInteger(body.index)) {
    throw new HttpError(400, 'Body harus berisi { storyboard, index }.')
  }
  // Storyboard dari klien divalidasi ulang: jangan percaya data dari luar.
  const sb = parseStoryboard(body.storyboard)
  if (!sb.ok) throw new HttpError(400, 'Storyboard tidak valid.', { errors: sb.errors.slice(0, 20) })
  if (body.index < 0 || body.index >= sb.storyboard.scenes.length) throw new HttpError(400, 'Nomor scene di luar jangkauan.')

  try {
    const out = await runAnimator({ storyboard: sb.storyboard, index: body.index, cfg })
    return json({ scene: out.scene, model: out.model, repaired: out.repaired })
  } catch (e) {
    console.error('[animator]', e.message, e.failures ?? e.issues ?? '')
    throw new HttpError(502, 'Gagal membuat scene. Coba lagi.')
  }
})

export const POST = api.handle
export const OPTIONS = api.OPTIONS
