import Link from 'next/link'
import { notFound } from 'next/navigation'
import { absolute, href, type Locale } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { Breadcrumbs, FaqList } from '@/app/site/components/Blocks'
import { Headline, PlainHeadline } from '@/app/site/components/Headline'
import { JsonLd } from '@/app/site/components/JsonLd'
import { MiniLeaderboard } from '@/app/site/components/MiniLeaderboard'
import { SiteShell } from '@/app/site/components/SiteShell'
import { DownloadQr, StoreButtons } from '@/app/site/components/StoreButtons'
import { contentJsonLd, withBrand } from '@/app/site/seo'

// Mini-rangeringen: én liten liste som bare ligger i nettleseren. Appens gjestemodus
// i liten utgave, og den skal lede til appen. Det som er Premium i appen (graf,
// statistikk mot hver motstander, rapporter, egen start-ELO, hele historikken) er
// med vilje ikke her.
export function LeaderboardPage({ locale }: { locale: Locale }) {
  const content = contentFor(locale.lang)
  if (!content) notFound()
  const t = content.leaderboard
  const crumbs = [
    { name: content.common.nav.home, path: href(locale) },
    { name: t.navName, path: href(locale, 'leaderboard') },
  ]

  return (
    <SiteShell locale={locale} page="leaderboard">
      <JsonLd
        data={contentJsonLd({
          locale,
          page: 'leaderboard',
          title: withBrand(t.meta.title),
          description: t.meta.description,
          crumbs,
          faq: t.faq.items,
          extra: [
            {
              '@type': 'WebApplication',
              name: t.navName,
              url: absolute(href(locale, 'leaderboard')),
              description: t.meta.description,
              applicationCategory: 'SportsApplication',
              operatingSystem: 'Any',
              browserRequirements: 'Requires JavaScript',
              inLanguage: locale.htmlLang,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            },
          ],
        })}
      />

      <article className="w-full px-4 sm:px-6">
        <header className="max-w-3xl mx-auto pt-6 sm:pt-10">
          <Breadcrumbs items={crumbs} />
          <Headline as="h1" size="hero" tone="orange" text={t.headline} className="mt-8" />
          <p className="mt-7 text-xl sm:text-2xl leading-relaxed text-white">{t.lead}</p>
        </header>

        {/* Hvor lista ligger, sagt før verktøyet */}
        <aside
          className="max-w-5xl mx-auto mt-10 rounded-2xl px-5 py-4 flex gap-3.5"
          style={{ background: 'rgba(184,90,255,0.10)', border: '1px solid rgba(184,90,255,0.30)' }}
        >
          <svg className="w-6 h-6 shrink-0 text-primary mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
            <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" strokeLinecap="round" />
          </svg>
          <p className="text-sm sm:text-base leading-relaxed text-text/90">
            <strong className="text-white">{t.local.h2}.</strong> {t.local.body}
          </p>
        </aside>

        <div className="max-w-5xl mx-auto mt-6">
          <MiniLeaderboard labels={t.ui} />
        </div>

        <div className="max-w-3xl mx-auto mt-24 flex flex-col gap-16">
          {/* Hva appen gir i tillegg */}
          <section
            className="rounded-3xl px-6 py-10 sm:px-10 sm:py-12"
            style={{
              background:
                'radial-gradient(ellipse 80% 90% at 50% 0%, rgba(184,90,255,0.22) 0%, rgba(184,90,255,0) 70%), #1E1B2E',
              border: '1px solid rgba(184,90,255,0.18)',
            }}
          >
            <PlainHeadline>{t.app.h2}</PlainHeadline>
            <p className="mt-4 text-lg leading-relaxed text-text/90">{t.app.body}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {t.app.points.map((point) => (
                <li key={point} className="flex gap-3 text-base leading-relaxed text-text">
                  <svg className="w-5 h-5 shrink-0 mt-0.5 text-green" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0z" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-8">
              <StoreButtons />
              <DownloadQr label={content.common.download.scan} />
            </div>
          </section>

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
              {content.sports.labels.eloLinkTitle}
              <svg className="w-5 h-5 rtl:rotate-180 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M11.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.4-1.4l3.3-3.3H3a1 1 0 1 1 0-2h11.6l-3.3-3.3a1 1 0 0 1 0-1.4z" />
              </svg>
            </span>
            <span className="mt-2 block text-text/85 leading-relaxed">{content.sports.labels.eloLinkBody}</span>
          </Link>

          <FaqList heading={t.faq.h2} items={t.faq.items} />
        </div>
      </article>
    </SiteShell>
  )
}
