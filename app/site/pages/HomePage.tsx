import Link from 'next/link'
import { dictionaryFor } from '@/app/i18n'
import { SITE_NAME, SPORTS, href, type Locale } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { HOME, type HomeContent, type ShotName } from '@/app/site/content/home.generated'
import { DownloadBand } from '@/app/site/components/Blocks'
import { Headline, PlainHeadline, type Tone } from '@/app/site/components/Headline'
import { JsonLd } from '@/app/site/components/JsonLd'
import { PhoneShot } from '@/app/site/components/PhoneShot'
import { SiteShell } from '@/app/site/components/SiteShell'
import { DownloadQr, StoreButtons } from '@/app/site/components/StoreButtons'
import { homeJsonLd } from '@/app/site/seo'

// Forsiden på alle 17 språk. Tekstene er de godkjente butikktekstene, og overskriftene
// er de godkjente bildeoverskriftene (app/site/content/home.generated.ts).
// Hver rad: bildet fra butikken, overskriften fra samme bilde og avsnittet som hører til.
const ROWS: { shot: ShotName; text: keyof HomeContent; tone: Tone; glow: string }[] = [
  { shot: 'registrer', text: 'create', tone: 'lilac', glow: 'rgba(195,107,255,0.30)' },
  { shot: 'statistikk', text: 'premium', tone: 'pink', glow: 'rgba(240,80,155,0.26)' },
  { shot: 'chat', text: 'chat', tone: 'coral', glow: 'rgba(255,107,107,0.24)' },
  { shot: 'oversikt', text: 'free', tone: 'orange', glow: 'rgba(255,159,46,0.24)' },
  { shot: 'inviter', text: 'guest', tone: 'gold', glow: 'rgba(245,184,0,0.22)' },
]

export function HomePage({ locale }: { locale: Locale }) {
  const store = HOME[locale.lang]
  const content = contentFor(locale.lang)
  const t = dictionaryFor(locale.lang)
  const scanLabel = content?.common.download.scan ?? t.download

  return (
    <SiteShell locale={locale} page="">
      <JsonLd data={homeJsonLd(locale)} />

      {/* Toppen: hva appen er, og nedlasting */}
      <section className="w-full px-4 sm:px-6 pt-8 sm:pt-14 pb-16">
        <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 items-center">
          <div>
            <Headline as="h1" size="hero" tone="purple" text={store.captions.rangering} srPrefix={`${SITE_NAME}:`} />
            <p className="mt-7 text-lg sm:text-xl leading-relaxed text-text max-w-xl">{store.intro}</p>
            <p className="mt-4 text-base leading-relaxed text-muted max-w-xl">{store.elo}</p>
            <div className="mt-9 flex items-center gap-8">
              <StoreButtons />
              <DownloadQr label={scanLabel} />
            </div>
          </div>
          <PhoneShot lang={locale.lang} shot="rangering" preload className="w-full max-w-[21rem] mx-auto lg:max-w-sm" />
        </div>
      </section>

      {/* Det appen gjør, ett bilde og ett avsnitt om gangen */}
      <section className="w-full px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-20 sm:gap-28 py-10">
          {ROWS.map((row, i) => (
            <div key={row.shot} className="grid gap-9 md:grid-cols-2 md:gap-16 items-center">
              <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                <Headline text={store.captions[row.shot]} tone={row.tone} />
                <p className="mt-6 text-base sm:text-lg leading-relaxed text-text/90">{store[row.text] as string}</p>
              </div>
              <PhoneShot
                lang={locale.lang}
                shot={row.shot}
                glow={row.glow}
                className={`w-full max-w-[19rem] mx-auto ${i % 2 === 1 ? 'md:order-1' : ''}`}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Lenker til ELO-siden og idrettssidene, på språkene der de finnes */}
      {content && (
        <section className="w-full px-4 sm:px-6 mt-24">
          <div className="max-w-5xl mx-auto">
            <PlainHeadline className="mb-8">{content.common.learn.heading}</PlainHeadline>
            <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
              <Link
                href={href(locale, 'elo-rating')}
                className="group rounded-2xl p-7 transition hover:brightness-110"
                style={{
                  background: 'linear-gradient(135deg, rgba(184,90,255,0.20) 0%, rgba(110,75,215,0.10) 100%)',
                  border: '1px solid rgba(184,90,255,0.30)',
                }}
              >
                <h3 className="text-xl font-bold text-white">{content.common.learn.eloTitle}</h3>
                <p className="mt-2 text-text/85 leading-relaxed">{content.common.learn.eloBody}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9B3FF]">
                  {content.elo.toCalculator} <Arrow />
                </span>
              </Link>
              <div className="rounded-2xl p-7 bg-card" style={{ border: '1px solid rgba(184,90,255,0.14)' }}>
                <h3 className="text-xl font-bold text-white">{content.common.learn.sportsHeading}</h3>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {SPORTS.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={href(locale, s.slug)}
                        className="flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white bg-white/[0.04] hover:bg-white/[0.08] transition-colors"
                      >
                        {content.common.sportNames[s.slug]} <Arrow />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Link
              href={href(locale, 'leaderboard')}
              className="group mt-4 flex items-center justify-between gap-5 rounded-2xl p-7 bg-card transition hover:brightness-125"
              style={{ border: '1px solid rgba(255,159,46,0.30)' }}
            >
              <span>
                <span className="block text-xl font-bold text-white">{content.leaderboard.card.title}</span>
                <span className="mt-2 block text-text/85 leading-relaxed">{content.leaderboard.card.body}</span>
              </span>
              <span className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFD08A]">
                <span className="hidden sm:inline">{content.leaderboard.card.link}</span> <Arrow />
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* Avslutning: hva det passer for, og nedlasting */}
      <div className="w-full px-4 sm:px-6 mt-24">
        <div className="max-w-5xl mx-auto">
          <DownloadBand locale={locale} body={store.worksFor} />
        </div>
      </div>
    </SiteShell>
  )
}

function Arrow() {
  return (
    <svg className="w-4 h-4 rtl:rotate-180 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M11.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.4-1.4l3.3-3.3H3a1 1 0 1 1 0-2h11.6l-3.3-3.3a1 1 0 0 1 0-1.4z" />
    </svg>
  )
}
