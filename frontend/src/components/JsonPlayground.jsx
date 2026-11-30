// Tempel JSON scene sendiri → validasi zod → putar. Berguna untuk menguji
// keluaran prompt "Scene" sebelum serverless /api/scene siap.
import { useState } from 'react'
import { parseScene } from '@horizon/shared/schema/scene'

export function JsonPlayground({ template, onPlay }) {
  const [text, setText] = useState('')
  const [errors, setErrors] = useState(null)

  const run = () => {
    const r = parseScene(text)
    if (r.ok) {
      setErrors(null)
      onPlay(r.scene)
    } else setErrors(r.errors)
  }

  return (
    <section className="mt-4 rounded-[14px] border border-line bg-paper px-[18px] py-4">
      <h2 className="mb-1 mt-0 text-[15px] font-bold">Coba JSON scene sendiri</h2>
      <p className="mb-3 mt-0 text-[13px] leading-relaxed text-muted">
        Tempel JSON scene (mis. keluaran Claude), lalu validasi. Scene yang lolos skema langsung diputar; yang gagal ditolak beserta daftar kesalahannya.
      </p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        rows={8}
        placeholder='{ "background": "alam", ... }'
        aria-label="JSON scene"
        className="block w-full resize-y rounded-[10px] border border-line bg-white p-3 font-mono text-xs leading-relaxed outline-none focus:border-ink"
      />
      <div className="mt-2.5 flex flex-wrap gap-2">
        <button type="button" onClick={run} className="rounded-[10px] bg-ink px-3.5 py-2 text-sm font-semibold text-white">
          Validasi &amp; putar
        </button>
        <button
          type="button"
          onClick={() => {
            setText(JSON.stringify(template, null, 2))
            setErrors(null)
          }}
          className="rounded-[10px] border border-line bg-white px-3.5 py-2 text-sm font-semibold"
        >
          Isi contoh dari materi aktif
        </button>
      </div>
      {errors && (
        <div role="alert" className="mt-3 rounded-[10px] border border-[#E9B8AE] bg-[#FCEDEA] p-3 text-[13px]">
          <b>Scene ditolak ({errors.length} kesalahan):</b>
          <ul className="mb-0 mt-1.5 list-disc space-y-0.5 pl-5 font-mono text-xs">
            {errors.slice(0, 20).map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
