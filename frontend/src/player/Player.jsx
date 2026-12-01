// Pemutar SATU scene: membaca JSON scene yang SUDAH tervalidasi (parseScene),
// lalu menjalankan dialog → eksplorasi di atas <Stage/>. Kuis tidak diputar di sini
// (ada di bagian Kuis halaman). Setelah eksplorasi, onComplete() dipanggil.
//
// Remount komponen ini (prop `key`) untuk berganti scene; semua keadaan lokal.
import { useCallback, useEffect, useRef, useState } from 'react'
import { ARM_POINT, ARM_REST, boardInitialState, MASCOT_ID, MASCOT_NAME, MASCOT_TAG } from '../library'
import { ProgressBar } from './ProgressBar'
import { audioKey, playAudioUrl, prefetchCloud, speak, speakCloud, stopSpeech } from './speech'
import { Stage } from './Stage'
import { useAnimatedNumber } from './useAnimatedNumber'

export const SPEEDS = [1, 1.5, 2, 0.75]

/** Lama tampil satu baris dialog (ms) sebelum TTS tersedia. */
const lineDuration = (text) => Math.max(2800, text.length * 58)

/** Animasi masuk scene sesuai transisi dari scene sebelumnya. */
const ENTER = {
  fade: [[{ opacity: 0 }, { opacity: 1 }], 600],
  pan: [[{ transform: 'translateX(60%)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], 700],
  zoom: [[{ transform: 'scale(1.25)', opacity: 0.3 }, { transform: 'none', opacity: 1 }], 700],
  walk: [[{ transform: 'translateX(-60%)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], 900],
}

const PlayIcon = () => (
  <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><path d="M1 0L14 8L1 16z" fill="currentColor" /></svg>
)
const PauseIcon = () => (
  <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
    <rect x="1" width="4" height="16" fill="currentColor" />
    <rect x="9" width="4" height="16" fill="currentColor" />
  </svg>
)

/**
 * @param {object} p
 * @param {object} p.scene
 * @param {boolean} [p.autoPlay]   langsung putar saat dipasang
 * @param {string} [p.enter]       jenis transisi masuk (cut/fade/pan/zoom/walk)
 * @param {number} p.speed         kecepatan (dipegang LessonPlayer agar tetap antar scene)
 * @param {Function} p.onSpeed
 * @param {Function} p.onComplete  dipanggil saat penonton menekan lanjut setelah eksplorasi
 * @param {string} p.label         mis. "Scene 2 / 7 · Penguapan"
 * @param {string} p.nextLabel     teks tombol lanjut
 * @param {Function} [p.onPrev]    ke scene sebelumnya (opsional)
 * @param {object} [p.voice]        suara dialog: {enabled, map, supported, voices, preferred, onToggle, onPreferred}
 */
export function Player({ scene, autoPlay = false, enter, speed, onSpeed, onComplete, label, nextLabel, onPrev, voice }) {
  const { lines, extras } = scene
  const init = boardInitialState(scene.board)

  const initialExprs = useCallback(
    () => Object.fromEntries([[MASCOT_ID, 'happy'], ...extras.map((x) => [x.id, x.expr])]),
    [extras],
  )
  const otherOf = (id) => (id === MASCOT_ID ? extras[0].id : MASCOT_ID)
  const withLine = (e, l) => ({ ...e, [l.who]: l.expr, ...(l.other ? { [otherOf(l.who)]: l.other } : {}) })

  // ---------- Keadaan ----------
  const [started, setStarted] = useState(false)
  const [phase, setPhase] = useState('idle') // idle | lines | explore
  const [idx, setIdx] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [exprs, setExprs] = useState(initialExprs)
  const [boardVisible, setBoardVisible] = useState(false)
  const [pointing, setPointing] = useState(false)
  const [armAngle, animArm] = useAnimatedNumber(ARM_REST)
  const [slider, animSlider] = useAnimatedNumber(init.slider)
  const [highlight, setHighlight] = useState(init.highlight)

  const clock = useRef({ elapsed: 0, dur: 1 })
  const mascotRef = useRef(null)
  const stageBoxRef = useRef(null)
  // true = sedang menunggu suara baris ini selesai (pindah baris dipicu oleh suara, bukan jam).
  const speaking = useRef(false)
  const advanceRef = useRef(() => {})

  /** Bacakan baris i bila suara aktif; selesai → lanjut ke baris berikutnya. */
  const speakLine = (i) => {
    const l = lines[i]
    const v = voice?.enabled ? voice.map?.[l.who] : null
    if (!v) {
      speaking.current = false
      return
    }
    speaking.current = true
    const done = () => {
      speaking.current = false
      advanceRef.current()
    }
    // Suara browser (cadangan); tanpa suara browser → biarkan jam biasa yang melanjutkan.
    const browser = () => {
      if (v.voice) speak(l.text, { ...v, rate: speed }, done)
      else speaking.current = false
    }
    // Materi demo: audio sudah dibuat sebelumnya → putar berkasnya, tanpa API.
    const pre = voice.prerecorded?.[audioKey(v.role, l.text)]
    if (pre) {
      playAudioUrl(pre, speed, done, browser)
      return
    }
    if (voice.cloud) {
      speakCloud(l.text, v.role, speed, done, () => {
        voice.onCloudFail?.() // kuota habis/gangguan → sisa materi pakai suara browser
        browser()
      })
      const next = lines[i + 1]
      if (next && voice.map[next.who]) prefetchCloud(next.text, voice.map[next.who].role)
    } else browser()
  }

  // ---------- Aksi ----------
  const hop = () =>
    mascotRef.current?.animate(
      [{ transform: 'translateY(0)' }, { transform: 'translateY(-34px)' }, { transform: 'translateY(0)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0)' }],
      { duration: 800, easing: 'ease-out' },
    )

  const point = (on, instant) => {
    setPointing(on)
    animArm(on ? ARM_POINT : ARM_REST, instant ? 0 : 380)
  }

  const applyOps = (ops = [], instant) => {
    for (const o of ops) {
      if (o.op === 'showBoard') setBoardVisible(true)
      else if (o.op === 'point') point(true, instant)
      else if (o.op === 'rest') point(false, instant)
      else if (o.op === 'setSlider') animSlider(o.to, instant ? 0 : 1800)
      else if (o.op === 'highlight') setHighlight(o.i)
      else if (o.op === 'hop' && !instant) hop()
    }
  }

  const resetState = () => {
    setBoardVisible(false)
    animSlider(init.slider, 0)
    setHighlight(init.highlight)
    point(false, true)
    return initialExprs()
  }

  const startLine = (i, baseExprs) => {
    const l = lines[i]
    clock.current = { elapsed: 0, dur: lineDuration(l.text) }
    setIdx(i)
    setPhase('lines')
    setExprs((prev) => withLine(baseExprs ?? prev, l))
    applyOps(l.act, false)
    speakLine(i)
  }

  /** Lompat ke baris i: ulang semua aksi sebelumnya secara instan. */
  const seek = (i) => {
    let e = resetState()
    for (let k = 0; k < i; k++) {
      e = withLine(e, lines[k])
      applyOps(lines[k].act, true)
    }
    startLine(i, e)
  }

  const explore = () => {
    stopSpeech()
    speaking.current = false
    setPhase('explore')
    setBoardVisible(true)
  }

  const begin = () => {
    setStarted(true)
    seek(0)
    setPlaying(true)
  }

  const onSeekSegment = (i) => {
    if (!started) return
    if (i < lines.length) {
      seek(i)
      setPlaying(true)
    } else explore()
  }

  // ---------- Jam pemutar ----------
  const tick = useRef(() => {})
  useEffect(() => {
    const advance = () => {
      if (idx < lines.length - 1) startLine(idx + 1)
      else explore()
    }
    advanceRef.current = advance
    tick.current = (dt) => {
      if (!playing || phase !== 'lines') return
      clock.current.elapsed += dt * speed
      if (speaking.current) {
        // Pindah baris menunggu suara selesai. Pengaman: bila browser tidak pernah
        // mengabarkan suara selesai, lanjutkan setelah jauh melewati perkiraan waktu.
        if (clock.current.elapsed < clock.current.dur * 2.5 + 3000) return
        stopSpeech()
        speaking.current = false
      } else if (clock.current.elapsed < clock.current.dur) return
      clock.current.elapsed = -Infinity // cegah pemicu ganda sebelum render berikutnya
      advance()
    }
  })
  useEffect(() => {
    let last = performance.now()
    let raf
    const loop = (t) => {
      tick.current(t - last)
      last = t
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Putar otomatis (mis. setelah pindah dari scene sebelumnya) + animasi transisi masuk.
  const beginRef = useRef(begin)
  useEffect(() => {
    beginRef.current = begin
  })
  useEffect(() => {
    const anim = ENTER[enter]
    if (anim && stageBoxRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stageBoxRef.current.animate(anim[0], { duration: anim[1], easing: 'ease-out' })
    }
    if (autoPlay) beginRef.current()
  }, [autoPlay, enter])

  const togglePlay = () => {
    if (!started) return begin()
    if (playing) {
      // Jeda: hentikan suara; saat lanjut, baris yang sama dibacakan ulang dari awal.
      stopSpeech()
      speaking.current = false
      setPlaying(false)
    } else {
      setPlaying(true)
      if (phase === 'lines') {
        clock.current.elapsed = 0
        speakLine(idx)
      }
    }
  }

  // Suara dimatikan di tengah baris → hentikan; jam biasa melanjutkan.
  useEffect(() => {
    if (!voice?.enabled) {
      stopSpeech()
      speaking.current = false
    }
  }, [voice?.enabled])

  // Berhenti bicara saat scene diganti / pemutar ditutup.
  useEffect(() => () => stopSpeech(), [])

  // Spasi = putar/jeda.
  const toggleRef = useRef(togglePlay)
  useEffect(() => {
    toggleRef.current = togglePlay
  })
  useEffect(() => {
    const onKey = (e) => {
      if (e.code !== 'Space' || e.target.closest('button, input, textarea, [role=slider], [role=button]')) return
      e.preventDefault()
      toggleRef.current()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  // ---------- Tampilan ----------
  const line = phase === 'lines' ? lines[idx] : null
  const nameOf = (id) => (id === MASCOT_ID ? MASCOT_NAME : extras.find((x) => x.id === id)?.name ?? id)
  const tagOf = (id) => (id === MASCOT_ID ? MASCOT_TAG : extras.find((x) => x.id === id)?.tag ?? MASCOT_TAG)
  const status = phase === 'lines' ? `dialog ${idx + 1}/${lines.length}` : phase === 'explore' ? 'eksplorasi' : 'siap diputar'

  return (
    <div className="overflow-hidden rounded-[18px] bg-frame shadow-[0_18px_40px_-20px_rgba(43,33,24,.5)]">
      <div className="relative aspect-video overflow-hidden bg-[#EAF6FA]">
        <div ref={stageBoxRef} className="absolute inset-0">
          <Stage
            ref={mascotRef}
            scene={scene}
            exprs={exprs}
            armAngle={armAngle}
            speaker={line?.who ?? null}
            talking={playing ? line?.who ?? null : null}
            paused={!playing}
            bursts={[]}
            board={{
              visible: boardVisible,
              glow: pointing,
              slider,
              onSlider: (v) => animSlider(v, 0),
              highlight,
              onHighlight: setHighlight,
            }}
          />
        </div>
        {!started && (
          <button
            type="button"
            onClick={begin}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-paper/80 p-5 text-center backdrop-blur-[2px]"
          >
            <span className="text-sm font-semibold text-muted">{label}</span>
            <span className="text-[clamp(18px,3.2vw,30px)] font-extrabold">{scene.sub ?? scene.board.title}</span>
            <span className="rounded-2xl bg-ink px-6 py-3 text-[15px] font-bold text-white">Putar ▶</span>
          </button>
        )}
      </div>

      {/* Takarir / panel eksplorasi */}
      <div className="flex min-h-[112px] items-center bg-frame px-5 py-3.5 text-cream" aria-live="polite">
        {phase !== 'explore' ? (
          <div className="flex w-full items-start gap-3.5">
            <div className="mt-[3px] flex-none rounded-full px-2.5 py-1 text-xs font-extrabold text-ink" style={{ background: line ? tagOf(line.who) : MASCOT_TAG }}>
              {line ? nameOf(line.who) : MASCOT_NAME}
            </div>
            <p key={idx} className="m-0 animate-[capIn_.35s_ease-out] text-[clamp(15px,2vw,19px)] font-medium leading-normal">
              {line?.text ?? ' '}
            </p>
          </div>
        ) : (
          <div className="flex w-full flex-wrap items-center justify-between gap-3">
            <p className="m-0 text-sm text-sand">⏸ {scene.explore}</p>
            <button type="button" onClick={onComplete} className="rounded-[10px] border border-yolk bg-yolk px-3.5 py-2 text-sm font-semibold text-ink">
              {nextLabel}
            </button>
          </div>
        )}
      </div>

      <ProgressBar lineCount={lines.length} idx={idx} phase={phase} clockRef={clock} onSeek={onSeekSegment} enabled={started} />

      <div className="flex items-center gap-2 bg-frame px-3.5 pb-3.5 pt-2.5 text-[#E9DCC6]">
        <button type="button" onClick={togglePlay} aria-label={playing ? 'Jeda' : 'Putar'} className="grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-yolk text-ink">
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button
          type="button"
          aria-label="Ulang scene"
          title="Ulang scene"
          onClick={() => {
            seek(0)
            setStarted(true)
            setPlaying(true)
          }}
          className="grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-frame2 text-cream"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M2.5 8a5.5 5.5 0 1 0 1.8-4.1M2.5 2.5v3h3" />
          </svg>
        </button>
        {onPrev && (
          <button type="button" onClick={onPrev} className="hidden rounded-full border border-[#4A3E31] px-2.5 py-1.5 text-xs font-semibold text-cream sm:block">
            ◀ Sebelumnya
          </button>
        )}
        <div className="min-w-0 flex-1 truncate px-1.5 text-[13px] text-sand">
          <b className="text-white">{label}</b> · {status}
        </div>
        {voice && (voice.voices.length > 1 || voice.cloudAvailable) && voice.enabled && (
          <select
            value={voice.preferred ?? ''}
            onChange={(e) => voice.onPreferred(e.target.value || null)}
            aria-label="Pilih suara Profesor Juna"
            title="Suara Profesor Juna"
            className="hidden max-w-[150px] flex-none rounded-full border border-[#4A3E31] bg-frame px-2 py-1.5 text-xs text-cream sm:block"
          >
            <option value="">{voice.cloudAvailable ? "ElevenLabs (natural)" : "Suara: otomatis"}</option>
            {voice.cloudAvailable && voice.voices.length > 0 && <option value="__browser">Suara browser: otomatis</option>}
            {voice.voices.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name.replace(/^Microsoft |^Google /, '').replace(/ Online \(Natural\).*| - Indonesian.*/, '')}
              </option>
            ))}
          </select>
        )}
        {voice && (voice.supported || voice.cloudAvailable) && (
          <button
            type="button"
            onClick={voice.onToggle}
            disabled={!voice.available}
            aria-label={voice.enabled ? 'Matikan suara' : 'Nyalakan suara'}
            title={!voice.available ? 'Browser ini belum punya suara bahasa Indonesia' : voice.enabled ? 'Matikan suara' : 'Nyalakan suara'}
            className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full border border-[#4A3E31] text-cream disabled:opacity-40"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor" />
              {voice.enabled && voice.available ? <path d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13.5 3.5a6.5 6.5 0 0 1 0 9" /> : <path d="M11 6l4 4M15 6l-4 4" />}
            </svg>
          </button>
        )}
        <button
          type="button"
          onClick={() => onSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])}
          className="flex-none rounded-full border border-[#4A3E31] px-2.5 py-1.5 text-xs font-semibold text-cream"
          aria-label="Kecepatan putar"
        >
          {speed}×
        </button>
      </div>
    </div>
  )
}
