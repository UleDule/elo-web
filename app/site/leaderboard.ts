// Rankinglista (/leaderboard): én liste som bare ligger i nettleseren.
//
// Kampene er fasiten. Ratingen lagres aldri: den regnes ut hver gang ved å spille
// kampene på nytt med singles() fra elo.ts, som regner likt som appen. Hver kamp
// lagrer K-faktoren som gjaldt da den ble registrert, slik appen gjør.
//
// Fila har bare ren logikk og importerer bare elo.ts (med filendelse), så Node kan
// lese den direkte i kontrollen: node scripts/liste-kontroll.mjs
import { DEFAULT_K, DEFAULT_START, K_FACTORS, singles, type KFactor, type Outcome } from './elo.ts'

export const FORMAT = 'elo-rankings-list'
export const VERSION = 1
export const MAX_PLAYERS = 100
export const MAX_MATCHES = 2000
export const MAX_PLAYER_NAME = 30
export const MAX_LIST_NAME = 40
/** Største fil importen leser. 2000 kamper er godt under dette. */
export const MAX_FILE_BYTES = 512 * 1024
/** Så mange kamper historikken viser. Resten lagres, for de trengs til utregningen. */
export const HISTORY_SHOWN = 25

export type ListPlayer = { id: number; name: string }

export type ListMatch = {
  /** Spiller A og B (id) */
  a: number
  b: number
  result: Outcome
  /** K-faktoren som gjaldt da kampen ble registrert */
  k: KFactor
  /** Tidspunkt i millisekunder */
  at: number
}

export type SavedList = {
  format: typeof FORMAT
  version: typeof VERSION
  name: string
  /** K-faktoren for nye kamper */
  k: KFactor
  allowDraw: boolean
  players: ListPlayer[]
  matches: ListMatch[]
}

export function emptyList(): SavedList {
  return {
    format: FORMAT,
    version: VERSION,
    name: '',
    k: DEFAULT_K,
    allowDraw: false,
    players: [],
    matches: [],
  }
}

// ---------------------------------------------------------------------------
// Utregning
// ---------------------------------------------------------------------------

export type Standing = {
  id: number
  name: string
  rank: number
  rating: number
  played: number
  wins: number
  draws: number
  losses: number
  /** Endringen i spillerens siste kamp. null før første kamp. */
  lastChange: number | null
}

export type PlayedMatch = ListMatch & {
  /** Plassen i list.matches */
  index: number
  changeA: number
  changeB: number
}

/** Spiller alle kampene på nytt fra start. Gir tabellen og endringen i hver kamp. */
export function replay(list: SavedList): { standings: Standing[]; played: PlayedMatch[] } {
  const rows = new Map<number, Standing>()
  for (const p of list.players) {
    rows.set(p.id, {
      id: p.id,
      name: p.name,
      rank: 0,
      rating: DEFAULT_START,
      played: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      lastChange: null,
    })
  }

  const played: PlayedMatch[] = []
  list.matches.forEach((m, index) => {
    const a = rows.get(m.a)
    const b = rows.get(m.b)
    if (!a || !b) return
    const r = singles(a.rating, b.rating, m.k, m.result)
    a.rating = r.newA
    b.rating = r.newB
    a.played++
    b.played++
    a.lastChange = r.changeA
    b.lastChange = r.changeB
    if (m.result === 'draw') {
      a.draws++
      b.draws++
    } else {
      const [winner, loser] = m.result === 'a' ? [a, b] : [b, a]
      winner.wins++
      loser.losses++
    }
    played.push({ ...m, index, changeA: r.changeA, changeB: r.changeB })
  })

  // Sortert på rating. Likt: flest seire, så rekkefølgen spillerne ble lagt til.
  const standings = list.players
    .map((p) => rows.get(p.id)!)
    .sort((x, y) => y.rating - x.rating || y.wins - x.wins)
  standings.forEach((row, i) => {
    row.rank = i + 1
  })
  return { standings, played }
}

/** Ratingen til én spiller nå. */
export function ratingOf(list: SavedList, id: number): number {
  return replay(list).standings.find((s) => s.id === id)?.rating ?? DEFAULT_START
}

// ---------------------------------------------------------------------------
// Endringer. Alle gir en ny liste og rører ikke den gamle.
// ---------------------------------------------------------------------------

export type PlayerError = 'empty' | 'tooLong' | 'duplicate' | 'full' | 'unknown' | 'hasMatches'
export type MatchError = 'samePlayer' | 'unknownPlayer' | 'drawNotAllowed' | 'full'

type Result<E> = { ok: true; list: SavedList } | { ok: false; error: E }

/** Navn slik det lagres: uten mellomrom i endene og uten doble mellomrom. */
export function cleanName(name: string): string {
  return name.replace(/\s+/g, ' ').trim()
}

function nameKey(name: string): string {
  return cleanName(name).toLowerCase()
}

function checkPlayerName(list: SavedList, name: string, ownId?: number): PlayerError | null {
  const cleaned = cleanName(name)
  if (cleaned === '') return 'empty'
  if (cleaned.length > MAX_PLAYER_NAME) return 'tooLong'
  if (list.players.some((p) => p.id !== ownId && nameKey(p.name) === nameKey(cleaned))) return 'duplicate'
  return null
}

export function addPlayer(list: SavedList, name: string): Result<PlayerError> {
  if (list.players.length >= MAX_PLAYERS) return { ok: false, error: 'full' }
  const error = checkPlayerName(list, name)
  if (error) return { ok: false, error }
  const id = list.players.reduce((max, p) => Math.max(max, p.id), 0) + 1
  return { ok: true, list: { ...list, players: [...list.players, { id, name: cleanName(name) }] } }
}

export function renamePlayer(list: SavedList, id: number, name: string): Result<PlayerError> {
  if (!list.players.some((p) => p.id === id)) return { ok: false, error: 'unknown' }
  const error = checkPlayerName(list, name, id)
  if (error) return { ok: false, error }
  return {
    ok: true,
    list: { ...list, players: list.players.map((p) => (p.id === id ? { ...p, name: cleanName(name) } : p)) },
  }
}

export function hasMatches(list: SavedList, id: number): boolean {
  return list.matches.some((m) => m.a === id || m.b === id)
}

/** En spiller kan bare fjernes når spilleren ikke har kamper. Ellers ville de andres rating endret seg. */
export function removePlayer(list: SavedList, id: number): Result<PlayerError> {
  if (!list.players.some((p) => p.id === id)) return { ok: false, error: 'unknown' }
  if (hasMatches(list, id)) return { ok: false, error: 'hasMatches' }
  return { ok: true, list: { ...list, players: list.players.filter((p) => p.id !== id) } }
}

/** Registrerer en kamp med K-faktoren lista har akkurat nå. */
export function addMatch(list: SavedList, a: number, b: number, result: Outcome, at: number): Result<MatchError> {
  if (a === b) return { ok: false, error: 'samePlayer' }
  const ids = new Set(list.players.map((p) => p.id))
  if (!ids.has(a) || !ids.has(b)) return { ok: false, error: 'unknownPlayer' }
  if (result === 'draw' && !list.allowDraw) return { ok: false, error: 'drawNotAllowed' }
  if (list.matches.length >= MAX_MATCHES) return { ok: false, error: 'full' }
  return { ok: true, list: { ...list, matches: [...list.matches, { a, b, result, k: list.k, at }] } }
}

/** Angrer siste kamp. Lista er som før kampen ble registrert. */
export function undoLastMatch(list: SavedList): SavedList {
  if (list.matches.length === 0) return list
  return { ...list, matches: list.matches.slice(0, -1) }
}

export function setListName(list: SavedList, name: string): SavedList {
  return { ...list, name: name.slice(0, MAX_LIST_NAME) }
}

/** Ny K-faktor gjelder kampene som registreres etterpå. Gamle kamper beholder sin. */
export function setKFactor(list: SavedList, k: KFactor): SavedList {
  return { ...list, k }
}

export function setAllowDraw(list: SavedList, allowDraw: boolean): SavedList {
  return { ...list, allowDraw }
}

// ---------------------------------------------------------------------------
// Lagring, eksport og import
// ---------------------------------------------------------------------------

/** Teksten som lagres i nettleseren og i eksportfila. En datafil, ikke en rapport. */
export function serialize(list: SavedList): string {
  return JSON.stringify(list)
}

export type ImportError =
  | 'tooLarge'
  | 'notJson'
  | 'notObject'
  | 'wrongFormat'
  | 'wrongVersion'
  | 'badName'
  | 'badK'
  | 'badAllowDraw'
  | 'badPlayers'
  | 'tooManyPlayers'
  | 'badPlayer'
  | 'duplicatePlayer'
  | 'badMatches'
  | 'tooManyMatches'
  | 'badMatch'
  | 'matchUnknownPlayer'

export type ImportResult = { ok: true; list: SavedList } | { ok: false; error: ImportError }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isKFactor(value: unknown): value is KFactor {
  return (K_FACTORS as readonly unknown[]).includes(value)
}

/** Tegn som ikke hører hjemme i et navn (linjeskift, tabulator og andre styretegn) */
function hasControlCharacters(s: string): boolean {
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i)
    if (code < 32 || code === 127) return true
  }
  return false
}

/**
 * Leser en lagret eller importert liste. En importert fil er upålitelig: alt
 * kontrolleres, og resultatet bygges opp på nytt av bare de feltene vi kjenner.
 * Det som er feil, avvises. Ingenting rettes stilltiende.
 */
export function parseList(text: string): ImportResult {
  if (text.length > MAX_FILE_BYTES) return { ok: false, error: 'tooLarge' }
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return { ok: false, error: 'notJson' }
  }
  if (!isRecord(data)) return { ok: false, error: 'notObject' }
  if (data.format !== FORMAT) return { ok: false, error: 'wrongFormat' }
  if (data.version !== VERSION) return { ok: false, error: 'wrongVersion' }
  if (typeof data.name !== 'string' || data.name.length > MAX_LIST_NAME || hasControlCharacters(data.name)) {
    return { ok: false, error: 'badName' }
  }
  if (!isKFactor(data.k)) return { ok: false, error: 'badK' }
  if (typeof data.allowDraw !== 'boolean') return { ok: false, error: 'badAllowDraw' }

  if (!Array.isArray(data.players)) return { ok: false, error: 'badPlayers' }
  if (data.players.length > MAX_PLAYERS) return { ok: false, error: 'tooManyPlayers' }
  const players: ListPlayer[] = []
  const ids = new Set<number>()
  const names = new Set<string>()
  for (const p of data.players as unknown[]) {
    if (!isRecord(p)) return { ok: false, error: 'badPlayer' }
    const { id, name } = p
    if (typeof id !== 'number' || !Number.isInteger(id) || id < 1 || id > 1_000_000) {
      return { ok: false, error: 'badPlayer' }
    }
    if (
      typeof name !== 'string' ||
      name !== cleanName(name) ||
      name === '' ||
      name.length > MAX_PLAYER_NAME ||
      hasControlCharacters(name)
    ) {
      return { ok: false, error: 'badPlayer' }
    }
    if (ids.has(id) || names.has(nameKey(name))) return { ok: false, error: 'duplicatePlayer' }
    ids.add(id)
    names.add(nameKey(name))
    players.push({ id, name })
  }

  if (!Array.isArray(data.matches)) return { ok: false, error: 'badMatches' }
  if (data.matches.length > MAX_MATCHES) return { ok: false, error: 'tooManyMatches' }
  const matches: ListMatch[] = []
  for (const m of data.matches as unknown[]) {
    if (!isRecord(m)) return { ok: false, error: 'badMatch' }
    const { a, b, result, k, at } = m
    if (typeof a !== 'number' || typeof b !== 'number' || !Number.isInteger(a) || !Number.isInteger(b) || a === b) {
      return { ok: false, error: 'badMatch' }
    }
    if (result !== 'a' && result !== 'b' && result !== 'draw') return { ok: false, error: 'badMatch' }
    if (!isKFactor(k)) return { ok: false, error: 'badMatch' }
    if (typeof at !== 'number' || !Number.isFinite(at) || at < 0) return { ok: false, error: 'badMatch' }
    if (!ids.has(a) || !ids.has(b)) return { ok: false, error: 'matchUnknownPlayer' }
    matches.push({ a, b, result, k, at })
  }

  return {
    ok: true,
    list: {
      format: FORMAT,
      version: VERSION,
      name: data.name,
      k: data.k,
      allowDraw: data.allowDraw,
      players,
      matches,
    },
  }
}
