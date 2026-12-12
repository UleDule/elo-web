import Link from 'next/link'
import { notFound } from 'next/navigation'
import { href, type Locale } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { Breadcrumbs, DownloadBand, FaqList, TextSection } from '@/app/site/components/Blocks'
import { Calculator } from '@/app/site/components/Calculator'
import { Curve } from '@/app/site/components/elo/Curve'
import { Doubles } from '@/app/site/components/elo/Doubles'
import { Duel } from '@/app/site/components/elo/Duel'
import {
  KChart,
  KChoices,
  Ladder,
  Photo,
  TellCards,
  Timeline,
  type Face,
  type PhotoSource,
} from '@/app/site/components/elo/Figures'
import { Headline, PlainHeadline } from '@/app/site/components/Headline'
import { JsonLd } from '@/app/site/components/JsonLd'
import { Reveal } from '@/app/site/components/Reveal'
import { SiteShell } from '@/app/site/components/SiteShell'
import { Arrow } from '@/app/site/components/SportTiles'
import { poppins } from '@/app/site/mock/fonts'
import { CheckIcon } from '@/app/site/mock/icons'
import { contentJsonLd, withBrand } from '@/app/site/seo'

// ELO-siden. Hovedpoenget står øverst: tallet er en målestokk for hvor god en spiller
// er i forhold til de andre. Rett under kommer kalkulatoren (#calculator), siden mange
// som søker vil regne med en gang. Så kommer hver ting én gang: hva tallet forteller,
// hvordan poengene flyttes, formelen, K-faktoren, det som er greit å vite og
// historien. Appen nevnes først helt til slutt, som referanse.
// Alle tall i figurene regnes ut med elo.ts, samme funksjon som kalkulatoren bruker.

// Spillerne i figurene: demospillerne fra appbildene
const face = (name: string, rating: number): Face => ({ name, photo: `/demo/${name.toLowerCase()}.webp`, rating })
const CHEN = face('Chen', 1150)
const SOFIA = face('Sofia', 1050)
const OLIVER = face('Oliver', 1040)
const RATING_A = 1100
const RATING_B = 1000

// Bildene i historien, fra Wikimedia Commons. Begge er beskåret.
const PHOTOS: Record<'duel' | 'hall', PhotoSource> = {
  duel: {
    src: '/history/fischer-tal-1960.webp',
    width: 768,
    height: 576,
    author: 'Bundesarchiv, Bild 183-76052-0335 / Kohls, Ulrich',
    source:
      'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-76052-0335,_Schacholympiade,_Tal_(UdSSR)_gegen_Fischer_(USA).jpg',
    licence: 'CC BY-SA 3.0 DE',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en',
  },
  hall: {
    src: '/history/chess-olympiad-2026.webp',
    width: 1306,
    height: 717,
    author: 'Yunfan Zhao / lichess.org',
    source: 'https://commons.wikimedia.org/wiki/File:2026_Chess_Olympiad_Playing_Hall.jpg',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
}

const PROSE = 'mt-4 text-lg leading-relaxed text-text/90'
const SUBHEAD = 'text-xl font-bold text-white'

export function EloPage({ locale }: { locale: Locale }) {
  const content = contentFor(locale.lang)
  if (!content) notFound()
  const t = content.elo
  const f = t.figures
  const h = t.history
  const crumbs = [
    { name: content.common.nav.home, path: href(locale) },
    { name: content.common.nav.eloRating, path: href(locale, 'elo-rating') },
  ]
  const playerA = { ...face(t.players.a, RATING_A), photo: '/demo/emma.webp' }
  const playerB = { ...face(t.players.b, RATING_B), photo: '/demo/lucas.webp' }
  const kNames = Object.fromEntries(t.kFactor.rows.map((row) => [row.k, row.name])) as Record<16 | 32 | 64, string>
  const credit = { photoBy: h.photoBy, cropped: h.cropped }

  return (
    <SiteShell locale={locale} page="elo-rating">
      <JsonLd
        data={contentJsonLd({
          locale,
          page: 'elo-rating',
          title: withBrand(t.meta.title),
          description: t.meta.description,
          crumbs,
          faq: t.faq.items,
        })}
      />

      <article className="w-full px-4 sm:px-6">
        {/* Toppen: hovedpoenget, og duellen som viser det */}
        <header className="max-w-6xl mx-auto pt-6 sm:pt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 items-center">
          <div>
            <Breadcrumbs items={crumbs} />
            <Headline as="h1" size="hero" tone="purple" text={t.headline} className="mt-8" />
            <p className="mt-7 text-xl sm:text-2xl leading-relaxed text-white max-w-2xl">{t.lead}</p>
            <a
              href="#calculator"
              className="mt-8 inline-flex items-center gap-2 rounded-xl py-3.5 px-6 text-base font-semibold text-white bg-white/[0.07] hover:bg-white/[0.12] transition-colors"
              style={{ border: '1px solid var(--site-line-strong)' }}
            >
              {t.toCalculator}
              <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M10 3a1 1 0 0 1 1 1v9.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.4L9 13.6V4a1 1 0 0 1 1-1z" />
              </svg>
            </a>
          </div>
          <Duel
            className={`${poppins.variable} w-full max-w-md mx-auto`}
            numberLocale={locale.htmlLang}
            a={{ ...playerA, wins: t.players.wins(t.players.a) }}
            b={{ ...playerB, wins: t.players.wins(t.players.b) }}
            labels={{ ...f.duel, chance: f.chance }}
          />
        </header>

        {/* Kalkulatoren rett under toppen: mange som søker på ELO, vil regne med en gang */}
        <section id="calculator" className="max-w-3xl mx-auto mt-16 sm:mt-24 scroll-mt-24">
          <PlainHeadline className="mb-4">{t.calculator.h2}</PlainHeadline>
          <p className="mb-6 text-lg leading-relaxed text-text/90">{t.calculator.intro}</p>
          <Calculator labels={t.calculator} numberLocale={locale.htmlLang} />
          <Link
            href={href(locale, 'leaderboard')}
            className="mt-5 inline-flex items-center gap-2 text-base font-semibold hover:text-white transition-colors"
            style={{ color: 'var(--tone-2)' }}
          >
            {content.leaderboard.fromCalculator}
            <Arrow />
          </Link>
        </section>

        {/* Det tallet forteller: styrke, favoritt og jevne kamper */}
        <section className="max-w-6xl mx-auto mt-16 sm:mt-24">
          <PlainHeadline className="mb-6">{t.tells.h2}</PlainHeadline>
          <TellCards
            className={poppins.variable}
            t={t.tells}
            chanceLabel={f.chance}
            ranking={[CHEN, playerA, playerB]}
            favorite={[playerA, playerB]}
            even={[SOFIA, OLIVER]}
            numberLocale={locale.htmlLang}
          />
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-text/80">{t.tells.note}</p>
        </section>

        <div className="max-w-3xl mx-auto mt-20 flex flex-col gap-20">
          <TextSection heading={t.how.h2} body={t.how.body} />

          <TextSection heading={t.formula.h2} body={[t.formula.intro]}>
            <div className="mt-6 flex flex-col gap-3">
              <Formula label={t.formula.expectedLabel} formula={t.formula.expected} />
              <Formula label={t.formula.newLabel} formula={t.formula.updated} />
            </div>
            <ul className="mt-6 flex flex-col gap-2.5 text-base leading-relaxed text-text/85 list-disc ps-5 marker:text-[color:var(--tone-2)]">
              {t.formula.legend.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <Reveal className="mt-8">
              <Curve numberLocale={locale.htmlLang} labels={{ ...f.curve, chance: f.chance, win: f.win, loss: f.loss }} />
            </Reveal>
          </TextSection>

          <TextSection heading={t.kFactor.h2} body={t.kFactor.body}>
            <KChoices t={t.kFactor} />
            <Reveal className="mt-8">
              <KChart t={f} names={kNames} />
            </Reveal>
          </TextSection>

          {/* Startrating, uavgjort og doubles: ett avsnitt hver */}
          <section>
            <PlainHeadline className="mb-6">{t.good.h2}</PlainHeadline>
            <div className="flex flex-col gap-7">
              {t.good.items.map((item) => (
                <div key={item.h3}>
                  <h3 className={SUBHEAD}>{item.h3}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-text/90">{item.body}</p>
                </div>
              ))}
            </div>
            <Reveal className="mt-8">
              <Doubles
                className={poppins.variable}
                numberLocale={locale.htmlLang}
                teamA={[playerA, playerB]}
                teamB={[CHEN, SOFIA]}
                labels={{ ...f.doubles, chance: f.chance }}
              />
            </Reveal>
          </section>

          {/* Historien: hvem Arpad Elo var, og hvorfor tallet hans brukes overalt */}
          <section>
            <PlainHeadline className="mb-5">{h.h2}</PlainHeadline>
            {h.intro.map((p) => (
              <p key={p} className={PROSE}>
                {p}
              </p>
            ))}
            <Reveal className="mt-8">
              <Photo photo={PHOTOS.duel} alt={h.duelPhoto.alt} caption={h.duelPhoto.caption} {...credit} />
            </Reveal>
            <Reveal className="mt-10">
              <Timeline items={f.origin} />
            </Reveal>

            <h3 className={`mt-12 ${SUBHEAD}`}>{h.recognized.h3}</h3>
            {h.recognized.body.map((p) => (
              <p key={p} className={PROSE}>
                {p}
              </p>
            ))}
            <Reveal className="mt-8">
              <Ladder t={f.ladder} />
            </Reveal>

            <h3 className={`mt-12 ${SUBHEAD}`}>{h.today.h3}</h3>
            {h.today.body.map((p) => (
              <p key={p} className={PROSE}>
                {p}
              </p>
            ))}
            <Reveal className="mt-8">
              <Photo photo={PHOTOS.hall} alt={h.hallPhoto.alt} caption={h.hallPhoto.caption} {...credit} />
            </Reveal>
          </section>

          <FaqList heading={t.faq.h2} items={t.faq.items} />

          {/* Appen som referanse: slik regner den, og hvor den lastes ned */}
          <DownloadBand locale={locale} heading={t.app.h2} body={t.app.body}>
            <div className="mt-8 w-full max-w-2xl">
              <p className="eyebrow">{t.app.pointsHeading}</p>
              <ul className="app-points mt-4">
                {t.app.points.map((point) => (
                  <li key={point}>
                    <CheckIcon />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </DownloadBand>
        </div>
      </article>
    </SiteShell>
  )
}

function Formula({ label, formula }: { label: string; formula: string }) {
  return (
    <div className="site-card p-5">
      <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-2 font-mono text-base sm:text-lg text-white break-words" dir="ltr">
        {formula}
      </p>
    </div>
  )
}
