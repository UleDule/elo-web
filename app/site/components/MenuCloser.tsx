'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Lukker de åpne menyene i toppen (details.site-menu) når man klikker eller trykker
 * utenfor dem, trykker Escape, går til en annen side, eller kommer tilbake til siden
 * med tilbakeknappen. Menyene virker uten JavaScript; dette legger bare til lukkingen.
 */
export function MenuCloser() {
  const pathname = usePathname()

  // Next bytter side uten ny lasting, og da kan den åpne menyen bli stående
  useEffect(() => {
    document.querySelectorAll<HTMLDetailsElement>('details.site-menu[open]').forEach((d) => {
      d.open = false
    })
  }, [pathname])

  useEffect(() => {
    const closeAll = (except?: Element | null) => {
      document.querySelectorAll<HTMLDetailsElement>('details.site-menu[open]').forEach((d) => {
        if (d !== except) d.open = false
      })
    }
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null
      closeAll(target?.closest('details.site-menu'))
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const open = document.querySelector<HTMLDetailsElement>('details.site-menu[open]')
      if (!open) return
      closeAll()
      open.querySelector('summary')?.focus()
    }
    const onPageShow = () => closeAll()
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('pageshow', onPageShow)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pageshow', onPageShow)
    }
  }, [])
  return null
}
