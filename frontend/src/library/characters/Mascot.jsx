// Maskot pengajar tetap: Profesor Juna.
// GAMBAR SEMENTARA: masih bentuk telur dari prototipe (Telu) sampai desain
// Profesor Juna selesai. Saat desain baru ada, cukup ganti isi file ini;
// antarmukanya (expr, armAngle, ARM_REST, ARM_POINT) dipertahankan.
import { Face, INK } from './Face'

const CREAM = '#FFF8EA'
const EGG = 'M0,-60 C35,-60 50,-10 50,15 C50,45 28,62 0,62 C-28,62 -50,45 -50,15 C-50,-10 -35,-60 0,-60Z'

/** Sudut lengan kanan maskot: istirahat dan menunjuk papan tulis. */
export const ARM_REST = -12
export const ARM_POINT = -120

function Arm({ x, y, angle }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${angle})`}>
      <ellipse cx="0" cy="14" rx="8" ry="16" fill={CREAM} stroke={INK} strokeWidth="3.5" />
    </g>
  )
}

/** @param {{expr?: string, armAngle?: number}} props */
export function Mascot({ expr = 'neutral', armAngle = ARM_REST }) {
  return (
    <g className="bob">
      <Arm x={-46} y={12} angle={12} />
      <Arm x={46} y={12} angle={armAngle} />
      <ellipse cx="-16" cy="62" rx="11" ry="5" fill="#F2B134" stroke={INK} strokeWidth="3" />
      <ellipse cx="16" cy="62" rx="11" ry="5" fill="#F2B134" stroke={INK} strokeWidth="3" />
      <path d={EGG} fill={CREAM} stroke={INK} strokeWidth="4" />
      <Face expr={expr} kind="mascot" />
    </g>
  )
}
