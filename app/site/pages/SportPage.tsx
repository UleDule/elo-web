import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SPORTS, href, type Locale, type SportSlug } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import type { ShotName } from '@/app/site/content/home.generated'
import { Breadcrumbs, DownloadBand, FaqList, TextSection } from '@/app/site/components/Blocks'
import { Headline, PlainHeadline, type Tone } from '@/app/site/components/Headline'
import { JsonLd } from '@/app/site/components/JsonLd'
import { PhoneShot } from '@/app/site/components/PhoneShot'
import { SiteShell } from '@/app/site/components/SiteShell'
import { StoreButtons } from '@/app/site/components/StoreButtons'
import { contentJsonLd, withBrand } from '@/app/site/seo'

// Én mal for alle idrettssidene. Teksten kommer fra app/site/content/<språk>.ts
// (sports.pages), så en ny idrett er en ny oppføring der og i SPORTS i config.ts.
const TONES: Record<SportSlug, Tone> = {
  'table-tennis': 'purple',
  foosball: 'orange',
  darts: 'coral',
  pool: 'gold',
}

// Bildet som hører til hvert av de tre stegene: lag, inviter, registrer
const STEP_SHOTS: ShotName[] = ['oversikt', 'inviter', 'registrer']

export function SportPage({ locale, sport }: { locale: Locale; sport: SportSlug }) {
  const content = contentFor(locale.lang)
  if (!content) notFound()
  const t = content.sports.pages[sport]
  const labels = content.sports.labels
  const name = content.common.sportNames[sport]
  const crumbs = [
    { name: labels.breadcrumbHome, path: href(locale) },
    { name, path: href(locale, sport) },
  ]

  return (
    <SiteShell locale={locale} page={sport}>
      <JsonLd
        data={contentJsonLd({
          locale,
          page: sport,
          title: withBrand(t.meta.title),
          description: t.meta.description,
          crumbs,
          faq: t.faq,
        })}
      />

      <article className="w-full px-4 sm:px-6">
        {/* Toppen */}
        <header className="max-w-6xl mx-auto pt-6 sm:pt-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 items-center">
          <div>
            <Breadcrumbs items={crumbs} />
            <Headline as="h1" size="hero" tone={TONES[sport]} text={t.headline} className="mt-8" />
            <p className="mt-7 text-xl leading-relaxed text-white max-w-xl">{t.lead}</p>
            <StoreButtons className="mt-9" />
          </div>
          <PhoneShot lang={locale.lang} shot="rangering" preload className="w-full max-w-[21rem] mx-auto lg:max-w-sm" />
        </header>

        {/* Hvorfor ELO passer */}
        <section className="max-w-5xl mx-auto mt-24">
          <PlainHeadline className="mb-8">{t.why.h2}</PlainHeadline>
          <div className="grid gap-4 md:grid-cols-3">
            {t.why.items.map((item) => (
              <div key={item.title} className="rounded-2xl p-6 bg-card" style={{ border: '1px solid rgba(184,90,255,0.14)' }}>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-text/85">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tre steg, med bildet som hører til hvert steg */}
        <section className="max-w-5xl mx-auto mt-24">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">{labels.stepsEyebrow}</p>
          <PlainHeadline className="mt-2 mb-8">{t.steps.h2}</PlainHeadline>
          <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
            {t.steps.items.map((step, i) => (
              <li key={step.title} className="flex flex-col">
                <div className="flex flex-1 items-start gap-4">
                  <span
                    className="headline shrink-0 flex items-center justify-center w-11 h-11 rounded-xl text-2xl text-white"
                    style={{ background: 'linear-gradient(135deg, #B85AFF 0%, #6E4BD7 100%)' }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-text/85">{step.body}</p>
                  </div>
                </div>
                <PhoneShot
                  lang={locale.lang}
                  shot={STEP_SHOTS[i]}
                  glow="rgba(184,90,255,0.20)"
                  className="mt-6 w-full max-w-[17rem] mx-auto"
                />
              </li>
            ))}
          </ol>
        </section>

        <div className="max-w-3xl mx-auto mt-24 flex flex-col gap-16">
          {t.sections.map((section) => (
            <TextSection key={section.h2} heading={section.h2} body={section.body} />
          ))}

          {/* Lenke til ELO-siden */}
          <Link
            href={href(locale, 'elo-rating')}
            className="rounded-2xl p-7 transition hover:brightness-110"
            style={{
              background: 'linear-gradient(135deg, rgba(184,90,255,0.20) 0%, rgba(110,75,215,0.10) 100%)',
              border: '1px solid rgba(184,90,255,0.30)',
            }}
          >
            <span className="flex items-center justify-between gap-3 text-xl font-bold text-white">
              {labels.eloLinkTitle}
              <svg className="w-5 h-5 rtl:rotate-180 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M11.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.4-1.4l3.3-3.3H3a1 1 0 1 1 0-2h11.6l-3.3-3.3a1 1 0 0 1 0-1.4z" />
              </svg>
            </span>
            <span className="mt-2 block text-text/85 leading-relaxed">{labels.eloLinkBody}</span>
          </Link>

          <FaqList heading={labels.faqHeading} items={t.faq} />

          <DownloadBand locale={locale} />

          <nav>
            <p className="text-sm font-semibold uppercase tracking-wider text-text/60 mb-3">{labels.otherSports}</p>
            <ul className="flex flex-wrap gap-2">
              {SPORTS.filter((s) => s.slug !== sport).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={href(locale, s.slug)}
                    className="inline-flex rounded-xl px-4 py-2.5 text-sm font-semibold text-white bg-white/[0.05] hover:bg-white/[0.09] transition-colors"
                  >
                    {content.common.sportNames[s.slug]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>
    </SiteShell>
  )
}
