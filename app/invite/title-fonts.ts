import { Cairo, Oswald } from 'next/font/google'

// Overskriftsskriftene til navn Bebas Neue ikke dekker, som i butikkbildene: Oswald
// (kyrillisk, vietnamesisk) og Cairo (arabisk). Navnet på scoreboardet kan stå i en annen
// skrift enn språket siden vises på, så de velges etter navnet (InviteTitle) og ikke etter
// språket. Ingen av dem forhåndslastes: nettleseren henter dem bare når et navn bruker dem.
export const titleOswald = Oswald({
  weight: '700',
  subsets: ['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext', 'vietnamese'],
  variable: '--font-title',
  preload: false,
})
export const titleCairo = Cairo({
  weight: '800',
  subsets: ['arabic', 'latin'],
  variable: '--font-title',
  preload: false,
})
