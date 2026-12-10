import type { MetadataRoute } from 'next'
import { SPORTS, absolute, href } from '@/app/site/config'
import { languageAlternates, localesFor, type PageKey } from '@/app/site/seo'

// /sitemap.xml: alle innholdssidene på alle språk de finnes på, med hreflang-lenker.
// Invitasjonssidene (join, claim, plakat) og reset er med vilje ikke her: de er
// personlige lenker og har noindex.

// Datoen innholdet sist ble endret. Oppdater når tekstene endres.
const LAST_MODIFIED = new Date('2026-12-10')

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { page: PageKey; priority: number }[] = [
    { page: '', priority: 1 },
    { page: 'elo-rating', priority: 0.9 },
    { page: 'leaderboard', priority: 0.8 },
    ...SPORTS.map((s) => ({ page: s.slug as PageKey, priority: s.slug === 'table-tennis' ? 0.8 : 0.7 })),
  ]

  const entries: MetadataRoute.Sitemap = []
  for (const { page, priority } of pages) {
    const languages = languageAlternates(page)
    for (const locale of localesFor(page)) {
      entries.push({
        url: absolute(href(locale, page)),
        lastModified: LAST_MODIFIED,
        changeFrequency: 'monthly',
        priority: locale.path === '' ? priority : Math.round((priority - 0.1) * 10) / 10,
        alternates: { languages },
      })
    }
  }

  entries.push(
    { url: absolute('/support'), lastModified: LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 },
    { url: absolute('/privacy'), lastModified: LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.2 },
  )
  return entries
}
