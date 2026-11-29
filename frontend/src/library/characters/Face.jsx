// Wajah bersama untuk maskot dan tokoh tambahan. Mulut punya dua versi:
// .ms (diam, sesuai ekspresi) dan .mt (bicara, dianimasikan lewat CSS
// saat leluhurnya berkelas .talking).
export const INK = '#2B2118'

/** Geometri wajah per jenis tubuh. */
export const FACE_CFG = {
  mascot: { ex: 17, ey: 4, my: 19, ch: 29, cy: 17 },
  fig: { ex: 13, ey: -30, my: -12, ch: 24, cy: -20 },
}

const stroke = { fill: 'none', stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }

function Eye({ x, expr, ey }) {
  if (expr === 'happy') {
    return <path d={`M${x - 6},${ey + 2} Q${x},${ey - 8} ${x + 6},${ey + 2}`} fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
  }
  const big = expr === 'surprised'
  const dx = expr === 'think' ? 3 : 0
  const dy = expr === 'think' ? -3 : 0
  return (
    <>
      <ellipse cx={x + dx} cy={ey + dy} rx={big ? 6.5 : 5} ry={big ? 9 : 7} fill={INK} />
      <circle cx={x + dx + 1.8} cy={ey + dy - 2.6} r={big ? 2.4 : 1.8} fill="#fff" />
    </>
  )
}

function Brow({ x1, y1, x2, y2 }) {
  return <path d={`M${x1},${y1} L${x2},${y2}`} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
}

function StillMouth({ expr, my }) {
  if (expr === 'happy') return <path d={`M-9,${my - 1} Q0,${my + 11} 9,${my - 1}`} {...stroke} />
  if (expr === 'confused') return <path d={`M-9,${my + 2} q4.5,-5 9,0 t9,0`} {...stroke} />
  if (expr === 'surprised') return <ellipse cx="0" cy={my + 3} rx="5" ry="6.5" fill={INK} />
  if (expr === 'think') return <path d={`M-5,${my + 2} L6,${my}`} {...stroke} />
  return <path d={`M-6,${my} Q0,${my + 4} 6,${my}`} {...stroke} />
}

export function Face({ expr = 'neutral', kind = 'fig' }) {
  const { ex, ey, my, ch, cy } = FACE_CFG[kind]
  return (
    <g>
      <Eye x={-ex} expr={expr} ey={ey} />
      <Eye x={ex} expr={expr} ey={ey} />
      {expr === 'confused' && (
        <>
          <Brow x1={-ex - 7} y1={ey - 14} x2={-ex + 6} y2={ey - 18} />
          <Brow x1={ex - 6} y1={ey - 14} x2={ex + 7} y2={ey - 11} />
        </>
      )}
      {expr === 'think' && <Brow x1={ex - 6} y1={ey - 17} x2={ex + 7} y2={ey - 19} />}
      {expr === 'surprised' && (
        <>
          <Brow x1={-ex - 6} y1={ey - 18} x2={-ex + 6} y2={ey - 20} />
          <Brow x1={ex - 6} y1={ey - 20} x2={ex + 6} y2={ey - 18} />
        </>
      )}
      <ellipse cx={-ch} cy={cy} rx="7" ry="4" fill="#F7B3A0" opacity=".9" />
      <ellipse cx={ch} cy={cy} rx="7" ry="4" fill="#F7B3A0" opacity=".9" />
      <g className="ms">
        <StillMouth expr={expr} my={my} />
      </g>
      <ellipse className="mt" cx="0" cy={my + 3} rx="6" ry="5.5" fill={INK} />
    </g>
  )
}
