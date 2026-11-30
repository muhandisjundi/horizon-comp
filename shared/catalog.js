// Daftar nama aset yang tersedia di pustaka. Dipakai bersama oleh skema zod
// (untuk validasi JSON keluaran AI) dan oleh registri komponen (lihat index.js),
// sehingga keduanya tidak bisa saling tidak sinkron tanpa ketahuan.

export const BACKGROUND_NAMES = ['konstruksi', 'sejarah', 'alam']

export const PROP_NAMES = [
  'crane', 'mixer', 'cone', 'bricks', 'pillar',
  'flag', 'building', 'tree',
  'mountain', 'cloud', 'sun', 'sea',
]

export const EXPRESSIONS = ['neutral', 'happy', 'confused', 'surprised', 'think']

export const HAIR_STYLES = ['short', 'long', 'none']
export const HATS = ['none', 'helm', 'peci']
export const ITEMS = ['none', 'clipboard', 'flag', 'beaker']

export const BOARD_TYPES = ['LineChart', 'Timeline', 'FlowChain']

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
