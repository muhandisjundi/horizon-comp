// POST /api/scene — Agent 2 "Animator": storyboard + nomor scene → JSON scene.
// Dipanggil frontend sekali per scene (scene 1 dulu, sisanya paralel).
//
// STATUS: kerangka. Menunggu skema storyboard dan skema scene di folder bersama.
import { HttpError, json, withApi } from '../lib/http.js'

const api = withApi(async (request) => {
  let body
  try {
    body = await request.json()
  } catch {
    throw new HttpError(400, 'Body harus JSON.')
  }
  if (!body || typeof body !== 'object' || !body.storyboard || !Number.isInteger(body.index)) {
    throw new HttpError(400, 'Body harus berisi { storyboard, index }.')
  }
  // TODO: jalankan agent Animator dengan runAgentModel(cfg.agents.animator, ...)
  return json({ error: 'Agent Animator belum diimplementasikan.' }, 501)
})

export const POST = api.handle
export const OPTIONS = api.OPTIONS
