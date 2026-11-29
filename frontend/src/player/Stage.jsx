// Panggung SVG 960×540: latar → properti → tokoh → papan tulis → efek.
// Murni presentasional; semua keadaan datang dari <Player/>.
import { forwardRef } from 'react'
import { BACKGROUNDS, Board, Figure, PlacedProp, STAGE_H, STAGE_W, Mascot, MASCOT_ID } from '../library'
import { Burst } from './Burst'

/** Posisi tetap maskot di kiri panggung. */
const MASCOT_PLACE = { x: 122, y: 414, scale: 1.38 }

function Actor({ place, talking, spotlight, children, innerRef }) {
  return (
    <g transform={`translate(${place.x},${place.y}) scale(${place.scale})`}>
      <ellipse cx="0" cy="66" rx="46" ry="7" fill={spotlight ? 'rgba(242,177,52,.55)' : 'rgba(43,33,24,.16)'} style={{ transition: 'fill .3s' }} />
      <g ref={innerRef} className={talking ? 'talking' : undefined}>
        {children}
      </g>
    </g>
  )
}

export const Stage = forwardRef(function Stage(
  { scene, exprs, armAngle, speaker, talking, board, bursts, paused },
  mascotRef,
) {
  const Bg = BACKGROUNDS[scene.background]
  return (
    <svg
      viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
      className={`stage absolute inset-0 block h-full w-full ${paused ? 'paused' : ''}`}
      role="img"
      aria-label={`Animasi: ${scene.board.title}`}
    >
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
          <path d="M0,0 L10,5 L0,10z" fill="#2B2118" />
        </marker>
        <filter id="sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#2B2118" floodOpacity=".2" />
        </filter>
      </defs>

      <g className="kb">
        <Bg />
      </g>

      <g>
        {scene.props.map((p, i) => (
          <PlacedProp key={i} {...p} />
        ))}
      </g>

      <g>
        <Actor place={MASCOT_PLACE} talking={talking === MASCOT_ID} spotlight={speaker === MASCOT_ID} innerRef={mascotRef}>
          <Mascot expr={exprs[MASCOT_ID]} armAngle={armAngle} />
        </Actor>
        {scene.extras.map((x) => (
          <Actor key={x.id} place={x} talking={talking === x.id} spotlight={speaker === x.id}>
            <Figure fig={x.fig} expr={exprs[x.id]} />
          </Actor>
        ))}
      </g>

      <Board spec={scene.board} {...board} />

      <g>
        {bursts.map((id) => (
          <Burst key={id} x={MASCOT_PLACE.x} y={360} />
        ))}
      </g>
    </svg>
  )
})
