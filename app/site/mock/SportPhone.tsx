import { FLOW, TONE_INDEX, light, type Tone } from '@/app/site/colors'
import type { SportSlug } from '@/app/site/config'
import { BANNER_FOCUS, BANNER_ZOOM, SPORT_CAST, appStrings } from './data'
import { poppins } from './fonts'
import { SportBoard } from './SportBoard'

/**
 * Telefonen i toppen av en idrettsside: et scoreboard for idretten, med idrettens
 * banner bak toppen og egne spillere. Banneret er en Premium-funksjon i appen, så
 * det står en liten lapp ved det.
 */
export function SportPhone({
  sport,
  lang,
  tone,
  className = '',
}: {
  sport: SportSlug
  lang: string
  tone: Tone
  className?: string
}) {
  const t = appStrings(lang)
  const players = SPORT_CAST[sport]
  const title = t.listName[sport]
  const color = FLOW[TONE_INDEX[tone]]
  const label = `${title}. ${players
    .slice(0, 5)
    .map((p, i) => `${i + 1}. ${p.name} ${p.elo}`)
    .join(', ')}`
  return (
    <div className={`mock ${poppins.variable} ${className}`} style={{ '--ring': color } as React.CSSProperties}>
      <span className="phone-light" aria-hidden="true" style={{ background: light(color, 0.45) }} />
      <SportBoard
        title={title}
        banner={`/banners/${sport}.svg`}
        bannerFocus={BANNER_FOCUS[sport]}
        bannerZoom={BANNER_ZOOM[sport]}
        players={players}
        label={label}
      />
      <span className="mock-note" style={{ top: '-0.85rem', insetInlineEnd: '-1.25rem' }}>
        {t.ownBanner} <b>{t.premium}</b>
      </span>
    </div>
  )
}
