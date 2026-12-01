// Keterangan berkas & materi di bawah pemutar, plus daftar scene untuk lompat.
const fmtSize = (b) => (b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`)

export function LessonInfo({ file, storyboard, scenes, index, onIndex, onReset }) {
  const { lesson } = storyboard
  return (
    <section className="mt-4 rounded-[14px] border border-line bg-paper px-[18px] py-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="m-0 truncate text-xs font-semibold text-muted">📄 {file.name}{file.size ? ` · ${fmtSize(file.size)}` : ''}</p>
          <h2 className="mb-1 mt-1 text-lg font-extrabold leading-tight">{lesson.title}</h2>
          <p className="m-0 text-[13px] text-muted">
            {lesson.subject} · {lesson.level} · {storyboard.scenes.length} scene
          </p>
        </div>
        {onReset && (
          <button type="button" onClick={onReset} className="flex-none rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-semibold hover:border-ink">
          Unggah materi lain
        </button>
        )}
      </div>

      <ol className="mb-0 mt-3 grid list-none gap-1.5 p-0 sm:grid-cols-2">
        {storyboard.scenes.map((s, i) => {
          const sc = scenes[i]
          const state = !sc ? 'menyiapkan…' : sc.error ? 'gagal' : null
          const on = i === index
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => onIndex(i)}
                className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-[13px] ${
                  on ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'
                }`}
              >
                <span className={`grid h-6 w-6 flex-none place-items-center rounded-full text-xs font-bold ${on ? 'bg-yolk text-ink' : 'bg-[#F3E7D0]'}`}>{i + 1}</span>
                <span className="min-w-0 flex-1 truncate font-semibold">{s.title}</span>
                {state && <span className={`flex-none text-[11px] ${on ? 'text-sand' : sc?.error ? 'text-coral' : 'text-muted'}`}>{state}</span>}
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
