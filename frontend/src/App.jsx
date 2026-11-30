import { useState } from 'react'
import { JsonPlayground } from './components/JsonPlayground'
import { LibraryGallery } from './components/LibraryGallery'
import { SceneJson } from './components/SceneJson'
import { Player } from './player/Player'
import { DEMO_SCENES } from './scenes'
import { parseScene } from '@horizon/shared/schema/scene'

// Materi demo juga melewati validasi yang sama dengan keluaran AI.
const DEMOS = DEMO_SCENES.map((raw, i) => ({ id: raw.key ?? `demo-${i}`, raw, result: parseScene(raw) }))

function SceneError({ errors }) {
  return (
    <div role="alert" className="rounded-[18px] border border-[#E9B8AE] bg-[#FCEDEA] p-5 text-sm">
      <b>Scene ini tidak lolos validasi dan tidak diputar.</b>
      <ul className="mb-0 mt-2 list-disc pl-5 font-mono text-xs">
        {errors.map((e, i) => (
          <li key={i}>{e}</li>
        ))}
      </ul>
    </div>
  )
}

export default function App() {
  const [items, setItems] = useState(DEMOS)
  const [active, setActive] = useState(0)
  const [started, setStarted] = useState(false)
  const [activeLine, setActiveLine] = useState(null)
  const [playKey, setPlayKey] = useState(0)

  const current = items[active]
  const scene = current.result.ok ? current.result.scene : null
  const nextIdx = (active + 1) % items.length

  const select = (i) => {
    setActive(i)
    setActiveLine(null)
    setPlayKey((k) => k + 1)
  }

  const playCustom = (s) => {
    const id = `custom-${Date.now()}`
    const entry = { id, raw: s, result: { ok: true, scene: { ...s, tab: s.tab ?? 'JSON kamu', sub: s.sub ?? s.board.title } } }
    setItems((list) => [...list.filter((x) => !x.id.startsWith('custom-')), entry])
    setActive(items.filter((x) => !x.id.startsWith('custom-')).length)
    setActiveLine(null)
    setPlayKey((k) => k + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="mx-auto max-w-[1040px] px-4 pb-10 pt-5">
      <header className="mb-3">
        <h1 className="m-0 text-lg font-extrabold">
          Crack the Egg · Belajar bersama Profesor Juna
          <small className="block text-xs font-medium text-muted">Satu mesin, banyak materi: latar, tokoh, dan papan tulis menyesuaikan isi</small>
        </h1>
      </header>

      <nav className="mb-3 flex flex-wrap gap-2" aria-label="Pilih materi">
        {items.map((it, i) => {
          const on = i === active
          const s = it.result.ok ? it.result.scene : it.raw
          return (
            <button
              key={it.id}
              type="button"
              onClick={() => select(i)}
              aria-pressed={on}
              className={`rounded-full border-[1.5px] px-3.5 py-2 text-[13px] font-bold ${on ? 'border-ink bg-ink text-white' : 'border-line bg-paper text-ink'}`}
            >
              {s.tab ?? it.id}
              <small className={`ml-1.5 font-medium ${on ? 'text-sand' : 'text-muted'}`}>{s.sub}</small>
            </button>
          )
        })}
      </nav>

      {scene ? (
        <Player
          key={`${current.id}-${playKey}`}
          scene={scene}
          autoPlay={started}
          onStart={() => setStarted(true)}
          onLineChange={setActiveLine}
          next={items.length > 1 ? { label: `Coba materi lain: ${items[nextIdx].raw.tab ?? 'berikutnya'}`, onClick: () => select(nextIdx) } : null}
        />
      ) : (
        <SceneError errors={current.result.errors} />
      )}

      <LibraryGallery />
      {scene && <SceneJson scene={scene} activeLine={activeLine} />}
      <JsonPlayground template={current.raw} onPlay={playCustom} />
    </div>
  )
}
