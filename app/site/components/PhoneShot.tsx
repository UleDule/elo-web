import Image from 'next/image'
import type { LangCode } from '@/app/i18n/types'
import { FLOW, light } from '@/app/site/colors'
import { HOME, type ShotName } from '@/app/site/content/home.generated'
import { PHONES } from '@/app/site/content/phones.generated'

// Plassen i fargeflyten: samme rekkefølge som bildene står i butikkene.
const FLOW_INDEX: Record<ShotName, number> = {
  rangering: 0,
  registrer: 1,
  statistikk: 2,
  chat: 3,
  oversikt: 4,
  inviter: 5,
}

/**
 * Telefonen fra et av butikkbildene, uten bakgrunn (public/phones/<språk>/<skjerm>.webp,
 * laget av scripts/bygg_telefoner.py). Rammen her har telefonens form, så bredden du
 * setter med className er telefonens bredde. Det som stikker ut av telefonen (radene i
 * rangeringen, pallen, kurven) ligger utenfor rammen, og bak står et lys i bildets farge.
 * Bildene er allerede skalert og pakket, så de sendes som de er (unoptimized).
 */
export function PhoneShot({
  lang,
  shot,
  preload = false,
  className = '',
  glow = 0.4,
}: {
  lang: LangCode
  shot: ShotName
  preload?: boolean
  className?: string
  /** Styrken på lyset bak telefonen. 0 gir ingen lys. */
  glow?: number
}) {
  const box = PHONES[lang][shot]
  const caption = HOME[lang].captions[shot]
  const alt = [caption.pre, caption.big, caption.post].filter(Boolean).join(' ')
  return (
    <div className={`phone ${className}`} style={{ aspectRatio: `${box.pw} / ${box.ph}` }}>
      {glow > 0 && (
        <span className="phone-light" aria-hidden="true" style={{ background: light(FLOW[FLOW_INDEX[shot]], glow) }} />
      )}
      <Image
        src={`/phones/${lang}/${shot}.webp`}
        alt={alt}
        width={box.w}
        height={box.h}
        unoptimized
        preload={preload}
        loading={preload ? 'eager' : 'lazy'}
        draggable={false}
        className="phone-img"
        style={{
          left: `${(-box.x / box.pw) * 100}%`,
          top: `${(-box.y / box.ph) * 100}%`,
          width: `${(box.w / box.pw) * 100}%`,
        }}
      />
    </div>
  )
}
