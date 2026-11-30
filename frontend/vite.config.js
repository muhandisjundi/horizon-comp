import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Saat pengembangan, /api/* diteruskan ke backend lokal (npm run dev:backend, port 3001).
    // Di produksi, alamat backend diatur lewat VITE_API_URL (lihat src/lib/api.js).
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        configure: (proxy) => {
          // Permintaan lewat proxy dianggap satu asal; buang header Origin agar
          // pemeriksaan CORS backend tidak bergantung pada port Vite (5173/5174).
          proxy.on('proxyReq', (req) => req.removeHeader('origin'))
        },
      },
    },
  },
})
