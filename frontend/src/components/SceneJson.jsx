// Tampilan JSON scene; baris dialog yang sedang diputar disorot.
const KEYS = ['background', 'props', 'extras', 'board']

export function SceneJson({ scene, activeLine }) {
  const j = (o) => JSON.stringify(o)
  return (
    <section className="mt-4 rounded-[14px] border border-line bg-paper px-[18px] py-4">
      <h2 className="mb-1 mt-0 text-[15px] font-bold">JSON scene untuk materi yang sedang diputar</h2>
      <p className="mb-3 mt-0 text-[13px] leading-relaxed text-muted">
        Di produk sebenarnya, inilah keluaran Claude API yang divalidasi zod. Kerangkanya sama untuk semua materi, isinya berbeda.
      </p>
      <pre className="m-0 max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-[10px] bg-frame p-3.5 font-mono text-xs leading-[1.65] text-[#E9DCC6]">
        {'{\n'}
        {KEYS.map((k) => (
          <span key={k}>
            {'  '}
            <span className="text-[#8DD0DC]">"{k}"</span>: {j(scene[k])},{'\n'}
          </span>
        ))}
        {'  '}
        <span className="text-[#8DD0DC]">"lines"</span>: [{'\n'}
        {scene.lines.map((l, i) => (
          <span key={i} className={`-mx-1 block rounded px-1 ${i === activeLine ? 'bg-[#4A3A1C] text-[#FFE19A]' : ''}`}>
            {'    '}
            {j(l)}
            {i < scene.lines.length - 1 ? ',' : ''}
          </span>
        ))}
        {'  ],\n  '}
        <span className="text-[#8DD0DC]">"explore"</span>: {j(scene.explore)},{'\n  '}
        <span className="text-[#8DD0DC]">"quiz"</span>: {j(scene.quiz)}
        {'\n}'}
      </pre>
    </section>
  )
}
