// ELO-utregningen til kalkulatoren og regneeksemplene.
// SKAL regne likt som appen: lib/services/elo_service.dart i app-repoet
// (calculateMatchElo, calculateDrawElo, calculateDoublesElo). Samme formel, samme
// rekkefølge på regnestykkene og samme avrunding. Endres appen, endres denne fila,
// og scripts/elo-kontroll.mjs kjøres på nytt.
//
// Fila har ingen importer og ingen TypeScript som må oversettes, så Node kan lese
// den direkte i kontrollen.

export type Outcome = 'a' | 'b' | 'draw'

/** K-faktorene appen tilbyr: Treg, Normal, Rask */
export const K_FACTORS = [16, 32, 64] as const
export type KFactor = (typeof K_FACTORS)[number]
export const DEFAULT_K: KFactor = 32
export const DEFAULT_START = 1000
/** Grensene appen bruker for egen start-ELO */
export const MIN_RATING = 100
export const MAX_RATING = 3000

/**
 * Dart sin num.round(): halve rundes BORT fra null (12.5 -> 13, -12.5 -> -13).
 * Math.round i JavaScript runder halve oppover (-12.5 -> -12), så den kan ikke brukes direkte.
 */
export function dartRound(x: number): number {
  const avrundet = Math.round(Math.abs(x))
  return x < 0 && avrundet !== 0 ? -avrundet : avrundet
}

/** Forventet resultat (0 til 1) for en spiller mot en motstander. */
export function expectedScore(own: number, opponent: number): number {
  return 1 / (1 + Math.pow(10, (opponent - own) / 400))
}

function score(outcome: Outcome, side: 'a' | 'b'): number {
  if (outcome === 'draw') return 0.5
  return outcome === side ? 1 : 0
}

export type SinglesResult = {
  expectedA: number
  expectedB: number
  changeA: number
  changeB: number
  newA: number
  newB: number
}

/** Én kamp mellom to spillere. Hver side regnes og avrundes for seg, som i appen. */
export function singles(ratingA: number, ratingB: number, k: number, outcome: Outcome): SinglesResult {
  const expectedA = expectedScore(ratingA, ratingB)
  const expectedB = expectedScore(ratingB, ratingA)
  const changeA = dartRound(k * (score(outcome, 'a') - expectedA))
  const changeB = dartRound(k * (score(outcome, 'b') - expectedB))
  return {
    expectedA,
    expectedB,
    changeA,
    changeB,
    newA: ratingA + changeA,
    newB: ratingB + changeB,
  }
}

export type DoublesResult = {
  averageA: number
  averageB: number
  expectedA: number
  expectedB: number
  /** Endringen hver av de to spillerne på lag A får */
  changeA: number
  /** Endringen hver av de to spillerne på lag B får */
  changeB: number
}

/**
 * Én doubles-kamp. Snittet av ratingene på hvert lag (heltallsdivisjon, som ~/ i Dart)
 * møtes som to spillere. Begge på et lag får samme endring på sin egen rating.
 */
export function doubles(
  a1: number,
  a2: number,
  b1: number,
  b2: number,
  k: number,
  outcome: Outcome,
): DoublesResult {
  const averageA = Math.trunc((a1 + a2) / 2)
  const averageB = Math.trunc((b1 + b2) / 2)
  const r = singles(averageA, averageB, k, outcome)
  return {
    averageA,
    averageB,
    expectedA: r.expectedA,
    expectedB: r.expectedB,
    changeA: r.changeA,
    changeB: r.changeB,
  }
}

/** Fortegn foran endringen: +12, -12, 0. Bruker ekte minustegn. */
export function formatChange(change: number): string {
  if (change > 0) return `+${change}`
  if (change < 0) return `−${Math.abs(change)}`
  return '0'
}
