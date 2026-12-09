import { notFound } from 'next/navigation'
import { absolute, href, type Locale } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { Breadcrumbs, FaqList, LinkCard } from '@/app/site/components/Blocks'
import { Headline, PlainHeadline } from '@/app/site/components/Headline'
import { JsonLd } from '@/app/site/components/JsonLd'
import { RankingListTool } from '@/app/site/components/RankingListTool'
import { SiteShell } from '@/app/site/components/SiteShell'
import { DownloadQr, StoreButtons } from '@/app/site/components/StoreButtons'
import { CheckIcon } from '@/app/site/mock/icons'
import { contentJsonLd, withBrand } from '@/app/site/seo'

// Rankinglista: én liste som bare ligger i nettleseren. Appens gjestemodus i liten
// utgave, og den skal lede til appen. Det som er Premium i appen (graf, statistikk
// mot hver motstander, rapporter, egen start-ELO, hele historikken) er med vilje
// ikke her.
export function LeaderboardPage({ locale }: { locale: Locale }) {
  const content = contentFor(locale.lang)
  if (!content) notFound()
  const t = content.leaderboard
  const crumbs = [
    { name: content.common.nav.home, path: href(locale) },
    { name: t.navName, path: href(locale, 'leaderboard') },
  ]

  return (
    <SiteShell locale={locale} page="leaderboard" tone="orange">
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
        <header className="max-w-6xl mx-auto pt-6 sm:pt-10">
          <Breadcrumbs items={crumbs} />
          <Headline as="h1" size="hero" tone="orange" text={t.headline} className="mt-8" />
          <p className="mt-7 max-w-3xl text-xl sm:text-2xl leading-relaxed text-white">{t.lead}</p>
        </header>

        {/* Verktøyet: redigeringsfeltet, lista, og nederst hvor lista ligger */}
        <div className="max-w-6xl mx-auto mt-10 sm:mt-12">
          <RankingListTool labels={t.ui} local={t.local} />
        </div>

        <div className="max-w-3xl mx-auto mt-24 flex flex-col gap-16">
          {/* Hva appen gir i tillegg */}
          <section className="download-band px-6 py-10 sm:px-10 sm:py-12">
            <PlainHeadline>{t.app.h2}</PlainHeadline>
            <p className="mt-4 text-lg leading-relaxed text-text/90">{t.app.body}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {t.app.points.map((point) => (
                <li key={point} className="flex gap-3 text-base leading-relaxed text-text">
                  <CheckIcon className="w-5 h-5 shrink-0 mt-0.5 fill-[color:var(--ok)]" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-8">
              <StoreButtons />
              <DownloadQr label={content.common.download.scan} />
            </div>
          </section>

          <LinkCard
            to={href(locale, 'elo-rating')}
            title={content.sports.labels.eloLinkTitle}
            body={content.sports.labels.eloLinkBody}
          />

          <FaqList heading={t.faq.h2} items={t.faq.items} />
        </div>
      </article>
    </SiteShell>
  )
}
