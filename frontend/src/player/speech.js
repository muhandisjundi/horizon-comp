// Suara dialog memakai Web Speech API (suara bawaan browser/perangkat, gratis, tanpa server).
// Bila browser tidak punya suara bahasa Indonesia, pemutar tetap jalan tanpa suara.
import { useEffect, useState } from 'react'

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
export const SPEECH_SUPPORTED = !!synth && typeof window.SpeechSynthesisUtterance === 'function'

// Nama suara yang umum di perangkat (Edge/Windows/Chrome/Android/macOS).
const MALE = /ardi|andika|male|pria|laki/i
const FEMALE = /gadis|damayanti|google|female|wanita|perempuan/i

/** Daftar suara bahasa Indonesia yang tersedia (dimuat async oleh browser). */
export function useIndonesianVoices() {
  const [voices, setVoices] = useState(() => (SPEECH_SUPPORTED ? filterId(synth.getVoices()) : []))
  useEffect(() => {
    if (!SPEECH_SUPPORTED) return
    const update = () => setVoices(filterId(synth.getVoices()))
    update()
    synth.addEventListener('voiceschanged', update)
    return () => synth.removeEventListener('voiceschanged', update)
  }, [])
  return voices
}

function filterId(list) {
  // Suara "Online (Natural)" di Edge biasanya paling enak didengar → taruh di depan.
  return list
    .filter((v) => v.lang?.toLowerCase().startsWith('id'))
    .sort((a, b) => Number(/natural|online/i.test(b.name)) - Number(/natural|online/i.test(a.name)))
}

/**
 * Menentukan suara & nada untuk setiap pembicara.
 * @param {SpeechSynthesisVoice[]} voices  suara bahasa Indonesia
 * @param {string|null} preferred          nama suara pilihan pengguna untuk maskot (atau null = otomatis)
 * @param {Array} extras                    tokoh tambahan (untuk menebak suara perempuan dari rambut panjang)
 * @param {string} mascotId
 */
export function makeVoiceMap(voices, preferred, extras, mascotId) {
  if (!voices.length) return null
  const male = voices.find((v) => MALE.test(v.name))
  const female = voices.find((v) => FEMALE.test(v.name) && !MALE.test(v.name))
  const mascotVoice = voices.find((v) => v.name === preferred) ?? male ?? voices[0]
  const map = { [mascotId]: { voice: mascotVoice, pitch: 0.95 } }
  extras.forEach((x, i) => {
    const wantsFemale = x.fig?.hair?.style === 'long'
    const pick = (wantsFemale ? female : male) ?? voices.find((v) => v !== mascotVoice) ?? mascotVoice
    // Bila suaranya sama dengan maskot, bedakan lewat nada.
    map[x.id] = { voice: pick, pitch: pick === mascotVoice ? 1.25 + i * 0.1 : 1.05 }
  })
  return map
}

let token = 0

/**
 * Membacakan teks. `onEnd` dipanggil sekali saat selesai (atau gagal), dan TIDAK dipanggil
 * bila dibatalkan oleh speak()/stopSpeech() berikutnya.
 */
export function speak(text, { voice, pitch = 1, rate = 1 }, onEnd) {
  if (!SPEECH_SUPPORTED) return
  const my = ++token
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.voice = voice
  u.lang = voice?.lang ?? 'id-ID'
  u.pitch = pitch
  u.rate = Math.min(2, Math.max(0.5, rate))
  const done = () => {
    if (my === token) onEnd?.()
  }
  u.onend = done
  u.onerror = done
  synth.speak(u)
}

export function stopSpeech() {
  if (!SPEECH_SUPPORTED) return
  token++
  synth.cancel()
}

/** Pengaturan suara yang diingat browser (aman bila localStorage tidak tersedia). */
export function loadVoiceSettings() {
  try {
    const s = JSON.parse(localStorage.getItem('juna.voice') ?? '{}')
    return { enabled: s.enabled !== false, preferred: s.preferred ?? null }
  } catch {
    return { enabled: true, preferred: null }
  }
}

export function saveVoiceSettings(s) {
  try {
    localStorage.setItem('juna.voice', JSON.stringify(s))
  } catch {
    /* abaikan: mode privat / penyimpanan diblokir */
  }
}
