// Pratinjau pustaka aset — HANYA saat pengembangan (buka http://localhost:5173/?pustaka).
// Dipakai untuk memeriksa latar & properti baru (mis. hasil Claude chat) sebelum di-commit.
import { useState } from 'react'
import { BACKGROUNDS as BG_INFO, PROPS as PROP_INFO } from '@horizon/shared/assets'
import BOARD_SAMPLES from '@horizon/shared/fixtures/boards.json'
import { BACKGROUNDS, Board, boardInitialState, Figure, Mascot, PROPS, STAGE_H, STAGE_W } from '../library'

/** Satu papan contoh yang bisa diklik/digeser seperti di pemutar. */
function BoardPreview({ spec }) {
  const init = boardInitialState(spec)
  const [slider, setSlider] = useState(init.slider)
  const [highlight, setHighlight] = useState(init.highlight)
  return (
    <svg viewBox="220 20 520 340" className="stage block w-full bg-[#EAF6FA]">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
          <path d="M0,0 L10,5 L0,10z" fill="#2B2118" />
        </marker>
        <filter id="sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#2B2118" floodOpacity=".2" />
        </filter>
      </defs>
      <Board spec={spec} visible glow={false} slider={slider} onSlider={setSlider} highlight={highlight} onHighlight={setHighlight} />
    </svg>
  )
}

const SAMPLE_FIG = { skin: '#E8BE94', hair: { style: 'short', color: '#2B2118' }, hat: 'none', top: '#4A7FBF', bottom: '#3B4A66', item: 'none' }

function Card({ title, sub, children }) {
  return (
    <figure className="m-0 overflow-hidden rounded-xl border border-line bg-white">
      {children}
      <figcaption className="px-3 py-2">
        <b className="text-[13px]">{title}</b>
        <span className="block text-[11px] leading-snug text-muted">{sub}</span>
      </figcaption>
    </figure>
  )
}

export function DevLibrary() {
  const missingBg = BG_INFO.filter((b) => !BACKGROUNDS[b.name]).map((b) => b.name)
  const missingProp = PROP_INFO.filter((p) => !PROPS[p.name]).map((p) => p.name)
  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-12 pt-5">
      <h1 className="m-0 text-lg font-extrabold">Pratinjau pustaka aset (dev)</h1>
      <p className="mt-1 text-[13px] text-muted">
        Latar ditampilkan bersama tokoh dan bayangan area papan tulis. Properti ditampilkan di samping Profesor Juna dengan skala panggung untuk menilai ukurannya.
        Cara menambah aset: <code>docs/prompts/README.md</code>.
      </p>
      {(missingBg.length > 0 || missingProp.length > 0) && (
        <p role="alert" className="rounded-lg bg-[#FCEDEA] px-3 py-2 text-[13px] text-[#8A3324]">
          Terdaftar di shared/assets.js tapi filenya belum ada: {[...missingBg, ...missingProp].join(', ')}
        </p>
      )}

      <h2 className="mb-2 mt-5 text-base font-bold">Papan tulis ({Object.keys(BOARD_SAMPLES).length} jenis)</h2>
      <p className="mb-2 mt-0 text-[12px] text-muted">Contoh dari shared/fixtures/boards.json (dipakai juga oleh uji otomatis). Klik item / geser penggeser untuk mencoba.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(BOARD_SAMPLES).map(([type, spec]) => (
          <Card key={type} title={type} sub={spec.title}>
            <BoardPreview spec={spec} />
          </Card>
        ))}
      </div>

      <h2 className="mb-2 mt-5 text-base font-bold">Latar ({Object.keys(BACKGROUNDS).length})</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {BG_INFO.filter((b) => BACKGROUNDS[b.name]).map((b) => {
          const Bg = BACKGROUNDS[b.name]
          return (
            <Card key={b.name} title={b.name} sub={`${b.look} · ${b.topics}`}>
              <svg viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="stage block w-full bg-[#EAF6FA]">
                <Bg />
                <rect x="236" y="36" width="488" height="310" rx="16" fill="#FFFDF8" opacity=".35" stroke="#2B2118" strokeDasharray="8 8" strokeOpacity=".35" />
                <g transform="translate(122,414) scale(1.38)">
                  <Mascot expr="happy" />
                </g>
                <g transform="translate(846,428) scale(1.18)">
                  <Figure fig={SAMPLE_FIG} expr="happy" />
                </g>
              </svg>
            </Card>
          )
        })}
      </div>

      <h2 className="mb-2 mt-6 text-base font-bold">Properti ({Object.keys(PROPS).length})</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {PROP_INFO.filter((p) => PROPS[p.name]).map((p) => {
          const P = PROPS[p.name]
          return (
            <Card key={p.name} title={p.name} sub={`${p.use} · ${p.size}`}>
              <svg viewBox="-200 -380 520 420" className="stage block w-full bg-[#F3E7D0]">
                <line x1="-200" y1="0" x2="320" y2="0" stroke="#B58F5E" strokeWidth="3" />
                <g transform="translate(-130,-66) scale(1.38)" opacity=".55">
                  <Mascot expr="neutral" />
                </g>
                <g transform="translate(120,0)">
                  <P />
                </g>
              </svg>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
