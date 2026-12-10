// Metadata og strukturerte data for innholdssidene: tittel, beskrivelse, canonical,
// hreflang (med x-default og returlenker), Open Graph og JSON-LD.
import type { Metadata } from 'next'
import {
  APP_STORE_URL,
  DEFAULT_LOCALE,
  LOCALES,
  PLAY_STORE_URL,
  SITE_NAME,
  SITE_URL,
  absolute,
  href,
  type Locale,
  type SportSlug,
} from '@/app/site/config'
import { CONTENT_LOCALES, contentFor } from '@/app/site/content'
import { HOME } from '@/app/site/content/home.generated'

export type PageKey = '' | 'elo-rating' | 'leaderboard' | SportSlug

/** Språkene en side finnes på. Forsiden finnes på alle, resten der teksten er skrevet. */
export function localesFor(page: PageKey): Locale[] {
  return page === '' ? LOCALES : CONTENT_LOCALES
}

/** Adressen til Open Graph-bildet (app/og/[page]/[lang]/route.tsx) */
export function ogImagePath(locale: Locale, page: PageKey): string {
  return `/og/${page === '' ? 'home' : page}/${locale.path === '' ? 'en' : locale.path}`
}

/** hreflang-lenkene til alle språkversjonene av en side, med x-default (engelsk). */
export function languageAlternates(page: PageKey): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const l of localesFor(page)) languages[l.hreflang] = absolute(href(l, page))
  languages['x-default'] = absolute(href(DEFAULT_LOCALE, page))
  return languages
}

export function pageMetadata({
  locale,
  page,
  title,
  description,
}: {
  locale: Locale
  page: PageKey
  title: string
  description: string
}): Metadata {
  const url = absolute(href(locale, page))
  const image = {
    url: absolute(ogImagePath(locale, page)),
    width: 1200,
    height: 630,
    alt: title,
  }
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(page) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: locale.ogLocale,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}

function endSentence(s: string, lang: string): string {
  if (/[.!?。！？]$/.test(s.trim())) return s.trim()
  // Japansk setter eget punktum, og uten mellomrom etter
  return lang === 'ja' ? `${s.trim()}。` : `${s.trim()}.`
}

function withoutFullStop(s: string): string {
  return s.trim().replace(/[.。]$/, '')
}

/** Tittel og beskrivelse på forsiden. Skrevet for hånd der vi har det, ellers butikkteksten. */
export function homeMeta(locale: Locale): { title: string; description: string } {
  const written = contentFor(locale.lang)?.home
  if (written) return written
  const store = HOME[locale.lang]
  return {
    // Den korte butikkbeskrivelsen har søkeordene (idrettene) på språket sitt
    title: `${withoutFullStop(store.shortDescription)} | ${SITE_NAME}`,
    description: `${endSentence(store.shortDescription, locale.lang)}${locale.lang === 'ja' ? '' : ' '}${store.worksFor}`,
  }
}

export function withBrand(title: string): string {
  return `${title} | ${SITE_NAME}`
}

// ---------------------------------------------------------------------------
// JSON-LD
// ---------------------------------------------------------------------------

const ORGANIZATION_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`
const APP_ID = `${SITE_URL}/#app`

function organization() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: absolute('/logo/app-icon-512.png'),
  }
}

function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': ORGANIZATION_ID },
    inLanguage: LOCALES.map((l) => l.htmlLang),
  }
}

/** Appen. Ingen vurderinger eller antall: bare det som er sant og kan sjekkes. */
function softwareApplication(locale: Locale) {
  const store = HOME[locale.lang]
  return {
    '@type': 'SoftwareApplication',
    '@id': APP_ID,
    name: SITE_NAME,
    description: endSentence(store.shortDescription, locale.lang),
    url: absolute(href(locale)),
    applicationCategory: 'SportsApplication',
    operatingSystem: 'iOS, Android',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    installUrl: [APP_STORE_URL, PLAY_STORE_URL],
    screenshot: absolute(`/phones/${locale.lang}/skjermbilde.jpg`),
    image: absolute('/logo/app-icon-512.png'),
    publisher: { '@id': ORGANIZATION_ID },
    inLanguage: LOCALES.map((l) => l.htmlLang),
  }
}

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  }
}

function faqPage(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

function webPage(locale: Locale, page: PageKey, title: string, description: string) {
  return {
    '@type': 'WebPage',
    '@id': `${absolute(href(locale, page))}#webpage`,
    url: absolute(href(locale, page)),
    name: title,
    description,
    inLanguage: locale.htmlLang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': APP_ID },
  }
}

export function homeJsonLd(locale: Locale) {
  const meta = homeMeta(locale)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      website(),
      softwareApplication(locale),
      webPage(locale, '', meta.title, meta.description),
    ],
  }
}

export function contentJsonLd({
  locale,
  page,
  title,
  description,
  crumbs,
  faq,
  extra = [],
}: {
  locale: Locale
  page: PageKey
  title: string
  description: string
  crumbs: { name: string; path: string }[]
  faq: { q: string; a: string }[]
  /** Ekstra oppføringer, som verktøyet på /leaderboard */
  extra?: object[]
}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      website(),
      softwareApplication(locale),
      webPage(locale, page, title, description),
      breadcrumbs(crumbs),
      faqPage(faq),
      ...extra,
    ],
  }
}

/** Metadata for en idrettsside. Tom hvis språket ikke har teksten. */
export function sportMetadata(locale: Locale, sport: SportSlug): Metadata {
  const t = contentFor(locale.lang)?.sports.pages[sport]
  if (!t) return {}
  return pageMetadata({ locale, page: sport, title: withBrand(t.meta.title), description: t.meta.description })
}
