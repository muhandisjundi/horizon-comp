// Halaman pembuka layar penuh: panggung animasi sebagai latar, Profesor Juna & si anak
// bercakap lewat gelembung dialog (hook), latar berganti perlahan, dan efek kedalaman
// ringan mengikuti kursor. Konten (kartu unggah) diletakkan di tengah lewat `children`.
import { useEffect, useRef, useState } from 'react'
import { wrapWords } from '../lib/svg'
import { BACKGROUNDS, Figure, Mascot, PlacedProp, STAGE_W } from '../library'
import { WrappedText } from '../library/Text'
import { Brand } from './Brand'

const SETS = [
  {
    bg: 'alam',
    sky: '#9ED4EE',
    ground: '#8CC56B',
    props: [
      { asset: 'mountain', x: 820, y: 424 },
      { asset: 'sea', x: 480, y: 424 },
      { asset: 'sun', x: 880, y: 70 },
      { asset: 'cloud', x: 140, y: 70 },
      { asset: 'cloud', x: 600, y: 44 },
    ],
  },
  {
    bg: 'ruang-kerja',
    sky: '#DCE6EE',
    ground: '#BCC6CE',
    props: [
      { asset: 'laptop', x: 270, y: 478, scale: 1.3 },
      { asset: 'smartphone', x: 700, y: 476, scale: 1.4 },
    ],
  },
  {
    bg: 'laboratorium',
    sky: '#DDF0EA',
    ground: '#BFD3CC',
    props: [
      { asset: 'mikroskop', x: 270, y: 480, scale: 1.3 },
      { asset: 'tabung-reaksi', x: 700, y: 480, scale: 1.2 },
    ],
  },
  {
    bg: 'sejarah',
    sky: '#F3D9A4',
    ground: '#BFA57A',
    props: [
      { asset: 'building', x: 110, y: 412 },
      { asset: 'flag', x: 250, y: 420 },
      { asset: 'tree', x: 740, y: 430 },
      { asset: 'cloud', x: 520, y: 50 },
    ],
  },
]

const KID = { skin: '#F1C79B', hair: { style: 'short', color: '#5A3A22' }, hat: 'none', top: '#E0684B', bottom: '#3B4A66', item: 'none' }

// Percakapan pembuka (berulang). who: 'kid' | 'juna'
const TALK = [
  { who: 'kid', text: 'Prof, materi PDF-ku tebal banget. Pusing bacanya…' },
  { who: 'juna', text: 'Unggah saja ke sini! Akan kuubah jadi video animasi.' },
  { who: 'kid', text: 'Beneran? Ada simulasi yang bisa kucoba juga?' },
  { who: 'juna', text: 'Tentu, lengkap dengan suara, kuis, dan rangkuman!' },
]

/** Gelembung dialog di koordinat panggung; ekor menunjuk ke kepala tokoh (tx, ty). */
function Bubble({ x, y, w, text, tx, ty, show }) {
  const lines = wrapWords(text, Math.floor(w / 10.5)).length
  const h = lines * 24 + 26
  const tailX = Math.min(Math.max(tx, x + 30), x + w - 30)
  return (
    <g style={{ opacity: show ? 1 : 0, transform: show ? 'none' : 'translateY(10px)', transition: 'opacity .35s ease, transform .35s ease' }}>
      <path d={`M${tailX - 14},${y + h - 2} L${tx},${ty} L${tailX + 14},${y + h - 2}Z`} fill="#FFFDF8" stroke="#2B2118" strokeWidth="3" strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} rx="20" fill="#FFFDF8" stroke="#2B2118" strokeWidth="3" />
      <rect x={tailX - 12} y={y + h - 6} width="24" height="6" fill="#FFFDF8" />
      <WrappedText x={x + 18} y={y + 31} text={text} maxChars={Math.floor(w / 10.5)} lineHeight={24} cls="t18" />
    </g>
  )
}

export function HeroPreview({ children }) {
  const [set, setSet] = useState(0)
  const [line, setLine] = useState(0)
  const stageRef = useRef(null)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Latar berganti tiap 8 dtk; dialog berganti tiap 3,4 dtk.
  useEffect(() => {
    if (reduce) return
    const a = setInterval(() => setSet((k) => (k + 1) % SETS.length), 8000)
    const b = setInterval(() => setLine((k) => (k + 1) % TALK.length), 3400)
    return () => {
      clearInterval(a)
      clearInterval(b)
    }
  }, [reduce])

  // Efek kedalaman: latar bergeser sedikit berlawanan dengan kursor, tokoh searah.
  useEffect(() => {
    if (reduce) return
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const dx = e.clientX / window.innerWidth - 0.5
        const dy = e.clientY / window.innerHeight - 0.5
        stageRef.current?.style.setProperty('--px', dx.toFixed(3))
        stageRef.current?.style.setProperty('--py', dy.toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [reduce])

  const s = SETS[set]
  const Bg = BACKGROUNDS[s.bg]
  const talk = TALK[line]

  return (
    <section ref={stageRef} className="snap-start relative flex min-h-[100svh] flex-col overflow-hidden transition-colors duration-1000" style={{ background: `linear-gradient(to bottom, ${s.sky} 0%, ${s.sky} 76%, ${s.ground} 76%)` }}>
      <svg
        viewBox={`0 0 ${STAGE_W} 540`}
        preserveAspectRatio="xMidYMax meet"
        className="stage pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g key={set} className="animate-[heroFade_1.2s_ease-out]">
          <g style={{ transform: 'translate(calc(var(--px,0) * -14px), calc(var(--py,0) * -8px)) scale(1.04)', transformOrigin: '480px 270px', transition: 'transform .3s ease-out' }}>
            <Bg />
          </g>
          <g style={{ transform: 'translate(calc(var(--px,0) * -6px), 0)', transition: 'transform .3s ease-out' }}>
            {s.props.map((p, k) => (
              <PlacedProp key={k} {...p} />
            ))}
          </g>
        </g>
        <g style={{ transform: 'translate(calc(var(--px,0) * 10px), calc(var(--py,0) * 4px))', transition: 'transform .3s ease-out' }}>
          <g transform="translate(140,414) scale(1.38)">
            <ellipse cx="0" cy="66" rx="46" ry="7" fill="rgba(43,33,24,.16)" />
            <g className={talk.who === 'juna' ? 'talking' : undefined}>
              <Mascot expr={talk.who === 'juna' ? 'happy' : 'think'} armAngle={talk.who === 'juna' ? -60 : -12} />
            </g>
          </g>
          <g transform="translate(846,428) scale(1.18)">
            <ellipse cx="0" cy="66" rx="46" ry="7" fill="rgba(43,33,24,.16)" />
            <g className={talk.who === 'kid' ? 'talking' : undefined}>
              <Figure fig={KID} expr={line === 0 ? 'confused' : line === 2 ? 'surprised' : 'happy'} />
            </g>
          </g>
          {/* Gelembung dialog: hanya di layar ≥1024px (di bawahnya diganti baris teks agar tidak menimpa kartu) */}
          <g className="max-lg:hidden">
            <Bubble x={22} y={150} w={252} tx={150} ty={322} text={TALK[line].who === 'juna' ? talk.text : TALK[(line + 3) % 4].text} show={talk.who === 'juna'} />
            <Bubble x={686} y={150} w={252} tx={846} ty={336} text={TALK[line].who === 'kid' ? talk.text : TALK[(line + 3) % 4].text} show={talk.who === 'kid'} />
          </g>
        </g>
      </svg>

      <header className="relative z-10 flex items-start justify-between gap-3 px-4 pt-4 sm:px-8 sm:pt-6">
        <Brand />
        <span className="hidden flex-none rounded-full border-2 border-ink bg-ink px-3.5 py-1.5 text-xs font-bold text-cream shadow-[3px_3px_0_#F2B134] sm:inline-block">
          Animasi · Simulasi · Kuis
        </span>
      </header>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-3 px-4 pb-[18vh] pt-4 sm:pb-[22vh] lg:pb-16">
        {/* Dialog versi ponsel & tablet */}
        <p key={line} className="m-0 max-w-xs animate-[capIn_.35s_ease-out] rounded-2xl border-2 border-ink bg-paper px-3 py-2 text-center text-[13px] font-semibold lg:hidden">
          <span className="text-teal">{talk.who === 'juna' ? 'Prof. Juna' : 'Raka'}:</span> {talk.text}
        </p>
        {children}
      </div>

    </section>
  )
}
