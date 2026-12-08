import Link from 'next/link'
import { notFound } from 'next/navigation'
import { colon, href, type Locale } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { Breadcrumbs, DownloadBand, FaqList, TextSection } from '@/app/site/components/Blocks'
import { Calculator } from '@/app/site/components/Calculator'
import { Headline, PlainHeadline } from '@/app/site/components/Headline'
import { JsonLd } from '@/app/site/components/JsonLd'
import { SiteShell } from '@/app/site/components/SiteShell'
import { formatChange, singles } from '@/app/site/elo'
import { contentJsonLd, withBrand } from '@/app/site/seo'

// ELO-siden: forklaring først, så kalkulatoren (#calculator), så resten.
// Tallene i regneeksempelet og K-faktortabellen regnes ut med samme funksjon som
// kalkulatoren, så teksten og kalkulatoren aldri kan vise ulike tall.
const EXAMPLE_A = 1100
const EXAMPLE_B = 1000
const EXAMPLE_K = 32

export function EloPage({ locale }: { locale: Locale }) {
  const content = contentFor(locale.lang)
  if (!content) notFound()
  const t = content.elo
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
        <header className="max-w-3xl mx-auto pt-6 sm:pt-10">
          <Breadcrumbs items={crumbs} />
          <Headline as="h1" size="hero" tone="purple" text={t.headline} className="mt-8" />
          <p className="mt-7 text-xl sm:text-2xl leading-relaxed text-white">{t.lead}</p>
          <a
            href="#calculator"
            className="mt-8 inline-flex items-center gap-2 rounded-xl py-3.5 px-6 text-base font-semibold text-white bg-primary hover:brightness-110 transition"
          >
            {t.toCalculator}
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10 3a1 1 0 0 1 1 1v9.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.4L9 13.6V4a1 1 0 0 1 1-1z" />
            </svg>
          </a>
        </header>

        <div className="max-w-3xl mx-auto mt-16 flex flex-col gap-16">
          <TextSection heading={t.how.h2} body={t.how.body} />

          <TextSection heading={t.example.h2} body={[t.example.intro]}>
            <div className="mt-6 overflow-x-auto rounded-2xl bg-card" style={{ border: '1px solid rgba(184,90,255,0.16)' }}>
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
            <ul className="mt-6 flex flex-col gap-2.5 text-base leading-relaxed text-text/85 list-disc ps-5 marker:text-primary">
              {t.formula.legend.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </TextSection>

          <TextSection heading={t.kFactor.h2} body={t.kFactor.body}>
            <div className="mt-6 overflow-x-auto rounded-2xl bg-card" style={{ border: '1px solid rgba(184,90,255,0.16)' }}>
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
                  </span> {fitsLead} {row.fits}
                </li>
              ))}
            </ul>
          </TextSection>

          <section id="calculator">
            <PlainHeadline className="mb-4">{t.calculator.h2}</PlainHeadline>
            <p className="mb-6 text-lg leading-relaxed text-text/90">{t.calculator.intro}</p>
            <Calculator labels={t.calculator} numberLocale={locale.htmlLang} />
            <Link
              href={href(locale, 'leaderboard')}
              className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-[#D9B3FF] hover:text-white transition-colors"
            >
              {content.leaderboard.fromCalculator}
              <svg className="w-4 h-4 rtl:rotate-180 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M11.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.4-1.4l3.3-3.3H3a1 1 0 1 1 0-2h11.6l-3.3-3.3a1 1 0 0 1 0-1.4z" />
              </svg>
            </Link>
          </section>

          {t.more.map((section) => (
            <TextSection key={section.h2} heading={section.h2} body={section.body} />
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
    <div className="rounded-2xl p-5 bg-card" style={{ border: '1px solid rgba(184,90,255,0.16)' }}>
      <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-2 font-mono text-base sm:text-lg text-white break-words" dir="ltr">
        {formula}
      </p>
    </div>
  )
}
