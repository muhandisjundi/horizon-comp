// Bagian Rangkuman: ringkasan, tujuan belajar, konsep kunci, dan inti tiap scene.
export function SummarySection({ storyboard }) {
  const { lesson, scenes } = storyboard
  return (
    <section id="rangkuman" className="mt-4 rounded-[14px] border border-line bg-paper px-[18px] py-4">
      <h2 className="m-0 text-lg font-extrabold">Rangkuman materi</h2>
      <p className="mb-0 mt-2 text-[15px] leading-relaxed">{lesson.summary}</p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <h3 className="m-0 text-sm font-bold">Tujuan belajar</h3>
          <ul className="mb-0 mt-2 list-disc space-y-1 pl-5 text-[14px] leading-relaxed">
            {lesson.objectives.map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="m-0 text-sm font-bold">Konsep kunci</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {lesson.keyConcepts.map((k, i) => (
              <span key={i} className="rounded-full bg-[#F3E7D0] px-3 py-1 text-[13px] font-semibold">
                {k}
              </span>
            ))}
          </div>
        </div>
      </div>

      <h3 className="mb-0 mt-5 text-sm font-bold">Inti setiap scene</h3>
      <ol className="mb-0 mt-2 grid list-none gap-2 p-0">
        {scenes.map((s, i) => (
          <li key={i} className="flex gap-3 rounded-lg bg-white px-3 py-2.5">
            <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-yolk text-xs font-bold">{i + 1}</span>
            <div className="min-w-0 text-[14px] leading-relaxed">
              <b>{s.title}.</b> {s.concept}
              {s.sourcePages.length > 0 && <span className="text-xs text-muted"> (hlm. {s.sourcePages.join(', ')})</span>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
