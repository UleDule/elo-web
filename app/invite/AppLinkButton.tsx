'use client'

import { useEffect, useRef, useState } from 'react'

const APP_STORE_URL = 'https://apps.apple.com/app/elo-rankings/id6749603706'
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.nordicworks.elorankings'

// Nettleserne inne i Messenger, Facebook og Instagram sender ikke app-lenken
// videre til appen (bekreftet i Messenger på Android 18. des 2026). Knappen
// gjør da ingenting, og siden ser ut til å henge. Der viser vi i stedet hvordan
// man åpner siden i den vanlige nettleseren, der knappen virker.
const META_IN_APP = /FBAN|FBAV|FB_IAB|Instagram/i

type Props = {
  kind: 'join' | 'claim'
  code: string
  label: string
  // «Har du ikke appen? Vi tar deg til butikken.»
  storeNote: string
  // «Skjer det ingenting? Åpne siden i nettleseren ...»
  browserHint: string
  noteClassName?: string
}

export function AppLinkButton({
  kind,
  code,
  label,
  storeNote,
  browserHint,
  noteClassName = '',
}: Props) {
  // Settes etter første tegning, så server og nettleser tegner det samme først.
  const [inApp, setInApp] = useState(false)
  const [stuck, setStuck] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    setInApp(META_IN_APP.test(navigator.userAgent))
    return () => window.clearTimeout(timer.current)
  }, [])

  const handleClick = () => {
    const ua = navigator.userAgent
    const isAndroid = /Android/i.test(ua)
    const isIOS = /iPhone|iPad|iPod/i.test(ua)
    const metaInApp = META_IN_APP.test(ua)

    // Står siden fortsatt synlig etter en stund, åpnet ikke appen seg.
    const ifStillHere = (ms: number, then: () => void) => {
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => {
        if (!document.hidden) then()
      }, ms)
    }

    if (isAndroid) {
      const fallback = encodeURIComponent(PLAY_STORE_URL)
      window.location.href =
        `intent://elorankings.com/${kind}/${code}` +
        `#Intent;scheme=https;package=com.nordicworks.elorankings;` +
        `S.browser_fallback_url=${fallback};end`
      ifStillHere(2000, () => setStuck(true))
      return
    }

    if (isIOS) {
      window.location.href = `elorankings://${kind}/${code}`
      // I Metas nettleser kan lenken være stoppet selv om appen finnes.
      // Butikken ville da bare vist «Åpne», og invitasjonen hadde gått tapt.
      ifStillHere(1500, () => {
        if (metaInApp) setStuck(true)
        else window.location.href = APP_STORE_URL
      })
      return
    }

    window.location.href = '/get'
  }

  const showHint = inApp || stuck

  return (
    <>
      <button type="button" onClick={handleClick} className="inv-join">
        {label}
      </button>
      <p
        className={`inv-note mt-3 ${stuck ? 'is-stuck' : ''} ${noteClassName}`}
        aria-live="polite"
      >
        {showHint ? browserHint : storeNote}
      </p>
    </>
  )
}
