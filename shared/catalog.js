// Daftar nama yang sah di pustaka. Dipakai bersama oleh skema zod (validasi JSON
// keluaran AI), prompt agent, dan registri komponen frontend.
// Nama latar & properti diambil dari shared/assets.js (tempat menambah aset baru).
import { BACKGROUNDS, PROPS } from './assets.js'

export const BACKGROUND_NAMES = BACKGROUNDS.map((b) => b.name)
export const PROP_NAMES = PROPS.map((p) => p.name)

export const EXPRESSIONS = ['neutral', 'happy', 'confused', 'surprised', 'think']

export const HAIR_STYLES = ['short', 'long', 'none']
export const HATS = ['none', 'helm', 'peci']
export const ITEMS = ['none', 'clipboard', 'flag', 'beaker']

export const BOARD_TYPES = ['LineChart', 'Timeline', 'FlowChain', 'Steps', 'ConceptMap', 'Compare', 'BarChart', 'CodeBlock', 'PhoneMockup']

/**
 * Transisi antar scene yang bisa dijalankan pemutar.
 * cut = potong langsung, fade = memudar, pan = kamera bergeser ke latar baru,
 * zoom = kamera mendekat lalu berganti, walk = maskot berjalan keluar lalu masuk di latar baru.
 */
export const TRANSITIONS = ['cut', 'fade', 'pan', 'zoom', 'walk']

/** Jenjang pendidikan sasaran materi. */
export const LEVELS = ['SD', 'SMP', 'SMA', 'kuliah', 'umum']

/** Batas jumlah scene per materi (Agent 1 diarahkan ke 5–9 sesuai kerumitan). */
export const SCENE_LIMITS = { min: 3, max: 13, targetMin: 5, targetMax: 9 }

/** Maskot pengajar tetap: Profesor Juna. Tokoh tambahan tidak boleh memakai id ini. */
export const MASCOT_ID = 'juna'
export const MASCOT_NAME = 'Profesor Juna'
/** Warna label nama maskot di takarir. */
export const MASCOT_TAG = '#F2B134'

/** Ukuran panggung (viewBox SVG) dalam satuan pengguna. */
export const STAGE_W = 960
export const STAGE_H = 540
