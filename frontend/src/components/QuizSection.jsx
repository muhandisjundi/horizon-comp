// Bagian Kuis (opsional): kuis dari scene yang punya kuis + kuis penutup dari storyboard.
import { useMemo, useState } from 'react'

/** Acak urutan secara deterministik (berdasarkan teks soal) agar tidak berubah tiap render. */
function seededShuffle(arr, seedText) {
  let h = 2166136261
  for (const ch of seedText) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1274126177)
    const j = Math.abs(h) % (i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Menyatukan semua soal ke bentuk {from, q, opts, ans, ok, no}. */
export function collectQuestions(storyboard, scenes) {
  const list = []
  scenes.forEach((sc, i) => {
    if (sc && !sc.error && sc.quiz) list.push({ from: `Scene ${i + 1} · ${storyboard.scenes[i].title}`, ...sc.quiz })
  })
  storyboard.finalQuiz.forEach((fq) => {
    const opts = seededShuffle([fq.answer, ...fq.distractors], fq.question)
    list.push({ from: 'Kuis penutup', q: fq.question, opts, ans: opts.indexOf(fq.answer), ok: `Jawabannya: ${fq.answer}.`, no: 'Coba ingat kembali penjelasan Profesor Juna.' })
  })
  return list
}

function Question({ n, item, onResult }) {
  const [wrong, setWrong] = useState([])
  const [solved, setSolved] = useState(false)
  const choose = (k) => {
    if (k === item.ans) {
      setSolved(true)
      onResult(wrong.length === 0)
    } else setWrong((w) => [...w, k])
  }
  return (
    <li className="rounded-xl border border-line bg-white p-4">
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted">{item.from}</p>
      <p className="mb-3 mt-1 text-[15px] font-bold">
        {n}. {item.q}
      </p>
      <div className="flex flex-wrap gap-2">
        {item.opts.map((o, k) => {
          const isOk = solved && k === item.ans
          const isNo = wrong.includes(k)
          return (
            <button
              key={k}
              type="button"
              disabled={solved || isNo}
              onClick={() => choose(k)}
              className={`rounded-[10px] border px-3.5 py-2 text-left text-sm font-semibold disabled:cursor-default ${
                isOk ? 'border-[#3E9A60] bg-[#E3F4E8] text-[#1F5A33]' : isNo ? 'border-[#E0A99E] bg-[#FCEDEA] text-[#8A3324]' : 'border-line bg-paper hover:border-ink'
              }`}
            >
              {o}
            </button>
          )
        })}
      </div>
      {(solved || wrong.length > 0) && (
        <p className="mb-0 mt-2.5 text-[13px] leading-relaxed" aria-live="polite">
          {solved ? (
            <>
              <b className="text-[#1F5A33]">Benar!</b> {item.ok}
            </>
          ) : (
            <>
              <b className="text-[#8A3324]">Belum tepat.</b> {item.no}
            </>
          )}
        </p>
      )}
    </li>
  )
}

export function QuizSection({ storyboard, scenes }) {
  const items = useMemo(() => collectQuestions(storyboard, scenes), [storyboard, scenes])
  const [results, setResults] = useState({})
  const done = Object.keys(results).length
  const firstTry = Object.values(results).filter(Boolean).length

  return (
    <section id="kuis" className="mt-4 rounded-[18px] border-2 border-ink bg-paper px-5 py-6 shadow-[5px_5px_0_#2B2118] sm:px-8 sm:py-8">
      <span className="inline-block rounded-full border-2 border-ink bg-ink px-3 py-1 text-xs font-bold text-cream">✍️ Uji pemahaman · opsional</span>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="m-0 text-[clamp(28px,4.2vw,44px)] font-extrabold leading-tight">
          <span className="bg-[linear-gradient(transparent_62%,#F2B134_62%,#F2B134_92%,transparent_92%)] px-1">Kuis</span>
        </h2>
        {done > 0 && (
          <p className="m-0 text-[13px] text-muted">
            {done}/{items.length} terjawab · {firstTry} benar di percobaan pertama
          </p>
        )}
      </div>
      <p className="mb-4 mt-2 text-[15px] text-muted">Uji pemahamanmu setelah menonton. Boleh dilewati.</p>
      <ol className="m-0 grid list-none gap-3 p-0">
        {items.map((it, i) => (
          <Question key={`${it.from}|${it.q}`} n={i + 1} item={it} onResult={(ok) => setResults((r) => ({ ...r, [`${it.from}|${it.q}`]: ok }))} />
        ))}
      </ol>
    </section>
  )
}
