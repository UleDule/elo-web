import { Cairo, Noto_Sans_JP, Noto_Sans_KR, Oswald } from 'next/font/google'
import { bebas, inter } from '@/app/fonts'
import type { Locale } from '@/app/site/config'

// Overskriftsskriftene til språkene Bebas Neue ikke dekker, som i butikkbildene:
// Oswald (kyrillisk, vietnamesisk), Cairo (arabisk) og Noto Sans (japansk, koreansk).
// Ingen av dem forhåndslastes. Nettleseren henter bare den skriften siden bruker.
const oswald = Oswald({
  weight: '700',
  subsets: ['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext', 'vietnamese'],
  variable: '--font-headline',
  preload: false,
})
const cairo = Cairo({
  weight: '800',
  subsets: ['arabic', 'latin'],
  variable: '--font-headline',
  preload: false,
})
const notoJp = Noto_Sans_JP({ weight: '900', variable: '--font-headline', preload: false })
const notoKr = Noto_Sans_KR({ weight: '900', variable: '--font-headline', preload: false })

const DISPLAY = { bebas, oswald, cairo, jp: notoJp, kr: notoKr }

/** Klassene som setter --font-inter og --font-headline på <html>. */
export function fontClasses(display: Locale['display']): string {
  return `${inter.variable} ${DISPLAY[display].variable}`
}
