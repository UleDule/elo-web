'use client'

const APP_STORE_URL =
  'https://apps.apple.com/app/elo-rankings/id6749603706'
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.nordicworks.elorankings'

export default function ClaimButton({ code, label }: { code: string; label: string }) {
  const handleClick = () => {
    const ua = navigator.userAgent
    const isAndroid = /Android/i.test(ua)
    const isIOS = /iPhone|iPad|iPod/i.test(ua)

    if (isAndroid) {
      const fallback = encodeURIComponent(PLAY_STORE_URL)
      const intentUrl =
        `intent://elorankings.com/claim/${code}` +
        `#Intent;scheme=https;package=com.nordicworks.elorankings;` +
        `S.browser_fallback_url=${fallback};end`
      window.location.href = intentUrl
      return
    }

    if (isIOS) {
      window.location.href = `elorankings://claim/${code}`
      setTimeout(() => {
        if (!document.hidden) {
          window.location.href = APP_STORE_URL
        }
      }, 1500)
      return
    }

    window.location.href = '/get'
  }

  return (
    <button type="button" onClick={handleClick} className="inv-join">
      {label}
    </button>
  )
}
