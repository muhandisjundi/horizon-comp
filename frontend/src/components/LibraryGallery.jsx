// Galeri pustaka aset: latar, properti, dan contoh tokoh dari satu pembuat tokoh.
import { useLayoutEffect, useRef } from 'react'
import { BACKGROUNDS, Figure, PROPS } from '../library'

const SAMPLE_FIGURES = [
  ['pekerja', { skin: '#E3B58A', hair: { style: 'short', color: '#2B2118' }, hat: 'helm', top: '#4A7FBF', bottom: '#3B4A66', vest: true, item: 'clipboard' }],
  ['pemuda', { skin: '#D9A877', hair: { style: 'short', color: '#2B2118' }, hat: 'peci', top: '#F5F0E6', bottom: '#3B3B3B', item: 'flag' }],
  ['ilmuwan', { skin: '#E8BE94', hair: { style: 'long', color: '#2B2118' }, hat: 'none', top: '#7BC4A8', bottom: '#3B4A66', labcoat: true, item: 'beaker' }],
  ['siswa', { skin: '#F1C79B', hair: { style: 'short', color: '#5A3A22' }, hat: 'none', top: '#E0684B', bottom: '#3B4A66', item: 'none' }],
  ['siswi', { skin: '#C98F63', hair: { style: 'long', color: '#1E1612' }, hat: 'none', top: '#6A5ACD', bottom: '#3B3B3B', item: 'none' }],
]

function Thumb({ label, className, viewBox, children }) {
  return (
    <figure className="m-0 text-center text-[11px] font-semibold text-muted">
      <svg viewBox={viewBox} className={`stage mb-1 block rounded-[10px] bg-[#F3E7D0] ${className}`}>
        {children}
      </svg>
      <figcaption>{label}</figcaption>
    </figure>
  )
}

/** Properti dengan viewBox otomatis dari kotak pembatasnya. */
function PropThumb({ name }) {
  const svgRef = useRef(null)
  const gRef = useRef(null)
  const C = PROPS[name]
  useLayoutEffect(() => {
    const b = gRef.current.getBBox()
    const m = Math.max(b.width, b.height) * 1.24
    svgRef.current.setAttribute(
      'viewBox',
      name === 'sea' ? '-110 -75 220 110' : `${b.x - (m - b.width) / 2} ${b.y - (m - b.height) / 2} ${m} ${m}`,
    )
  }, [name])
  return (
    <figure className="m-0 text-center text-[11px] font-semibold text-muted">
      <svg ref={svgRef} viewBox="0 0 10 10" className="stage mb-1 block h-[82px] w-[82px] rounded-[10px] bg-[#F3E7D0]">
        <g ref={gRef}>
          <C />
        </g>
      </svg>
      <figcaption>{name}</figcaption>
    </figure>
  )
}

const Sub = ({ children }) => <h3 className="mb-2 mt-3.5 text-xs font-bold">{children}</h3>

export function LibraryGallery() {
  return (
    <section className="mt-4 rounded-[14px] border border-line bg-paper px-[18px] py-4">
      <h2 className="mb-1 mt-0 text-[15px] font-bold">Pustaka yang disiapkan sekali oleh developer</h2>
      <p className="mb-3 mt-0 text-[13px] leading-relaxed text-muted">
        Semua yang tampil di video berasal dari pustaka ini. AI tidak menggambar dari nol, tetapi memilih dan menyusunnya lewat JSON.
      </p>
      <Sub>Latar</Sub>
      <div className="flex flex-wrap gap-3">
        {Object.entries(BACKGROUNDS).map(([k, Bg]) => (
          <Thumb key={k} label={`latar: ${k}`} viewBox="0 0 960 540" className="h-[99px] w-[176px]">
            <Bg />
          </Thumb>
        ))}
      </div>
      <Sub>Properti</Sub>
      <div className="flex flex-wrap gap-3">
        {Object.keys(PROPS).map((k) => (
          <PropThumb key={k} name={k} />
        ))}
      </div>
      <Sub>Tokoh tambahan (satu pembuat tokoh, diatur lewat parameter)</Sub>
      <div className="flex flex-wrap gap-3">
        {SAMPLE_FIGURES.map(([n, fig]) => (
          <Thumb key={n} label={n} viewBox="-52 -80 104 150" className="h-24 w-[78px]">
            <Figure fig={fig} expr="happy" />
          </Thumb>
        ))}
      </div>
    </section>
  )
}
