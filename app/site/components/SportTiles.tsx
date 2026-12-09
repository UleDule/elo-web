/* eslint-disable @next/next/no-img-element -- SVG, sendes som den er */
import Link from 'next/link'
import { SPORTS, href, type Locale, type SportSlug } from '@/app/site/config'
import { BANNER_FOCUS } from '@/app/site/mock/data'

/**
 * Lenkene til idrettssidene, som fliser med idrettens banner og navnet oppå.
 * Slik ser toppen av et scoreboard med eget bannerbilde ut i appen.
 */
export function SportTiles({
  locale,
  names,
  exclude,
  className = '',
}: {
  locale: Locale
  names: Record<SportSlug, string>
  /** Idretten siden selv handler om */
  exclude?: SportSlug
  className?: string
}) {
  return (
    <ul className={`grid gap-3 ${className}`}>
      {SPORTS.filter((s) => s.slug !== exclude).map((s) => (
        <li key={s.slug}>
          <Link href={href(locale, s.slug)} className="sport-tile">
            <img src={`/banners/${s.slug}.svg`} alt="" loading="lazy" style={{ objectPosition: BANNER_FOCUS[s.slug] }} />
            <span className="sport-tile-name">
              {names[s.slug]}
              <Arrow className="w-4 h-4 text-white/85" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Pil mot neste side. Snur i språk som leses fra høyre. */
export function Arrow({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={`${className} rtl:rotate-180 shrink-0`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M11.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.4-1.4l3.3-3.3H3a1 1 0 1 1 0-2h11.6l-3.3-3.3a1 1 0 0 1 0-1.4z" />
    </svg>
  )
}
