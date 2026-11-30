// Pratinjau panggung untuk halaman depan: latar dari pustaka berganti perlahan,
// Profesor Juna dan seorang tokoh tambahan berdiri di panggung.
import { useEffect, useState } from 'react'
import { BACKGROUNDS, Figure, Mascot, PlacedProp, STAGE_H, STAGE_W } from '../library'

const SETS = [
  {
    bg: 'alam',
    props: [
      { asset: 'mountain', x: 820, y: 424 },
      { asset: 'sea', x: 480, y: 424 },
      { asset: 'sun', x: 880, y: 70 },
      { asset: 'cloud', x: 140, y: 70 },
      { asset: 'cloud', x: 600, y: 44 },
    ],
    fig: { skin: '#E8BE94', hair: { style: 'long', color: '#2B2118' }, hat: 'none', top: '#7BC4A8', bottom: '#3B4A66', labcoat: true, item: 'beaker' },
  },
  {
    bg: 'konstruksi',
    props: [
      { asset: 'crane', x: 70, y: 412 },
      { asset: 'pillar', x: 790, y: 412 },
      { asset: 'mixer', x: 330, y: 482 },
      { asset: 'cone', x: 640, y: 472 },
      { asset: 'cloud', x: 560, y: 50 },
    ],
    fig: { skin: '#E3B58A', hair: { style: 'short', color: '#2B2118' }, hat: 'helm', top: '#4A7FBF', bottom: '#3B4A66', vest: true, item: 'clipboard' },
  },
  {
    bg: 'sejarah',
    props: [
      { asset: 'building', x: 110, y: 412 },
      { asset: 'flag', x: 250, y: 420 },
      { asset: 'tree', x: 740, y: 430 },
      { asset: 'cloud', x: 520, y: 50 },
    ],
    fig: { skin: '#D9A877', hair: { style: 'short', color: '#2B2118' }, hat: 'peci', top: '#F5F0E6', bottom: '#3B3B3B', item: 'flag' },
  },
]

export function HeroPreview() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((k) => (k + 1) % SETS.length), 7000)
    return () => clearInterval(t)
  }, [])
  const set = SETS[i]
  const Bg = BACKGROUNDS[set.bg]

  return (
    <svg viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="stage absolute inset-0 block h-full w-full" aria-hidden="true">
      <g key={i} className="animate-[heroFade_1s_ease-out]">
        <g className="kb">
          <Bg />
        </g>
        {set.props.map((p, k) => (
          <PlacedProp key={k} {...p} />
        ))}
        <g transform="translate(140,414) scale(1.38)">
          <ellipse cx="0" cy="66" rx="46" ry="7" fill="rgba(43,33,24,.16)" />
          <Mascot expr="happy" />
        </g>
        <g transform="translate(846,428) scale(1.18)">
          <ellipse cx="0" cy="66" rx="46" ry="7" fill="rgba(43,33,24,.16)" />
          <Figure fig={set.fig} expr="happy" />
        </g>
      </g>
    </svg>
  )
}
