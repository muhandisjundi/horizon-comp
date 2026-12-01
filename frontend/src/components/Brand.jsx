// Lencana logo "Study With Juna": wajah mini maskot + nama + slogan. Dipakai di halaman
// pembuka (terang) dan di atas pemutar (gelap).
import { Mascot } from '../library'

export function Brand({ dark = false, subtitle = 'Materi PDF jadi video belajar interaktif' }) {
  return (
    <div
      className={`inline-flex max-w-full items-center gap-2.5 rounded-2xl border-2 px-2.5 py-1.5 sm:gap-3 sm:px-3 sm:py-2 ${
        dark ? 'border-[#4A3E31] bg-frame2' : 'border-ink bg-paper/90 shadow-[3px_3px_0_#2B2118] backdrop-blur'
      }`}
    >
      <span className="grid h-9 w-9 flex-none place-items-center overflow-hidden rounded-xl bg-yolk sm:h-10 sm:w-10" aria-hidden="true">
        <svg viewBox="-58 -66 116 132" className="stage h-8 w-8 sm:h-9 sm:w-9">
          <Mascot expr="happy" />
        </svg>
      </span>
      <span className="min-w-0">
        <span className={`block text-[15px] font-extrabold leading-tight sm:text-lg ${dark ? 'text-cream' : 'text-ink'}`}>
          Study With <span className={dark ? 'text-yolk' : 'text-teal'}>Juna</span>
        </span>
        <span className={`block truncate text-[11px] font-semibold sm:text-xs ${dark ? 'text-sand' : 'text-muted'}`}>{subtitle}</span>
      </span>
    </div>
  )
}
