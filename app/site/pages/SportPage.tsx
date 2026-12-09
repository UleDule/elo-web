import { notFound } from 'next/navigation'
import { href, type Locale, type SportSlug } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { Breadcrumbs, DownloadBand, FaqList, LinkCard, TextSection } from '@/app/site/components/Blocks'
import { Headline, PlainHeadline, type Tone } from '@/app/site/components/Headline'
import { JsonLd } from '@/app/site/components/JsonLd'
import { Reveal } from '@/app/site/components/Reveal'
import { SiteShell } from '@/app/site/components/SiteShell'
import { SportTiles } from '@/app/site/components/SportTiles'
import { StoreButtons } from '@/app/site/components/StoreButtons'
import { SportPhone } from '@/app/site/mock/SportPhone'
import { StepMock, type Step } from '@/app/site/mock/StepMocks'
import { contentJsonLd, withBrand } from '@/app/site/seo'

// Én mal for alle idrettssidene. Teksten kommer fra app/site/content/<språk>.ts
// (sports.pages), så en ny idrett er en ny oppføring der og i SPORTS i config.ts.
const TONES: Record<SportSlug, Tone> = {
  'table-tennis': 'purple',
  foosball: 'orange',
  darts: 'coral',
  pool: 'gold',
}

// Utsnittet av banneret bak toppen av siden. Bordtennishallen er forstørret, så
// taklysene i bildet ikke havner bak menyen.
const BAND: Record<SportSlug, React.CSSProperties> = {
  'table-tennis': { objectPosition: '62% 50%', top: '-36%', height: '140%' },
  foosball: { objectPosition: '50% 30%' },
  darts: { objectPosition: '60% 45%' },
  pool: { objectPosition: '60% 20%' },
}

// Skjermen som hører til hvert av de tre stegene: lag, inviter, registrer
const STEPS: Step[] = ['create', 'invite', 'match']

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
    <SiteShell locale={locale} page={sport} tone={TONES[sport]}>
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

      {/* Banneret bak toppen av siden */}
      <div className="sport-band" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG, sendes som den er */}
        <img src={`/banners/${sport}.svg`} alt="" style={BAND[sport]} />
      </div>

      <article className="w-full px-4 sm:px-6">
        {/* Toppen */}
        <header className="max-w-6xl mx-auto pt-6 sm:pt-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 items-center">
          <div>
            <Breadcrumbs items={crumbs} />
            <Headline as="h1" size="hero" tone={TONES[sport]} text={t.headline} className="mt-8" />
            <p className="mt-7 text-xl leading-relaxed text-white max-w-xl">{t.lead}</p>
            <StoreButtons className="mt-9" />
          </div>
          <SportPhone sport={sport} lang={locale.lang} tone={TONES[sport]} className="w-[min(62vw,21rem)] mx-auto my-6" />
        </header>

        {/* Hvorfor ELO passer */}
        <section className="max-w-5xl mx-auto mt-24">
          <PlainHeadline className="mb-8">{t.why.h2}</PlainHeadline>
          <div className="grid gap-4 md:grid-cols-3">
            {t.why.items.map((item) => (
              <div key={item.title} className="site-card p-6">
                <span className="tone-mark" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-text/85">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tre steg, hvert med skjermen fra appen som hører til */}
        <section className="max-w-5xl mx-auto mt-24">
          <p className="eyebrow">{labels.stepsEyebrow}</p>
          <PlainHeadline className="mt-2 mb-8">{t.steps.h2}</PlainHeadline>
          <ol className="grid gap-5 md:grid-cols-3">
            {t.steps.items.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} className="site-card overflow-hidden flex flex-col">
                <div className="step-stage">
                  <StepMock step={STEPS[i]} sport={sport} lang={locale.lang} />
                </div>
                <div className="p-6">
                  <h3 className="flex items-center gap-3 text-lg font-bold text-white">
                    <span className="headline step-number" aria-hidden="true">
                      {i + 1}
                    </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-text/85">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        <div className="max-w-3xl mx-auto mt-24 flex flex-col gap-16">
          {t.sections.map((section) => (
            <TextSection key={section.h2} heading={section.h2} body={section.body} />
          ))}

          <LinkCard to={href(locale, 'elo-rating')} title={labels.eloLinkTitle} body={labels.eloLinkBody} />

          <FaqList heading={labels.faqHeading} items={t.faq} />

          <DownloadBand locale={locale} />

          <nav aria-label={labels.otherSports}>
            <p className="eyebrow mb-3">{labels.otherSports}</p>
            <SportTiles locale={locale} names={content.common.sportNames} exclude={sport} className="sm:grid-cols-3" />
          </nav>
        </div>
      </article>
    </SiteShell>
  )
}
