// Hvilken overskrift som står i Open Graph-bildet til hver side.
import { DEFAULT_LOCALE, isSportSlug, localeByPath, type Locale } from '@/app/site/config'
import { CONTENT_LOCALES, contentFor } from '@/app/site/content'
import { HOME } from '@/app/site/content/home.generated'
import type { Headline } from '@/app/site/content/types'

/** Språkleddene som har ELO-siden og idrettssidene (en for engelsk) */
export const CONTENT_LOCALES_PATHS = CONTENT_LOCALES.map((l) => (l.path === '' ? 'en' : l.path))

export function ogLocale(lang: string): Locale | undefined {
  return lang === 'en' ? DEFAULT_LOCALE : localeByPath(lang)
}

export function ogHeadline(locale: Locale, page: string): Headline | undefined {
  if (page === 'home') return HOME[locale.lang].captions.rangering
  const content = contentFor(locale.lang)
  if (!content) return undefined
  if (page === 'elo-rating') return content.elo.headline
  if (page === 'leaderboard') return content.leaderboard.headline
  if (isSportSlug(page)) return content.sports.pages[page].headline
  return undefined
}
