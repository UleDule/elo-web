'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

/** Sann når elementet har vært synlig i vinduet. Brukes til å starte tegninger og bevegelse. */
export function useSeen<T extends Element>(margin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (typeof IntersectionObserver === 'undefined') {
      // Svært gamle nettlesere: vis innholdet med en gang
      const id = window.setTimeout(() => setSeen(true), 0)
      return () => window.clearTimeout(id)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { rootMargin: margin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [margin, seen])
  return [ref, seen] as const
}

/** Sann mens elementet er synlig i vinduet. Brukes til å stanse bevegelse ingen ser. */
export function useVisible<T extends Element>() {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) setVisible(e.isIntersecting)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, visible] as const
}

/** Sann når brukeren har bedt om mindre bevegelse. Usann på serveren og i første tegning. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribeMotion, readMotion, () => false)
}

const MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function subscribeMotion(listener: () => void) {
  const query = window.matchMedia(MOTION_QUERY)
  query.addEventListener('change', listener)
  return () => query.removeEventListener('change', listener)
}

function readMotion(): boolean {
  return window.matchMedia(MOTION_QUERY).matches
}

/**
 * Innholdet kommer mykt inn første gang det rulles fram.
 *
 * Serveren sender innholdet helt synlig, så det leses uten JavaScript, av søkemotorer
 * og av skjermlesere. Først når siden kjører, skjules det som ligger nedenfor vinduet,
 * og det vises igjen når det rulles fram. Det som allerede er i vinduet, røres ikke.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: React.ReactNode
  className?: string
  /** Forsinkelse i millisekunder, til rekker av kort som skal komme etter hverandre */
  delay?: number
  as?: 'div' | 'li' | 'section'
}) {
  const ref = useRef<HTMLElement>(null)
  const [state, setState] = useState<'still' | 'wait' | 'in'>('still')

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia(MOTION_QUERY).matches) return
    // Er det allerede i vinduet (også så vidt), står det i ro
    if (el.getBoundingClientRect().top < window.innerHeight) return
    let frame = window.requestAnimationFrame(() => {
      frame = 0
      setState((s) => (s === 'still' ? 'wait' : s))
    })
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState('in')
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  const stateClass = state === 'wait' ? 'reveal-wait' : state === 'in' ? 'reveal-in' : ''
  const Element = Tag as React.ElementType
  return (
    <Element
      ref={ref}
      className={`${className} ${stateClass}`.trim()}
      style={state === 'in' && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Element>
  )
}
