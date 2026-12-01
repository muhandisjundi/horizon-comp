// Kartu unggah PDF di tengah pratinjau: seret-lepas atau pilih berkas.
import { useEffect, useRef, useState } from 'react'
import { DEMOS } from '../demos'
import { MAX_PDF_BYTES } from '../lib/api'

/** Tautan kecil yang membuka daftar materi demo (diputar tanpa memanggil AI). */
function DemoPicker({ onDemo }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-2">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="text-[13px] font-semibold text-teal underline underline-offset-2">
        atau coba materi demo {open ? '▴' : '▾'}
      </button>
      {open && (
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          {DEMOS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => onDemo(d)}
              className="rounded-xl border border-line bg-white px-3 py-2 text-left text-[13px] font-bold leading-tight hover:border-ink"
            >
              {d.title}
              <span className="block text-[11px] font-medium text-muted">{d.subtitle}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function UploadCard({ busy, status, error, onFile, onDevLesson, onDemo }) {
  const inputRef = useRef(null)
  const [drag, setDrag] = useState(false)
  const [localError, setLocalError] = useState(null)

  const pick = (file) => {
    if (!file) return
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) return setLocalError('Berkas harus PDF.')
    if (file.size > MAX_PDF_BYTES) return setLocalError('PDF terlalu besar (maks. 4 MB).')
    setLocalError(null)
    onFile(file)
  }

  const shownError = localError ?? error

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        if (!busy) setDrag(true)
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDrag(false)
        if (!busy) pick(e.dataTransfer.files?.[0])
      }}
      className={`w-[min(92%,440px)] rounded-2xl border-2 border-dashed bg-paper/95 p-5 text-center shadow-[0_18px_40px_-20px_rgba(43,33,24,.45)] backdrop-blur sm:p-7 ${
        drag ? 'border-teal bg-[#EAF6F7]' : 'border-line'
      }`}
    >
      {busy ? (
        <Busy status={status} />
      ) : (
        <>
          <h1 className="m-0 text-[clamp(18px,2.6vw,26px)] font-extrabold leading-tight">Ubah materi PDF jadi video belajar interaktif</h1>
          <p className="mx-auto mb-4 mt-2 max-w-sm text-[13px] leading-relaxed text-muted sm:text-sm">
            Profesor Juna membaca materimu, lalu menjelaskannya lewat animasi, papan tulis interaktif, dan kuis.
          </p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="rounded-xl bg-ink px-5 py-3 text-[15px] font-bold text-white hover:bg-[#3A2D22]"
          >
            + Unggah PDF
          </button>
          <p className="mb-0 mt-2 text-xs text-muted">atau seret berkas ke sini · maks. 4 MB</p>
          {onDemo && <DemoPicker onDemo={onDemo} />}
          <input ref={inputRef} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
          {shownError && (
            <p role="alert" className="mb-0 mt-3 rounded-lg bg-[#FCEDEA] px-3 py-2 text-[13px] text-[#8A3324]">
              {shownError}
            </p>
          )}
          <p className="mb-0 mt-3 text-[11px] leading-snug text-muted">
            Isi PDF dikirim ke penyedia AI untuk diproses dan tidak disimpan di server kami.
          </p>
          {onDevLesson && (
            <label className="mt-2 inline-block cursor-pointer text-[11px] font-semibold text-teal underline">
              (dev) muat hasil uji .json
              <input
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0]
                  if (f) onDevLesson(JSON.parse(await f.text()), f.name)
                }}
              />
            </label>
          )}
        </>
      )}
    </div>
  )
}

function Busy({ status }) {
  const [sec, setSec] = useState(0)
  useEffect(() => {
    const t0 = Date.now()
    const t = setInterval(() => setSec(Math.round((Date.now() - t0) / 1000)), 1000)
    return () => clearInterval(t)
  }, [status])
  return (
    <div className="flex flex-col items-center gap-3 py-2" aria-live="polite">
      <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-line border-t-yolk" aria-hidden="true" />
      <p className="m-0 text-[15px] font-bold">{status}</p>
      <p className="m-0 text-xs text-muted">{sec} detik · biasanya 30–90 detik</p>
    </div>
  )
}
