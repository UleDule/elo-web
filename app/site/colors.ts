// Fargene fra butikkbildene («Mørk scene, fargeflyt i lyset» i lag_utkast.py i
// Butikkoppføringer). Seks bilder, seks farger: lilla, magenta, rosa, korall, oransje, gull.
// Nettsiden bruker de samme, så butikkene og nettsiden ser ut som samme sak.

/** Lyset bak telefonen og ringen rundt den, ett per bilde (FLYT_LYS) */
export const FLOW = ['#9B6BFF', '#C25CF2', '#EC5CBE', '#FF6B8F', '#FF8A52', '#FFB838'] as const

/** Det store ordet i overskriften går fra én farge til den neste (FLYT_TEKST) */
export const FLOW_TEXT = ['#B892FF', '#DA86FF', '#FF7FC8', '#FF7F92', '#FF9C5E', '#FFC244', '#FFE06A'] as const

/** Plassen i fargeflyten, med navnene sidene bruker */
export const TONE_INDEX = { purple: 0, lilac: 1, pink: 2, coral: 3, orange: 4, gold: 5 } as const
export type Tone = keyof typeof TONE_INDEX

export function flow(tone: Tone): string {
  return FLOW[TONE_INDEX[tone]]
}

/** '#9B6BFF', 0.4 -> 'rgba(155,107,255,0.4)' */
export function rgba(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`
}

/** Mykt lys i en farge, til bakgrunner: sterkest i midten, borte ved kanten */
export function light(hex: string, strength = 0.4): string {
  return `radial-gradient(closest-side, ${rgba(hex, strength)} 0%, ${rgba(hex, strength * 0.42)} 48%, ${rgba(hex, 0)} 100%)`
}

/** Fargene på plasstallet, som i appen (player_card.dart): gull, sølv, bronse, så lilla */
export const RANK_COLORS = [
  ['#FFFCE8', '#FFD700', '#9A7800', '#FFE44D'],
  ['#FFFFFF', '#D8D8D8', '#707070', '#E8E8E8'],
  ['#FFDDB8', '#CD7F32', '#7A4018', '#D99548'],
  ['#E8D8FF', '#B088FF', '#5C2E9E', '#BB96FF'],
] as const
