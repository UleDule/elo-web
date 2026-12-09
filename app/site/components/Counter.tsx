'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Tallet teller seg fram til ny verdi, som når ratingen oppdateres i appen.
 * Har brukeren bedt om mindre bevegelse, byttes tallet rett.
 */
export function Counter({ value, duration = 520 }: { value: number; duration?: number }) {
  const [shown, setShown] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    const start = from.current
    if (start === value) return
    const length = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duration
    const began = performance.now()
    let frame = window.requestAnimationFrame(function step(now: number) {
      const progress = length === 0 ? 1 : Math.min(1, (now - began) / length)
      const eased = 1 - Math.pow(1 - progress, 3)
      setShown(Math.round(start + (value - start) * eased))
      if (progress < 1) frame = window.requestAnimationFrame(step)
      else from.current = value
    })
    return () => {
      window.cancelAnimationFrame(frame)
      from.current = value
    }
  }, [value, duration])
  return <>{shown}</>
}
