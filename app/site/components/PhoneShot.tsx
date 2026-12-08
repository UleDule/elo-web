import Image from 'next/image'
import type { LangCode } from '@/app/i18n/types'
import { HOME, SHOT_ORDER, SHOT_SIZES, type ShotName } from '@/app/site/content/home.generated'

/**
 * Telefonen fra et av de ferdige butikkbildene (public/shots/<språk>/<n>.webp, laget
 * av scripts/bygg_forsideinnhold.py). Bildene er allerede skalert og pakket, så de
 * sendes som de er (unoptimized) og bruker ikke av bildekvoten hos Vercel.
 */
export function PhoneShot({
  lang,
  shot,
  preload = false,
  className = '',
  glow = 'rgba(184,90,255,0.28)',
}: {
  lang: LangCode
  shot: ShotName
  preload?: boolean
  className?: string
  /** Fargen på lyset bak bildet */
  glow?: string
}) {
  const n = SHOT_ORDER.indexOf(shot) + 1
  const [width, height] = SHOT_SIZES[lang][shot]
  const caption = HOME[lang].captions[shot]
  const alt = [caption.pre, caption.big, caption.post].filter(Boolean).join(' ')
  return (
    <div
      className={`rounded-[1.75rem] overflow-hidden ring-1 ring-white/10 ${className}`}
      style={{ boxShadow: `0 30px 70px -18px ${glow}, 0 0 44px -12px ${glow}` }}
    >
      <Image
        src={`/shots/${lang}/${n}.webp`}
        alt={alt}
        width={width}
        height={height}
        unoptimized
        preload={preload}
        loading={preload ? 'eager' : 'lazy'}
        className="block w-full h-auto"
      />
    </div>
  )
}
