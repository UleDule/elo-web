// Felles oppsett for innholdssidene (forside, ELO-siden, idrettssidene).
// Invitasjonssidene (join, claim, plakat) bruker fortsatt ?lang= og app/i18n.
import type { LangCode } from '@/app/i18n/types'

export const SITE_URL = 'https://elorankings.com'
export const SITE_NAME = 'ELO Rankings'
export const APP_STORE_URL = 'https://apps.apple.com/app/elo-rankings/id6749603706'
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.nordicworks.elorankings'
export const SUPPORT_EMAIL = 'contact.nordicworks@gmail.com'

export type Locale = {
  /** Språkkoden i ordbøkene (app/i18n) */
  lang: LangCode
  /** Første ledd i adressen. Tom for engelsk, som ligger på roten. */
  path: string
  /** Verdien i hreflang */
  hreflang: string
  /** Verdien i <html lang> */
  htmlLang: string
  /** og:locale */
  ogLocale: string
  /** Språkets eget navn */
  name: string
  dir: 'ltr' | 'rtl'
  /** Skriften til de store overskriftene, som i butikkbildene */
  display: 'bebas' | 'oswald' | 'cairo' | 'jp' | 'kr'
}

// Engelsk først, så resten alfabetisk på eget navn, og arabisk sist: det skrives fra
// høyre og ble stående alene på motsatt side midt i språkmenyen (eiers ønske 10. des).
// Språkvelgeren på invitasjonssidene har flagg og egen rekkefølge.
export const LOCALES: Locale[] = [
  { lang: 'en', path: '', hreflang: 'en', htmlLang: 'en', ogLocale: 'en_US', name: 'English', dir: 'ltr', display: 'bebas' },
  { lang: 'de', path: 'de', hreflang: 'de', htmlLang: 'de', ogLocale: 'de_DE', name: 'Deutsch', dir: 'ltr', display: 'bebas' },
  { lang: 'es', path: 'es', hreflang: 'es', htmlLang: 'es', ogLocale: 'es_ES', name: 'Español', dir: 'ltr', display: 'bebas' },
  { lang: 'fr', path: 'fr', hreflang: 'fr', htmlLang: 'fr', ogLocale: 'fr_FR', name: 'Français', dir: 'ltr', display: 'bebas' },
  { lang: 'id', path: 'id', hreflang: 'id', htmlLang: 'id', ogLocale: 'id_ID', name: 'Indonesia', dir: 'ltr', display: 'bebas' },
  { lang: 'it', path: 'it', hreflang: 'it', htmlLang: 'it', ogLocale: 'it_IT', name: 'Italiano', dir: 'ltr', display: 'bebas' },
  { lang: 'nb', path: 'no', hreflang: 'no', htmlLang: 'nb', ogLocale: 'nb_NO', name: 'Norsk', dir: 'ltr', display: 'bebas' },
  { lang: 'pl', path: 'pl', hreflang: 'pl', htmlLang: 'pl', ogLocale: 'pl_PL', name: 'Polski', dir: 'ltr', display: 'bebas' },
  { lang: 'pt', path: 'pt', hreflang: 'pt', htmlLang: 'pt', ogLocale: 'pt_BR', name: 'Português', dir: 'ltr', display: 'bebas' },
  { lang: 'sq', path: 'sq', hreflang: 'sq', htmlLang: 'sq', ogLocale: 'sq_AL', name: 'Shqip', dir: 'ltr', display: 'bebas' },
  { lang: 'vi', path: 'vi', hreflang: 'vi', htmlLang: 'vi', ogLocale: 'vi_VN', name: 'Tiếng Việt', dir: 'ltr', display: 'oswald' },
  { lang: 'tr', path: 'tr', hreflang: 'tr', htmlLang: 'tr', ogLocale: 'tr_TR', name: 'Türkçe', dir: 'ltr', display: 'bebas' },
  { lang: 'ru', path: 'ru', hreflang: 'ru', htmlLang: 'ru', ogLocale: 'ru_RU', name: 'Русский', dir: 'ltr', display: 'oswald' },
  { lang: 'uk', path: 'uk', hreflang: 'uk', htmlLang: 'uk', ogLocale: 'uk_UA', name: 'Українська', dir: 'ltr', display: 'oswald' },
  { lang: 'ja', path: 'ja', hreflang: 'ja', htmlLang: 'ja', ogLocale: 'ja_JP', name: '日本語', dir: 'ltr', display: 'jp' },
  { lang: 'ko', path: 'ko', hreflang: 'ko', htmlLang: 'ko', ogLocale: 'ko_KR', name: '한국어', dir: 'ltr', display: 'kr' },
  { lang: 'ar', path: 'ar', hreflang: 'ar', htmlLang: 'ar', ogLocale: 'ar_SA', name: 'العربية', dir: 'rtl', display: 'cairo' },
]

export const DEFAULT_LOCALE = LOCALES[0]

export function localeByLang(lang: LangCode): Locale {
  return LOCALES.find((l) => l.lang === lang) ?? DEFAULT_LOCALE
}

/** Språket for første ledd i adressen (/no, /de ...). Engelsk har ikke eget ledd. */
export function localeByPath(segment: string): Locale | undefined {
  return LOCALES.find((l) => l.path !== '' && l.path === segment)
}

/** Idrettssidene. Slug er lik på alle språk. sportKey peker på navnet i app/i18n (sports). */
export const SPORTS = [
  { slug: 'table-tennis', sportKey: 'table_tennis' },
  { slug: 'foosball', sportKey: 'foosball' },
  { slug: 'darts', sportKey: 'darts' },
  { slug: 'pool', sportKey: 'pool' },
] as const

export type SportSlug = (typeof SPORTS)[number]['slug']

export function isSportSlug(s: string): s is SportSlug {
  return SPORTS.some((x) => x.slug === s)
}

/** Stien til en side på et språk: href(locale, 'elo-rating') -> /de/elo-rating */
export function href(locale: Locale, page: '' | 'elo-rating' | 'leaderboard' | SportSlug = ''): string {
  const deler = [locale.path, page].filter(Boolean)
  return '/' + deler.join('/')
}

/** Kolon slik språket skriver det: fransk har et hardt mellomrom foran. */
export function colon(htmlLang: string): string {
  return htmlLang === 'fr' ? `${String.fromCharCode(160)}:` : ':'
}

export type PercentFormat = { format: (share: number) => string }

const PERCENT_SPACE = new Set(['nb', 'de', 'fr', 'es', 'ru'])

/**
 * Prosent uten desimaler, slik språket skriver det (64% på engelsk, 64 % på norsk og tysk,
 * %64 på tyrkisk). Skrives etter faste mønstre og ikke med Intl.NumberFormat: Node på
 * serveren og nettleserne har ikke alltid de samme tabellene (albansk ble "64%" i Node og
 * "64 %" i Chrome), og da skifter teksten når siden våkner i nettleseren. Mønstrene er det
 * Intl i Node 24 gir for hvert språk.
 */
export function percentFormat(htmlLang: string): PercentFormat {
  const lang = htmlLang.split('-')[0]
  const nbsp = String.fromCharCode(160)
  const lrm = String.fromCharCode(0x200e)
  return {
    format: (share) => {
      // Som Intl: halve prosenter rundes opp ut fra desimaltallet (0,145 blir 15 %, ikke 14 %)
      const n = String(Math.round(Number((share * 100).toPrecision(12))))
      if (lang === 'tr') return `%${n}`
      if (lang === 'ar') return `${n}${lrm}%${lrm}`
      return PERCENT_SPACE.has(lang) ? `${n}${nbsp}%` : `${n}%`
    },
  }
}

export function absolute(path: string): string {
  return SITE_URL + (path === '/' ? '' : path)
}
