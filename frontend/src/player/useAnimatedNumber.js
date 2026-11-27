import { useCallback, useEffect, useRef, useState } from 'react'
import { tween } from '../lib/svg'

/**
 * Angka yang bisa dianimasikan (tween) atau diset langsung.
 * `animateTo(to, 0)` = langsung; `animateTo(to, ms)` = tween dari nilai saat ini.
 * Nilai terkini juga tersedia sinkron lewat `ref.current` agar beberapa
 * panggilan berurutan dalam satu event membaca nilai yang benar.
 */
export function useAnimatedNumber(initial) {
  const [value, setValue] = useState(initial)
  const ref = useRef(initial)
  const cancel = useRef(null)

  const animateTo = useCallback((to, duration = 0) => {
    cancel.current?.()
    cancel.current = null
    if (!duration) {
      ref.current = to
      setValue(to)
      return
    }
    cancel.current = tween(ref.current, to, duration, (v) => {
      ref.current = v
      setValue(v)
    })
  }, [])

  useEffect(() => () => cancel.current?.(), [])

  return [value, animateTo, ref]
}
