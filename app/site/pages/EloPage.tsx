import Link from 'next/link'
import { notFound } from 'next/navigation'
import { colon, href, type Locale } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { Breadcrumbs, DownloadBand, FaqList, TextSection } from '@/app/site/components/Blocks'
import { Calculator } from '@/app/site/components/Calculator'
import { Curve } from '@/app/site/components/elo/Curve'
import { Doubles } from '@/app/site/components/elo/Doubles'
import { Duel } from '@/app/site/components/elo/Duel'
import { BeatsChart, KChart, RuleTable, Timeline } from '@/app/site/components/elo/Figures'
import { Headline, PlainHeadline } from '@/app/site/components/Headline'
import { JsonLd } from '@/app/site/components/JsonLd'
import { Reveal } from '@/app/site/components/Reveal'
import { SiteShell } from '@/app/site/components/SiteShell'
import { Arrow } from '@/app/site/components/SportTiles'
import { formatChange, singles } from '@/app/site/elo'
import { poppins } from '@/app/site/mock/fonts'
import { contentJsonLd, withBrand } from '@/app/site/seo'

// ELO-siden: svaret først og en duell leseren kan prøve, så forklaringen med en
// figur til hver del, kalkulatoren (#calculator) og resten.
// Alle tall i teksten, figurene og tabellene regnes ut med elo.ts, samme funksjon
// som kalkulatoren bruker, så de aldri kan vise ulike tall.
const EXAMPLE_A = 1100
const EXAMPLE_B = 1000
const EXAMPLE_K = 32

// Spillerne i figurene: demospillerne fra appbildene
const PHOTO_A = '/demo/emma.webp'
const PHOTO_B = '/demo/lucas.webp'
const TEAM_B = [
  { name: 'Chen', photo: '/demo/chen.webp', rating: 1150 },
  { name: 'Sofia', photo: '/demo/sofia.webp', rating: 1050 },
] as const

// Avsnittene under "more" som har en figur: doubles og opprinnelsen
const DOUBLES_SECTION = 2
const ORIGIN_SECTION = 3

export function EloPage({ locale }: { locale: Locale }) {
  const content = contentFor(locale.lang)
  if (!content) notFound()
  const t = content.elo
  const f = t.figures
  const crumbs = [
    { name: content.common.nav.home, path: href(locale) },
    { name: content.common.nav.eloRating, path: href(locale, 'elo-rating') },
  ]
  const percent = new Intl.NumberFormat(locale.htmlLang, { style: 'percent', maximumFractionDigits: 0 })

  const aWins = singles(EXAMPLE_A, EXAMPLE_B, EXAMPLE_K, 'a')
  const bWins = singles(EXAMPLE_A, EXAMPLE_B, EXAMPLE_K, 'b')
  const draw = singles(EXAMPLE_A, EXAMPLE_B, EXAMPLE_K, 'draw')
  // "Passer når" med liten forbokstav, til listen under tabellen på smale skjermer
  const fitsLead = t.kFactor.colFits.charAt(0).toLocaleLowerCase(locale.htmlLang) + t.kFactor.colFits.slice(1)
  const scenarios = [
    { label: t.example.ifAWins(t.example.playerA), r: aWins },
    { label: t.example.ifBWins(t.example.playerB), r: bWins },
    { label: t.example.ifDraw, r: draw },
  ]
  const kNames = Object.fromEntries(t.kFactor.rows.map((row) => [row.k, row.name])) as Record<16 | 32 | 64, string>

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
        {/* Toppen: svaret, og duellen som viser det */}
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
            a={{ name: t.example.playerA, photo: PHOTO_A, rating: EXAMPLE_A, wins: t.example.ifAWins(t.example.playerA) }}
            b={{ name: t.example.playerB, photo: PHOTO_B, rating: EXAMPLE_B, wins: t.example.ifBWins(t.example.playerB) }}
            labels={{ ...f.duel, chance: f.chance }}
          />
        </header>

        <div className="max-w-3xl mx-auto mt-20 flex flex-col gap-20">
          <TextSection heading={t.how.h2} body={t.how.body}>
            <Reveal className="mt-8">
              <BeatsChart t={f} />
            </Reveal>
          </TextSection>

          <TextSection heading={t.example.h2} body={[t.example.intro]}>
            <div className="site-card mt-6 overflow-x-auto">
              <table className="w-full text-start text-base">
                <thead>
                  <tr className="text-sm text-muted">
                    <th scope="col" className="px-3 sm:px-5 py-3.5 font-medium text-start">
                      {t.example.colPlayer}
                    </th>
                    <th scope="col" className="px-3 sm:px-5 py-3.5 font-semibold text-white text-end">
                      {t.example.playerA}
                    </th>
                    <th scope="col" className="px-3 sm:px-5 py-3.5 font-semibold text-white text-end">
                      {t.example.playerB}
                    </th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  <ExampleRow label={t.example.colBefore} a={String(EXAMPLE_A)} b={String(EXAMPLE_B)} />
                  <ExampleRow
                    label={t.example.colChance}
                    a={percent.format(aWins.expectedA)}
                    b={percent.format(aWins.expectedB)}
                  />
                  {scenarios.map((s) => (
                    <ExampleRow
                      key={s.label}
                      label={s.label}
                      a={formatChange(s.r.changeA)}
                      b={formatChange(s.r.changeB)}
                      afterA={s.r.newA}
                      afterB={s.r.newB}
                      toneA={s.r.changeA}
                      toneB={s.r.changeB}
                    />
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-text/90">{t.example.outro}</p>
          </TextSection>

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
            <Reveal className="mt-8 flex flex-col gap-4">
              <Curve
                numberLocale={locale.htmlLang}
                labels={{ ...f.curve, chance: f.chance, win: f.win, loss: f.loss }}
              />
              <RuleTable t={f} numberLocale={locale.htmlLang} />
            </Reveal>
          </TextSection>

          <TextSection heading={t.kFactor.h2} body={t.kFactor.body}>
            <div className="site-card mt-6 overflow-x-auto">
              <table className="w-full text-base">
                <thead>
                  <tr className="text-sm text-muted">
                    <th scope="col" className="px-5 py-3.5 font-medium text-start">
                      {t.kFactor.colName}
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-end">
                      {t.kFactor.colK}
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-end">
                      {t.kFactor.colEqual}
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-start hidden sm:table-cell">
                      {t.kFactor.colFits}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {t.kFactor.rows.map((row) => (
                    <tr key={row.k} className="border-t border-white/5">
                      <th scope="row" className="px-5 py-4 font-semibold text-white text-start">
                        {row.name}
                      </th>
                      <td className="px-5 py-4 text-end tabular-nums">{row.k}</td>
                      <td className="px-5 py-4 text-end tabular-nums font-semibold text-green">
                        {formatChange(singles(1000, 1000, row.k, 'a').changeA)}
                      </td>
                      <td className="px-5 py-4 text-start text-text/85 hidden sm:table-cell">{row.fits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* På smale skjermer står "passer når" under tabellen */}
            <ul className="mt-4 flex flex-col gap-2 text-base text-text/85 sm:hidden">
              {t.kFactor.rows.map((row) => (
                <li key={row.k}>
                  <span className="font-semibold text-white">
                    {row.name}
                    {colon(locale.htmlLang)}
                  </span>{' '}
                  {fitsLead} {row.fits}
                </li>
              ))}
            </ul>
            <Reveal className="mt-8">
              <KChart t={f} names={kNames} />
            </Reveal>
          </TextSection>

          <section id="calculator">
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

          {t.more.map((section, i) => (
            <TextSection key={section.h2} heading={section.h2} body={section.body}>
              {i === DOUBLES_SECTION && (
                <Reveal className="mt-8">
                  <Doubles
                    className={poppins.variable}
                    numberLocale={locale.htmlLang}
                    teamA={[
                      { name: t.example.playerA, photo: PHOTO_A, rating: EXAMPLE_A },
                      { name: t.example.playerB, photo: PHOTO_B, rating: EXAMPLE_B },
                    ]}
                    teamB={[{ ...TEAM_B[0] }, { ...TEAM_B[1] }]}
                    labels={{ ...f.doubles, chance: f.chance }}
                  />
                </Reveal>
              )}
              {i === ORIGIN_SECTION && (
                <Reveal className="mt-9">
                  <Timeline items={f.origin} />
                </Reveal>
              )}
            </TextSection>
          ))}

          <FaqList heading={t.faq.h2} items={t.faq.items} />

          <DownloadBand locale={locale} heading={t.cta.h2} body={t.cta.body} />
        </div>
      </article>
    </SiteShell>
  )
}

function tone(change: number | undefined): string | undefined {
  if (change === undefined || change === 0) return undefined
  return change > 0 ? '#4ADE80' : '#F87171'
}

function ExampleRow({
  label,
  a,
  b,
  afterA,
  afterB,
  toneA,
  toneB,
}: {
  label: string
  a: string
  b: string
  /** Ny rating, vist etter endringen (under den på smale skjermer) */
  afterA?: number
  afterB?: number
  toneA?: number
  toneB?: number
}) {
  const cell = (value: string, after: number | undefined, change: number | undefined) => (
    <td className="px-3 sm:px-5 py-4 text-end font-semibold whitespace-nowrap">
      <span style={{ color: tone(change) }}>{value}</span>
      {after !== undefined && (
        <span className="block sm:inline text-sm sm:text-base font-medium text-text/80">
          <span aria-hidden="true"> → </span>
          {after}
        </span>
      )}
    </td>
  )
  return (
    <tr className="border-t border-white/5">
      <th scope="row" className="px-3 sm:px-5 py-4 font-medium text-text/85 text-start">
        {label}
      </th>
      {cell(a, afterA, toneA)}
      {cell(b, afterB, toneB)}
    </tr>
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
