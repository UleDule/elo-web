// Oppslag for tekstene til ELO-siden, rankinglista og idrettssidene.
// Et nytt språk: lag <språk>.ts med samme form som nb.ts og legg det til i CONTENT.
// Kjør så scripts/sprak-kontroll.mjs og scripts/bygg-appstrenger.mjs.
// Et språk uten fil her får bare forsiden (butikktekstene), og lenkene til ELO-siden og
// idrettssidene vises ikke på det språket.
import type { LangCode } from '@/app/i18n/types'
import { LOCALES, type Locale } from '@/app/site/config'
import { ar } from './ar'
import { de } from './de'
import { en } from './en'
import { es } from './es'
import { fr } from './fr'
import { id } from './id'
import { it } from './it'
import { ja } from './ja'
import { ko } from './ko'
import { nb } from './nb'
import { pl } from './pl'
import { pt } from './pt'
import { ru } from './ru'
import { sq } from './sq'
import { tr } from './tr'
import type { SiteContent } from './types'
import { uk } from './uk'
import { vi } from './vi'

const CONTENT: Partial<Record<LangCode, SiteContent>> = { en, nb, de, fr, es, pt, it, pl, sq, tr, id, vi, ar, ru, uk, ja, ko }

export function contentFor(lang: LangCode): SiteContent | undefined {
  return CONTENT[lang]
}

export function hasContent(lang: LangCode): boolean {
  return CONTENT[lang] !== undefined
}

/** Språkene som har ELO-siden og idrettssidene. */
export const CONTENT_LOCALES: Locale[] = LOCALES.filter((l) => hasContent(l.lang))

export type { SiteContent, EloContent, SportContent, CommonContent, Headline } from './types'
