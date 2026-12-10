import { dictionaryFor } from '@/app/i18n'
import { SITE_NAME, href, type Locale } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { HOME, type HomeContent, type ShotName } from '@/app/site/content/home.generated'
import { DownloadBand, LinkCard } from '@/app/site/components/Blocks'
import { Headline, PlainHeadline, type Tone } from '@/app/site/components/Headline'
import { JsonLd } from '@/app/site/components/JsonLd'
import { PhoneShot } from '@/app/site/components/PhoneShot'
import { Reveal } from '@/app/site/components/Reveal'
import { SiteShell } from '@/app/site/components/SiteShell'
import { SportTiles } from '@/app/site/components/SportTiles'
import { DownloadQr, StoreButtons } from '@/app/site/components/StoreButtons'
import { homeJsonLd } from '@/app/site/seo'

// Forsiden på alle 17 språk. Tekstene er de godkjente butikktekstene, og overskriftene
// er de godkjente bildeoverskriftene (app/site/content/home.generated.ts).
// Hver rad: bildet fra butikken, overskriften fra samme bilde og avsnittet som hører til.
// Tonene følger fargeflyten i butikkbildene: lilla øverst, gull nederst.
const ROWS: { shot: ShotName; text: keyof HomeContent; tone: Tone }[] = [
  { shot: 'registrer', text: 'create', tone: 'lilac' },
  { shot: 'statistikk', text: 'premium', tone: 'pink' },
  { shot: 'chat', text: 'chat', tone: 'coral' },
  { shot: 'oversikt', text: 'free', tone: 'orange' },
  { shot: 'inviter', text: 'guest', tone: 'gold' },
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
          <PhoneShot lang={locale.lang} shot="rangering" preload glow={0.5} className="w-[min(62vw,21rem)] mx-auto my-4" />
        </div>
      </section>

      {/* Det appen gjør, ett bilde og ett avsnitt om gangen */}
      <section className="w-full px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-20 sm:gap-28 py-10">
          {ROWS.map((row, i) => (
            <Reveal key={row.shot} className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
              <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                <Headline text={store.captions[row.shot]} tone={row.tone} />
                <p className="mt-6 text-base sm:text-lg leading-relaxed text-text/90">{store[row.text] as string}</p>
                {/* Hovedargumentet for appen står ved registreringen, på språkene som har teksten */}
                {row.text === 'create' && content && (
                  <p className="mt-4 text-base sm:text-lg leading-relaxed font-semibold text-text">{content.home.online}</p>
                )}
              </div>
              <PhoneShot
                lang={locale.lang}
                shot={row.shot}
                className={`w-[min(60vw,18.5rem)] mx-auto ${i % 2 === 1 ? 'md:order-1' : ''}`}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Lenker til ELO-siden, rankinglista og idrettssidene, på språkene der de finnes */}
      {content && (
        <section className="w-full px-4 sm:px-6 mt-24">
          <div className="max-w-5xl mx-auto">
            <PlainHeadline className="mb-8">{content.common.learn.heading}</PlainHeadline>
            <div className="grid gap-4 md:grid-cols-2">
              <LinkCard to={href(locale, 'elo-rating')} title={content.common.learn.eloTitle} body={content.common.learn.eloBody} />
              <LinkCard to={href(locale, 'leaderboard')} title={content.leaderboard.card.title} body={content.leaderboard.card.body} />
            </div>
            <h3 className="eyebrow mt-12 mb-4">{content.common.learn.sportsHeading}</h3>
            <SportTiles locale={locale} names={content.common.sportNames} className="grid-cols-2 lg:grid-cols-4" />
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
