// Oppslag for tekstene til ELO-siden og idrettssidene.
// Et nytt språk: lag <språk>.ts med samme form som nb.ts og legg det til i CONTENT.
// Språk uten fil her får bare forsiden (butikktekstene), og lenkene til ELO-siden og
// idrettssidene vises ikke på det språket.
import type { LangCode } from '@/app/i18n/types'
import { LOCALES, type Locale } from '@/app/site/config'
import { de } from './de'
import { en } from './en'
import { fr } from './fr'
import { nb } from './nb'
import type { SiteContent } from './types'

const CONTENT: Partial<Record<LangCode, SiteContent>> = { en, nb, de, fr }

export function contentFor(lang: LangCode): SiteContent | undefined {
  return CONTENT[lang]
}

export function hasContent(lang: LangCode): boolean {
  return CONTENT[lang] !== undefined
}

/** Språkene som har ELO-siden og idrettssidene. */
export const CONTENT_LOCALES: Locale[] = LOCALES.filter((l) => hasContent(l.lang))

export type { SiteContent, EloContent, SportContent, CommonContent, Headline } from './types'
