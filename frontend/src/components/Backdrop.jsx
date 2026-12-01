// Latar dekoratif terang untuk section (pemutar, kuis, rangkuman): warna dasar lembut,
// pola titik halus, dan bentuk datar pudar di tepi agar tidak mengganggu konten di tengah.
const TONES = {
  sky: { base: '#EAF4F8', a: '#BFE0EE', b: '#F6DFA8', c: '#CDE9D6' },
  sand: { base: '#F6ECDB', a: '#F2D39A', b: '#F4C3B2', c: '#CFE6E2' },
  mint: { base: '#EEF6EE', a: '#CDE9D6', b: '#BFE0EE', c: '#F6DFA8' },
}

export function Backdrop({ tone = 'sky' }) {
  const t = TONES[tone] ?? TONES.sky
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" style={{ background: t.base }} aria-hidden="true">
      {/* pola titik halus */}
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(43,33,24,.07) 1.4px, transparent 1.6px)', backgroundSize: '24px 24px' }} />
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        {/* gelombang "tanah" lembut di bawah */}
        <path d="M0,88 C20,82 35,92 55,87 C75,82 88,90 100,85 L100,100 L0,100Z" fill={t.a} opacity=".45" />
        <path d="M0,93 C25,89 45,97 70,92 C85,89 93,94 100,92 L100,100 L0,100Z" fill={t.c} opacity=".55" />
      </svg>
      {/* bentuk datar di tepi */}
      <span className="absolute -left-16 top-[8%] h-56 w-56 rounded-full opacity-50" style={{ background: t.a }} />
      <span className="absolute -right-20 top-[30%] h-72 w-72 rounded-full opacity-40" style={{ background: t.b }} />
      <span className="absolute left-[6%] top-[62%] h-10 w-10 rotate-12 rounded-xl opacity-60 max-md:hidden" style={{ background: t.b }} />
      <span className="absolute right-[8%] top-[10%] h-6 w-6 rounded-full border-4 opacity-60 max-md:hidden" style={{ borderColor: t.c }} />
      <svg className="absolute left-[4%] top-[34%] h-12 w-12 opacity-50 max-md:hidden" viewBox="0 0 24 24">
        <path d="M12 2l2.6 6.4L21 9l-5 4.4L17.5 20 12 16.6 6.5 20 8 13.4 3 9l6.4-.6z" fill={t.b} />
      </svg>
      <svg className="absolute right-[5%] top-[70%] h-14 w-24 opacity-60 max-md:hidden" viewBox="0 0 96 48">
        <path d="M20 40h56a14 14 0 0 0 0-28 20 20 0 0 0-38-4A16 16 0 0 0 20 40z" fill="#fff" />
      </svg>
    </div>
  )
}
