// Pemutar MATERI: memutar semua scene berurutan dengan transisi dari storyboard.
// Scene bisa masih dibuat (null), gagal ({error}), atau siap (objek scene).
import { useEffect, useMemo, useState } from 'react'
import { MASCOT_ID } from '../library'
import { Player } from './Player'
import { checkCloudVoice, loadVoiceSettings, makeVoiceMap, saveVoiceSettings, SPEECH_SUPPORTED, useIndonesianVoices } from './speech'

function Waiting({ title, children }) {
  return (
    <div className="overflow-hidden rounded-[18px] bg-frame shadow-[0_18px_40px_-20px_rgba(43,33,24,.5)]">
      <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-paper p-6 text-center">
        <span className="text-sm font-semibold text-muted">{title}</span>
        {children}
      </div>
      <div className="h-[170px] bg-frame" />
    </div>
  )
}

/**
 * @param {object} p
 * @param {object} p.storyboard
 * @param {Array<object|null|{error: string}>} p.scenes
 * @param {number} p.index            scene yang sedang dibuka
 * @param {Function} p.onIndex        pindah scene
 * @param {Function} p.onRetry        coba buat ulang scene yang gagal
 * @param {Function} p.onFinished     dipanggil setelah scene terakhir selesai
 * @param {object|null} [p.prerecorded] audio materi demo yang sudah dibuat
 */
export function LessonPlayer({ storyboard, scenes, index, onIndex, onRetry, onFinished, prerecorded = null }) {
  const [speed, setSpeed] = useState(1)
  const [autoPlay, setAutoPlay] = useState(false)
  const [enter, setEnter] = useState(null)

  // Suara dialog (Web Speech). Tokoh tetap sepanjang materi → peta suara dari storyboard.cast.
  const voices = useIndonesianVoices()
  const [voiceSettings, setVoiceSettings] = useState(loadVoiceSettings)
  const updateVoice = (patch) =>
    setVoiceSettings((s) => {
      const next = { ...s, ...patch }
      saveVoiceSettings(next)
      return next
    })
  // ElevenLabs (lewat backend) dipakai bila tersedia & pengguna tidak memilih suara browser.
  const [cloudOk, setCloudOk] = useState(false)
  useEffect(() => {
    checkCloudVoice().then(setCloudOk)
  }, [])
  const cloud = cloudOk && !voiceSettings.preferred
  const voiceMap = useMemo(
    () => makeVoiceMap(voices, voiceSettings.preferred, storyboard.cast, MASCOT_ID, cloudOk || !!prerecorded),
    [voices, voiceSettings.preferred, storyboard.cast, cloudOk, prerecorded],
  )
  const voice = {
    supported: SPEECH_SUPPORTED,
    voices,
    cloud,
    cloudAvailable: cloudOk,
    available: voices.length > 0 || cloudOk || !!prerecorded,
    // Audio demo yang sudah dibuat (peta "peran|teks" → URL); null untuk unggahan asli.
    prerecorded,
    onCloudFail: () => setCloudOk(false),
    enabled: voiceSettings.enabled && !!voiceMap,
    map: voiceMap,
    preferred: voiceSettings.preferred,
    onToggle: () => updateVoice({ enabled: !voiceSettings.enabled }),
    onPreferred: (name) => updateVoice({ preferred: name }),
  }

  const n = storyboard.scenes.length
  const plan = storyboard.scenes[index]
  const scene = scenes[index]
  const label = `Scene ${index + 1}/${n}`
  const isLast = index === n - 1

  const goNext = () => {
    if (isLast) return onFinished?.()
    setEnter(plan.transitionToNext ?? 'fade')
    setAutoPlay(true)
    onIndex(index + 1)
  }

  if (!scene) {
    return (
      <Waiting title={label}>
        <span className="text-[clamp(18px,3vw,28px)] font-extrabold">{plan.title}</span>
        <span className="flex items-center gap-2 text-sm text-muted">
          <span className="h-3 w-3 animate-spin rounded-full border-2 border-muted border-t-transparent" aria-hidden="true" />
          Profesor Juna sedang menyiapkan scene ini…
        </span>
      </Waiting>
    )
  }

  if (scene.error) {
    return (
      <Waiting title={label}>
        <span className="text-[clamp(18px,3vw,28px)] font-extrabold">{plan.title}</span>
        <span className="max-w-md text-sm text-muted">Scene ini gagal dibuat: {scene.error}</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => onRetry(index)} className="rounded-xl bg-ink px-4 py-2 text-sm font-bold text-white">
            Coba lagi
          </button>
          {!isLast && (
            <button type="button" onClick={goNext} className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-bold">
              Lewati ▶
            </button>
          )}
        </div>
      </Waiting>
    )
  }

  return (
    <Player
      key={`${index}`}
      scene={scene}
      autoPlay={autoPlay}
      enter={enter}
      speed={speed}
      onSpeed={setSpeed}
      label={`${label} · ${plan.title}`}
      nextLabel={isLast ? 'Selesai ✓' : 'Scene berikutnya ▶'}
      onComplete={goNext}
      voice={voice}
      onPrev={
        index > 0
          ? () => {
              setEnter('fade')
              setAutoPlay(true)
              onIndex(index - 1)
            }
          : undefined
      }
    />
  )
}
