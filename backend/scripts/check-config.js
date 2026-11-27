// Memeriksa konfigurasi .env tanpa memanggil API berbayar.
// Jalankan: npm run check
import { getConfig } from '../lib/config.js'

try {
  const cfg = getConfig()
  const show = (chain) => chain.map((r) => `${r.provider}:${r.model}`).join('  →  cadangan: ')
  console.log('Sutradara :', show(cfg.agents.sutradara))
  console.log('Animator  :', show(cfg.agents.animator))
  console.log('Kunci     : claude', cfg.keys.claude ? 'ada' : 'BELUM', '| gemini', cfg.keys.gemini ? 'ada' : 'BELUM')
  console.log('Origin    :', cfg.allowedOrigins.join(', '))

  const problems = []
  for (const [agent, chain] of Object.entries(cfg.agents)) {
    for (const r of chain) {
      if (!cfg.keys[r.provider]) problems.push(`${agent} memakai ${r.provider}, tapi kuncinya belum diisi`)
      if (/ISI_NAMA_MODEL/.test(r.model)) problems.push(`${agent}: nama model masih placeholder (${r.model})`)
    }
  }
  if (problems.length) {
    console.log('\nPerlu dibereskan:\n- ' + problems.join('\n- '))
    process.exitCode = 1
  } else console.log('\nKonfigurasi OK.')
} catch (e) {
  console.error('Konfigurasi salah:', e.message)
  process.exitCode = 1
}
