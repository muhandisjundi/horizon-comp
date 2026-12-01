// Halaman utama: unggah PDF → Agent 1 (storyboard) → Agent 2 (scene, scene 1 dulu)
// → pemutar materi, keterangan berkas, kuis opsional, dan rangkuman.
import { useEffect, useRef, useState } from 'react'
import { parseScene } from '@horizon/shared/schema/scene'
import { parseStoryboard } from '@horizon/shared/schema/storyboard'
import { Backdrop } from './components/Backdrop'
import { Brand } from './components/Brand'
import { DevLibrary } from './components/DevLibrary'
import { HeroPreview } from './components/HeroPreview'
import { LessonInfo } from './components/LessonInfo'
import { QuizSection } from './components/QuizSection'
import { SummarySection } from './components/SummarySection'
import { UploadCard } from './components/UploadCard'
import { requestScene, requestStoryboard } from './lib/api'
import { LessonPlayer } from './player/LessonPlayer'

export default function App() {
  // Halaman pratinjau pustaka aset, hanya saat pengembangan: /?pustaka
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('pustaka')) return <DevLibrary />
  return <Home />
}

function Home() {
  const [file, setFile] = useState(null) // {name, size}
  const [status, setStatus] = useState(null) // teks saat sedang membaca PDF
  const [error, setError] = useState(null)
  const [storyboard, setStoryboard] = useState(null)
  const [scenes, setScenes] = useState([]) // null = menyiapkan, {error} = gagal, objek = siap
  const [index, setIndex] = useState(0)
  const [prerecorded, setPrerecorded] = useState(null) // audio demo yang sudah dibuat (null = unggahan asli)
  const run = useRef(0) // nomor proses aktif; hasil dari proses lama diabaikan

  const setSceneAt = (id, i, value) => {
    if (run.current !== id) return
    setScenes((list) => list.map((s, k) => (k === i ? value : s)))
  }

  const loadScene = async (id, sb, i) => {
    try {
      setSceneAt(id, i, await requestScene(sb, i))
    } catch (e) {
      setSceneAt(id, i, { error: e.message })
    }
  }

  const start = async (pdf) => {
    const id = ++run.current
    setFile({ name: pdf.name, size: pdf.size })
    setPrerecorded(null)
    setError(null)
    setStoryboard(null)
    setStatus('Profesor Juna sedang membaca materimu…')
    let sb
    try {
      sb = await requestStoryboard(pdf)
    } catch (e) {
      if (run.current === id) {
        setStatus(null)
        setError(e.message)
      }
      return
    }
    if (run.current !== id) return
    setStatus(null)
    setStoryboard(sb)
    setScenes(sb.scenes.map(() => null))
    setIndex(0)
    // Scene 1 dulu agar bisa langsung diputar, lalu sisanya bersamaan.
    await loadScene(id, sb, 0)
    await Promise.all(sb.scenes.slice(1).map((_, k) => loadScene(id, sb, k + 1)))
  }

  const reset = () => {
    setPrerecorded(null)
    run.current++
    setFile(null)
    setStoryboard(null)
    setScenes([])
    setStatus(null)
    setError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /** Materi demo: hasil AI yang sudah jadi, diputar tanpa memanggil backend/AI. */
  const loadDemo = async (demo) => {
    try {
      const data = (await demo.load()).default
      const audio = await demo.loadAudio?.().catch(() => null)
      loadLesson(data, data.file?.name ?? demo.title, audio)
    } catch {
      setError('Materi demo gagal dimuat.')
    }
  }

  /** Memuat materi yang sudah jadi ({storyboard, scenes}) — dipakai demo & alat uji dev. */
  const loadLesson = (data, name, audio = null) => {
    const sb = parseStoryboard(data.storyboard)
    if (!sb.ok) return setError('Storyboard materi tidak valid.')
    run.current++
    setFile({ name, size: 0 })
    setError(null)
    setStoryboard(sb.storyboard)
    setScenes(sb.storyboard.scenes.map((_, i) => {
      const r = data.scenes?.[i] ? parseScene(data.scenes[i]) : null
      return r?.ok ? r.scene : { error: 'scene ini tidak tersedia di materi' }
    }))
    setPrerecorded(audio)
    setIndex(0)
  }

  return (
    <main>
      {!storyboard ? (
        <HeroPreview>
          <UploadCard
            busy={!!status}
            status={status}
            error={error}
            onFile={start}
            onDemo={loadDemo}
            onDevLesson={import.meta.env.DEV ? loadLesson : undefined}
          />
        </HeroPreview>
      ) : (
        <>
          {/* Section 1 — pemutar, layar penuh dengan latar dekoratif terang */}
          <section className="snap-start relative isolate flex min-h-[100svh] flex-col items-center px-4 pb-10 pt-5">
            <Backdrop tone="sky" />
            <div className="w-full" style={{ maxWidth: 'min(1100px, calc((100svh - 300px) * 16 / 9))', minWidth: 'min(100%, 560px)' }}>
            <div className="mb-3 flex w-full items-center justify-between gap-3">
              <Brand subtitle={storyboard.lesson.title} />
              <button type="button" onClick={reset} className="flex-none rounded-full border-2 border-ink bg-paper px-3.5 py-1.5 text-[13px] font-bold text-ink shadow-[3px_3px_0_#2B2118] hover:bg-yolk">
                Unggah materi lain
              </button>
            </div>
            <div className="w-full">
              <LessonPlayer
                prerecorded={prerecorded}
                storyboard={storyboard}
                scenes={scenes}
                index={index}
                onIndex={setIndex}
                onRetry={(i) => {
                  setSceneAt(run.current, i, null)
                  loadScene(run.current, storyboard, i)
                }}
                onFinished={() => document.getElementById('kuis')?.scrollIntoView({ behavior: 'smooth' })}
              />
            </div>
            <div className="w-full">
              <LessonInfo file={file} storyboard={storyboard} scenes={scenes} index={index} onIndex={setIndex} />
            </div>
            </div>
          </section>

          {/* Section 2 — kuis */}
          <section className="snap-start relative isolate flex min-h-[100svh] items-center px-4 py-16">
            <Backdrop tone="sand" />
            <Reveal className="mx-auto w-full max-w-[920px]">
              <QuizSection storyboard={storyboard} scenes={scenes} />
            </Reveal>
          </section>

          {/* Section 3 — rangkuman */}
          <section className="snap-start relative isolate flex min-h-[100svh] items-center px-4 py-16">
            <Backdrop tone="mint" />
            <Reveal className="mx-auto w-full max-w-[920px]">
              <SummarySection storyboard={storyboard} />
            </Reveal>
          </section>
        </>
      )}
    </main>
  )
}

/** Konten muncul perlahan (naik + memudar) saat section masuk layar. */
function Reveal({ className = '', children }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || shown) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [shown])
  return (
    <div ref={ref} className={`${className} transition-all duration-700 ease-out ${shown ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
      {children}
    </div>
  )
}
