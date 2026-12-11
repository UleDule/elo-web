import Link from 'next/link'
import { dictionaryFor } from '@/app/i18n'
import {
  APP_STORE_URL,
  DEFAULT_LOCALE,
  PLAY_STORE_URL,
  SITE_NAME,
  SPORTS,
  href,
  type Locale,
} from '@/app/site/config'
import '@/app/site/site.css'
import { FLOW, FLOW_TEXT, TONE_INDEX, type Tone } from '@/app/site/colors'
import { contentFor } from '@/app/site/content'
import { HOME } from '@/app/site/content/home.generated'
import { localesFor, type PageKey } from '@/app/site/seo'
import { AppIcon } from './Brand'
import { MenuCloser } from './MenuCloser'

/**
 * Rammen rundt innholdssidene: bakgrunn, topp med meny og språkvelger, og bunn med
 * lenker. Støtte og personvern finnes bare på engelsk, så de lenkene går dit.
 * tone er sidens farge i fargeflyten: den styrer lyset i bakgrunnen og småtekster.
 * page er null for sider som bare finnes på engelsk (støtte og personvern): da har
 * toppen ingen språkvelger.
 */
export function SiteShell({
  locale,
  page,
  tone = 'purple',
  children,
}: {
  locale: Locale
  page: PageKey | null
  tone?: Tone
  children: React.ReactNode
}) {
  const i = TONE_INDEX[tone]
  return (
    <div
      className="site min-h-screen flex flex-col overflow-x-clip"
      style={{ '--tone': FLOW[i], '--tone-2': FLOW_TEXT[i + 1] } as React.CSSProperties}
    >
      {/* Rolig bevegelse bak toppen av siden */}
      <div className="aurora" aria-hidden="true">
        <span className="aurora-a" />
        <span className="aurora-b" />
        <span className="aurora-c" />
      </div>
      <SiteHeader locale={locale} page={page} />
      <MenuCloser />
      <main className="flex-1 w-full">{children}</main>
      <SiteFooter locale={locale} />
    </div>
  )
}

/** Appikonet og navnet. Lenker til forsiden. */
function Logo({ locale }: { locale: Locale }) {
  return (
    <Link href={href(locale)} className="flex items-center gap-2.5 md:gap-3 shrink-0">
      <AppIcon size={40} />
      <span className="text-lg md:text-[1.375rem] font-extrabold tracking-tight text-white">{SITE_NAME}</span>
    </Link>
  )
}

function SiteHeader({ locale, page }: { locale: Locale; page: PageKey | null }) {
  const content = contentFor(locale.lang)
  const t = dictionaryFor(locale.lang)
  const languages = page === null ? [] : localesFor(page)
  const navLink =
    'rounded-lg px-3 py-2 text-sm font-medium text-text/85 hover:text-white hover:bg-white/5 transition-colors'

  return (
    <header className="relative z-30 w-full px-4 sm:px-6">
      {/* Høyden er stilt inn sammen med bannerne på idrettssidene (scripts/nettleser/
          banner_avstand.py): endres den, må den kontrollen kjøres. */}
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 h-16 md:h-[4.5rem]">
        <Logo locale={locale} />
        <nav className="flex items-center gap-1" aria-label={SITE_NAME}>
          {content && (
            <>
              <Link href={href(locale, 'elo-rating')} className={`hidden md:inline-flex ${navLink}`}>
                {content.common.nav.eloRating}
              </Link>
              <Link href={href(locale, 'leaderboard')} className={`hidden md:inline-flex ${navLink}`}>
                {content.leaderboard.navName}
              </Link>
              <Menu label={content.common.nav.sports} className="hidden md:block">
                {SPORTS.map((s) => (
                  <MenuLink key={s.slug} href={href(locale, s.slug)} current={page === s.slug}>
                    {content.common.sportNames[s.slug]}
                  </MenuLink>
                ))}
              </Menu>
              {/* Smale skjermer: alt i én meny */}
              <Menu label={<MenuIcon />} ariaLabel={SITE_NAME} className="md:hidden" caret={false}>
                <MenuLink href={href(locale, 'elo-rating')} current={page === 'elo-rating'}>
                  {content.common.nav.eloRating}
                </MenuLink>
                <MenuLink href={href(locale, 'leaderboard')} current={page === 'leaderboard'}>
                  {content.leaderboard.navName}
                </MenuLink>
                {SPORTS.map((s) => (
                  <MenuLink key={s.slug} href={href(locale, s.slug)} current={page === s.slug}>
                    {content.common.sportNames[s.slug]}
                  </MenuLink>
                ))}
                <MenuLink href="/support">{content.common.nav.support}</MenuLink>
              </Menu>
            </>
          )}
          {page !== null && (
            <Menu
              label={
                <>
                  {/* Smale telefoner: språkkoden i stedet for navnet, så toppen får plass */}
                  <GlobeIcon />
                  <span className="hidden min-[400px]:inline">{locale.name}</span>
                  <span className="min-[400px]:hidden uppercase">{locale.path || locale.lang}</span>
                </>
              }
              ariaLabel={t.language}
            >
              {languages.map((l) => (
                <MenuLink
                  key={l.lang}
                  href={href(l, page)}
                  current={l.lang === locale.lang}
                  lang={l.htmlLang}
                  dir={l.dir}
                >
                  {l.name}
                </MenuLink>
              ))}
            </Menu>
          )}
        </nav>
      </div>
    </header>
  )
}

/**
 * Nedtrekksmeny uten JavaScript. name gjør at bare én meny er åpen om gangen.
 * MenuCloser lukker den når man klikker utenfor eller trykker Escape.
 */
function Menu({
  label,
  ariaLabel,
  children,
  className = '',
  caret = true,
}: {
  label: React.ReactNode
  ariaLabel?: string
  children: React.ReactNode
  className?: string
  caret?: boolean
}) {
  return (
    <details name="site-menu" className={`site-menu relative ${className}`}>
      <summary
        aria-label={ariaLabel}
        className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-text/85 hover:text-white hover:bg-white/5 transition-colors select-none"
      >
        {label}
        {caret && (
          <svg
            className="site-menu-caret w-3.5 h-3.5 opacity-70 transition-transform"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z" />
          </svg>
        )}
      </summary>
      <div
        className="absolute end-0 top-full mt-2 min-w-48 max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-xl p-1.5 shadow-2xl"
        style={{ background: '#1D1238', border: '1px solid rgba(196,160,255,0.26)' }}
      >
        {children}
      </div>
    </details>
  )
}

function MenuLink({
  href: to,
  current = false,
  children,
  lang,
  dir,
}: {
  href: string
  current?: boolean
  children: React.ReactNode
  lang?: string
  dir?: 'ltr' | 'rtl'
}) {
  // Retningen står på teksten, ikke på lenken: da står alle navnene langs samme kant
  // som resten av menyen, også det arabiske.
  return (
    <Link
      href={to}
      prefetch={false}
      lang={lang}
      aria-current={current ? 'page' : undefined}
      className={`block rounded-lg px-3 py-2 [@media(max-height:700px)]:py-1.5 text-sm whitespace-nowrap transition-colors ${
        current ? 'bg-primary/15 text-white font-semibold' : 'text-text/85 hover:bg-white/5 hover:text-white'
      }`}
    >
      {dir ? <span dir={dir}>{children}</span> : children}
    </Link>
  )
}

export function SiteFooter({ locale }: { locale: Locale }) {
  // Språk uten egne tekster til menyen får de engelske lenkenavnene til støtte og
  // personvern (sidene er på engelsk uansett).
  const content = contentFor(locale.lang)
  const english = contentFor(DEFAULT_LOCALE.lang)!
  const tagline = HOME[locale.lang].subtitle
  const linkClass = 'text-sm text-muted hover:text-white transition-colors'
  const heading = 'text-xs font-semibold uppercase tracking-wider text-text/60 mb-3'

  return (
    <footer className="relative w-full mt-24 px-4 sm:px-6" style={{ borderTop: '1px solid var(--site-line)' }}>
      <div className="max-w-6xl mx-auto py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo locale={locale} />
          <p className="mt-3 text-sm text-muted">{tagline}</p>
        </div>

        {content && (
          <div>
            <p className={heading}>{content.common.footer.explore}</p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href={href(locale, 'elo-rating')} className={linkClass}>
                  {content.common.learn.eloTitle}
                </Link>
              </li>
              <li>
                <Link href={href(locale, 'leaderboard')} className={linkClass}>
                  {content.leaderboard.navName}
                </Link>
              </li>
              {SPORTS.map((s) => (
                <li key={s.slug}>
                  <Link href={href(locale, s.slug)} className={linkClass}>
                    {content.common.sportNames[s.slug]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <p className={heading}>{(content ?? english).common.footer.help}</p>
          <ul className="flex flex-col gap-2">
            <li>
              <Link href="/support" className={linkClass} hrefLang="en">
                {(content ?? english).common.nav.support}
              </Link>
            </li>
            <li>
              <Link href="/privacy" className={linkClass} hrefLang="en">
                {(content ?? english).common.nav.privacy}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className={heading}>{dictionaryFor(locale.lang).download}</p>
          <ul className="flex flex-col gap-2">
            <li>
              <a href={APP_STORE_URL} className={linkClass}>
                App Store
              </a>
            </li>
            <li>
              <a href={PLAY_STORE_URL} className={linkClass}>
                Google Play
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto pb-8 text-xs text-muted/70">&copy; {SITE_NAME}</div>
    </footer>
  )
}

function GlobeIcon() {
  return (
    <svg
      className="hidden min-[350px]:block w-4 h-4 opacity-80"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}
