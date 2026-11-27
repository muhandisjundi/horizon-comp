// Bingkai papan tulis + pemilih komponen berdasarkan `spec.type`.
import { T } from '../Text'
import { FlowChain } from './FlowChain'
import { LineChart } from './LineChart'
import { Timeline } from './Timeline'

export const BOARD_COMPONENTS = { LineChart, Timeline, FlowChain }

/** Nilai awal penggeser & sorotan untuk sebuah spesifikasi papan. */
export function boardInitialState(spec) {
  return {
    slider: spec.slider ? spec.slider.start : 0,
    highlight: spec.type === 'FlowChain' ? 0 : null,
  }
}

/**
 * @param {{spec: object, visible: boolean, glow: boolean,
 *   slider: number, onSlider: (v:number)=>void,
 *   highlight: number|null, onHighlight: (i:number)=>void}} props
 */
export function Board({ spec, visible, glow, ...state }) {
  const Comp = BOARD_COMPONENTS[spec.type]
  return (
    <g
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(18px)',
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity .5s, transform .5s',
      }}
      aria-hidden={!visible}
    >
      <rect x="230" y="30" width="500" height="322" rx="20" fill="none" stroke="#F2B134" strokeWidth="5" opacity={glow ? 1 : 0} style={{ transition: 'opacity .3s' }} />
      <rect x="236" y="36" width="488" height="310" rx="16" fill="rgba(255,253,248,.95)" stroke="#E4DACA" strokeWidth="2" filter="url(#sh)" />
      <T x={480} y={66} cls="t18 b" textAnchor="middle">{spec.title}</T>
      {spec.note && <T x={480} y={338} cls="t12 muted" textAnchor="middle">{spec.note}</T>}
      <Comp spec={spec} {...state} />
    </g>
  )
}
