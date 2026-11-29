// Pemutar scene: membaca satu JSON scene yang SUDAH tervalidasi (parseScene)
// lalu menjalankan dialog → eksplorasi → kuis di atas <Stage/>.
//
// Remount komponen ini (prop `key`) untuk berganti scene; semua keadaan lokal.
import { useCallback, useEffect, useRef, useState } from 'react'
import { ARM_POINT, ARM_REST, boardInitialState, MASCOT_ID, MASCOT_NAME, MASCOT_TAG } from '../library'
import { ProgressBar } from './ProgressBar'
import { Stage } from './Stage'
import { useAnimatedNumber } from './useAnimatedNumber'

const SPEEDS = [1, 1.5, 2, 0.75]

/** Lama tampil satu baris dialog (ms) sebelum TTS tersedia. */
const lineDuration = (text) => Math.max(2800, text.length * 58)

const PlayIcon = () => (
  <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><path d="M1 0L14 8L1 16z" fill="currentColor" /></svg>
)
const PauseIcon = () => (
  <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
    <rect x="1" width="4" height="16" fill="currentColor" />
    <rect x="9" width="4" height="16" fill="currentColor" />
  </svg>
)

export function Player({ scene, autoPlay = false, onStart, onLineChange, next }) {
  const { lines, extras, quiz } = scene
  const init = boardInitialState(scene.board)

  const initialExprs = useCallback(
    () => Object.fromEntries([[MASCOT_ID, 'happy'], ...extras.map((x) => [x.id, x.expr])]),
    [extras],
  )
  const otherOf = (id) => (id === MASCOT_ID ? extras[0].id : MASCOT_ID)
  const withLine = (e, l) => ({ ...e, [l.who]: l.expr, ...(l.other ? { [otherOf(l.who)]: l.other } : {}) })

  // ---------- Keadaan ----------
  const [started, setStarted] = useState(false)
  const [phase, setPhase] = useState('idle') // idle | lines | explore | quiz | done
  const [idx, setIdx] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [exprs, setExprs] = useState(initialExprs)
  const [boardVisible, setBoardVisible] = useState(false)
  const [pointing, setPointing] = useState(false)
  const [armAngle, animArm] = useAnimatedNumber(ARM_REST)
  const [slider, animSlider] = useAnimatedNumber(init.slider)
  const [highlight, setHighlight] = useState(init.highlight)
  const [bursts, setBursts] = useState([])
  const [wrong, setWrong] = useState([])

  const clock = useRef({ elapsed: 0, dur: 1 })
  const mascotRef = useRef(null)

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
    setWrong([])
    return initialExprs()
  }

  const startLine = (i, baseExprs) => {
    const l = lines[i]
    clock.current = { elapsed: 0, dur: lineDuration(l.text) }
    setIdx(i)
    setPhase('lines')
    setExprs((prev) => withLine(baseExprs ?? prev, l))
    applyOps(l.act, false)
    onLineChange?.(i)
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
    setPhase('explore')
    setBoardVisible(true)
    onLineChange?.(null)
  }

  const begin = () => {
    setStarted(true)
    onStart?.()
    seek(0)
    setPlaying(true)
  }

  const answer = (k) => {
    if (k === quiz.ans) {
      setExprs(Object.fromEntries(Object.keys(exprs).map((id) => [id, 'happy'])))
      setBursts((b) => [...b, Date.now()])
      setTimeout(() => setBursts((b) => b.slice(1)), 1500)
      hop()
      setPhase('done')
    } else {
      setWrong((w) => [...w, k])
      setExprs(Object.fromEntries(Object.keys(exprs).map((id) => [id, id === MASCOT_ID ? 'think' : 'confused'])))
    }
  }

  const onSeekSegment = (i) => {
    if (!started) return
    if (i < lines.length) {
      seek(i)
      setPlaying(true)
    } else if (i === lines.length) explore()
    else setPhase('quiz')
  }

  // ---------- Jam pemutar ----------
  const tick = useRef(() => {})
  useEffect(() => {
    tick.current = (dt) => {
      if (!playing || phase !== 'lines') return
      clock.current.elapsed += dt * speed
      if (clock.current.elapsed >= clock.current.dur) {
        clock.current.elapsed = -Infinity // cegah pemicu ganda sebelum render berikutnya
        if (idx < lines.length - 1) startLine(idx + 1)
        else explore()
      }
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

  // Putar otomatis bila pengguna sudah mulai di scene sebelumnya.
  const beginRef = useRef(begin)
  useEffect(() => {
    beginRef.current = begin
  })
  useEffect(() => {
    if (autoPlay) beginRef.current()
  }, [autoPlay])

  const togglePlay = () => (started ? setPlaying((p) => !p) : begin())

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
  const title = scene.tab ?? scene.board.title
  const status =
    phase === 'lines' ? `dialog ${idx + 1} / ${lines.length}` : phase === 'explore' ? 'eksplorasi' : phase === 'quiz' || phase === 'done' ? 'kuis' : scene.sub ?? ''

  return (
    <div className="overflow-hidden rounded-[18px] bg-frame shadow-[0_18px_40px_-20px_rgba(43,33,24,.5)]">
      <div className="relative aspect-video overflow-hidden bg-[#EAF6FA]">
        <Stage
          ref={mascotRef}
          scene={scene}
          exprs={exprs}
          armAngle={armAngle}
          speaker={line?.who ?? null}
          talking={playing ? line?.who ?? null : null}
          paused={!playing}
          bursts={bursts}
          board={{
            visible: boardVisible,
            glow: pointing,
            slider,
            onSlider: (v) => animSlider(v, 0),
            highlight,
            onHighlight: setHighlight,
          }}
        />
        {!started && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-paper/90 p-5 text-center backdrop-blur-[3px]">
            <h2 className="m-0 text-[clamp(20px,3.6vw,34px)] font-extrabold">{scene.sub ?? scene.board.title}</h2>
            {scene.source && <p className="m-0 text-sm text-muted">Sumber: {scene.source}</p>}
            <button type="button" onClick={begin} className="rounded-2xl bg-ink px-6 py-3 text-[15px] font-bold text-white">
              Putar ▶
            </button>
          </div>
        )}
      </div>

      {/* Takarir / panel interaksi */}
      <div className="flex min-h-[112px] items-center bg-frame px-5 py-3.5 text-cream" aria-live="polite">
        {(phase === 'idle' || phase === 'lines') && (
          <div className="flex w-full items-start gap-3.5">
            <div className="mt-[3px] flex-none rounded-full px-2.5 py-1 text-xs font-extrabold text-ink" style={{ background: line ? tagOf(line.who) : MASCOT_TAG }}>
              {line ? nameOf(line.who) : MASCOT_NAME}
            </div>
            <p key={idx} className="m-0 animate-[capIn_.35s_ease-out] text-[clamp(15px,2vw,19px)] font-medium leading-normal">
              {line?.text ?? ' '}
            </p>
          </div>
        )}

        {phase === 'explore' && (
          <div className="flex w-full flex-wrap items-center justify-between gap-3">
            <p className="m-0 text-sm text-sand">⏸ {scene.explore}</p>
            <button type="button" onClick={() => setPhase('quiz')} className="rounded-[10px] border border-yolk bg-yolk px-3.5 py-2 text-sm font-semibold text-ink">
              Lanjutkan ▶
            </button>
          </div>
        )}

        {(phase === 'quiz' || phase === 'done') && (
          <div className="w-full">
            <p className="mb-2.5 mt-0 text-[clamp(15px,1.9vw,18px)] font-bold">{quiz.q}</p>
            <div className="flex flex-wrap gap-2">
              {quiz.opts.map((o, k) => {
                const isOk = phase === 'done' && k === quiz.ans
                const isNo = wrong.includes(k)
                return (
                  <button
                    key={k}
                    type="button"
                    disabled={phase === 'done' || isNo}
                    onClick={() => answer(k)}
                    className={`rounded-[10px] border px-3.5 py-2 text-left text-sm font-semibold text-cream disabled:cursor-default ${
                      isOk ? 'border-[#3E9A60] bg-[#245E3A]' : isNo ? 'border-[#A2473B] bg-[#5E2A24]' : 'border-[#5A4D3E] bg-frame2 hover:border-yolk'
                    }`}
                  >
                    {o}
                  </button>
                )
              })}
            </div>
            {phase === 'done' ? (
              <p className="mb-0 mt-2.5 text-sm leading-normal text-[#E9DCC6]">
                <b className="text-white">Benar! Kasus terpecahkan.</b> {quiz.ok}
                {next && (
                  <>
                    <br />
                    <button type="button" onClick={next.onClick} className="mt-2 rounded-[10px] border border-yolk bg-yolk px-3.5 py-2 text-sm font-semibold text-ink">
                      {next.label} ▶
                    </button>
                  </>
                )}
              </p>
            ) : (
              wrong.length > 0 && (
                <p className="mb-0 mt-2.5 text-sm leading-normal text-[#E9DCC6]">
                  <b className="text-white">Belum tepat.</b> {quiz.no}
                </p>
              )
            )}
          </div>
        )}
      </div>

      <ProgressBar lineCount={lines.length} idx={idx} phase={phase} clockRef={clock} onSeek={onSeekSegment} enabled={started} />

      <div className="flex items-center gap-2 bg-frame px-3.5 pb-3.5 pt-2.5 text-[#E9DCC6]">
        <button type="button" onClick={togglePlay} aria-label={playing ? 'Jeda' : 'Putar'} className="grid h-[38px] w-[38px] place-items-center rounded-full bg-yolk text-ink">
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button
          type="button"
          aria-label="Ulang"
          title="Ulang"
          onClick={() => {
            if (!started) return
            seek(0)
            setPlaying(true)
          }}
          className="grid h-[38px] w-[38px] place-items-center rounded-full bg-frame2 text-cream"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M2.5 8a5.5 5.5 0 1 0 1.8-4.1M2.5 2.5v3h3" />
          </svg>
        </button>
        <div className="flex-1 px-1.5 text-[13px] text-sand">
          <b className="text-white">{title}</b> · {status}
        </div>
        <button
          type="button"
          onClick={() => setSpeed((s) => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])}
          className="rounded-full border border-[#4A3E31] px-2.5 py-1.5 text-xs font-semibold text-cream"
          aria-label="Kecepatan putar"
        >
          {speed}×
        </button>
      </div>
    </div>
  )
}
