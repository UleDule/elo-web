import { Bebas_Neue, Inter } from 'next/font/google'

// Brødtekst. Subsets dekker latin, kyrillisk og vietnamesisk. Arabisk, japansk og
// koreansk tar nettleseren fra systemskriften, som på invitasjonssidene.
export const inter = Inter({
  subsets: ['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext', 'vietnamese'],
  variable: '--font-inter',
})

// De store overskriftene bruker samme skrift som butikkbildene: Bebas Neue.
// Språkene som trenger en annen skrift ligger i fonts-intl.ts, så sidene på roten
// (engelsk, invitasjonssidene) ikke får med seg skrifter de ikke bruker.
export const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  variable: '--font-headline',
})
