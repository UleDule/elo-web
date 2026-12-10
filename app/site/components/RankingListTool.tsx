'use client'

import { useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { RANK_COLORS } from '@/app/site/colors'
import type { LeaderboardLabels } from '@/app/site/content/types'
import { K_FACTORS, formatChange, singles, type KFactor, type Outcome } from '@/app/site/elo'
import {
  HISTORY_SHOWN,
  MAX_FILE_BYTES,
  MAX_LIST_NAME,
  MAX_MATCHES,
  MAX_PLAYERS,
  MAX_PLAYER_NAME,
  addMatch,
  addPlayer,
  emptyList,
  parseList,
  removePlayer,
  renamePlayer,
  replay,
  serialize,
  setAllowDraw,
  setKFactor,
  setListName,
  undoLastMatch,
  type ImportError,
  type PlayerError,
  type SavedList,
} from '@/app/site/leaderboard'
import { poppins } from '@/app/site/mock/fonts'
import { CloseIcon, EditIcon, LockIcon, UndoIcon } from '@/app/site/mock/icons'
import { Delta } from './elo/parts'

// ---------------------------------------------------------------------------
// Lagring. Lista ligger i localStorage i denne nettleseren og ingen andre steder.
// Det gjøres ingen nettverkskall herfra.
//
// useSyncExternalStore leser lagringen først etter at siden er tegnet på klienten.
// Serveren og første tegning på klienten viser derfor det samme (en tom ramme med
// "henter lista"), og lista kommer rett etterpå. Endres lista i en annen fane,
// følger denne med.
// ---------------------------------------------------------------------------

const STORAGE_KEY = 'elo-rankings-list'
const EXPORT_FILE = 'elo-rankings-list.json'

/** Brukes hvis nettleseren ikke gir tilgang til localStorage (for eksempel privat modus) */
let memory: string | null = null
let storageWorks = true
const listeners = new Set<() => void>()

function readStored(): string | null {
  if (!storageWorks) return memory
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    storageWorks = false
    return memory
  }
}

function writeStored(value: string | null) {
  memory = value
  try {
    if (value === null) window.localStorage.removeItem(STORAGE_KEY)
    else window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    storageWorks = false
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

/** undefined: ikke lest ennå (server og første tegning). null: ingen liste lagret. */
function useStoredText(): string | null | undefined {
  return useSyncExternalStore<string | null | undefined>(subscribe, readStored, () => undefined)
}

// ---------------------------------------------------------------------------

/** Setter verdier inn i en tekst med plassholdere: fill('{name} vant', { name: 'Emma' }) */
function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole))
}

// Spillere uten bilde får forbokstaver på en farget rute, som i appen
// (ui_components.dart: _avatarColors og avatarColorForName). Samme farger og utregning.
const AVATAR_COLORS = ['#B85AFF', '#EC4899', '#EF4444', '#F97316', '#EAB308', '#22C55E', '#06B6D4', '#3B82F6']

function avatarColor(name: string): string {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (name.charCodeAt(i) + ((h << 5) - h)) | 0
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length]
}

function initials(name: string): string {
  const parts = name.split(' ').filter(Boolean)
  const first = (word: string) => Array.from(word)[0] ?? ''
  const letters = parts.length >= 2 ? first(parts[0]) + first(parts[1]) : first(parts[0] ?? '?')
  return letters.toUpperCase()
}

function rankStyle(rank: number): React.CSSProperties {
  const c = RANK_COLORS[Math.min(rank, RANK_COLORS.length) - 1]
  return { '--r1': c[0], '--r2': c[1], '--r3': c[2], '--r4': c[3] } as React.CSSProperties
}

const TABS = ['match', 'players', 'settings'] as const
type Tab = (typeof TABS)[number]

// Fanene skal få plass i bredden på alle språk. På de fleste språk og skjermer gjør de det
// som de er. Ellers blir skriften litt mindre, ned til 12 px, på én linje. Hjelper ikke det,
// kan navn med flere ord gå over to linjer, og skriften krymper videre ned til 10 px.
// Et ord deles bare som siste utvei. Se .rl-tabs i site.css.
const TAB_FONT = 14

function fitTabs(el: HTMLElement) {
  const fits = () => el.scrollWidth <= el.clientWidth
  const set = (scale: number, fit?: 'wrap' | 'break') => {
    el.style.setProperty('--tab-scale', String(scale))
    if (fit) el.dataset.fit = fit
    else delete el.dataset.fit
  }
  set(1)
  if (fits()) return
  // På én linje vokser raden i takt med skriften, bortsett fra luften rundt og mellom knappene
  const style = getComputedStyle(el)
  const fixed = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight) + parseFloat(style.columnGap) * (el.children.length - 1)
  const scale = Math.floor(((el.clientWidth - fixed) / (el.scrollWidth - fixed) - 0.004) * 1000) / 1000
  if (scale >= 12 / TAB_FONT) {
    set(scale)
    if (fits()) return
  }
  for (const px of [12, 11, 10]) {
    set(px / TAB_FONT, 'wrap')
    if (fits()) return
  }
  set(10 / TAB_FONT, 'break')
}

function useTabFit(row: React.RefObject<HTMLDivElement | null>, playerCount: number) {
  useLayoutEffect(() => {
    const el = row.current
    if (!el) return
    const fit = () => fitTabs(el)
    fit()
    // Raden endrer bredde med skjermen, og teksten endrer bredde når skriften er lastet
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    document.fonts?.ready.then(fit)
    return () => observer.disconnect()
  }, [row, playerCount])
}

type Confirm = null | { kind: 'clear' } | { kind: 'import'; list: SavedList }

/**
 * Rankinglista. To ting som skal være lette å skille: feltet der lista endres
 * (kamp, spillere, innstillinger), og selve lista, tegnet som scoreboardet i appen.
 * Nederst står det hvor lista ligger, og der flyttes eller tømmes den.
 *
 * All logikk ligger i app/site/leaderboard.ts: kampene er fasiten, og tabellen
 * regnes ut på nytt fra dem hver gang.
 * Alt brukeren har skrevet eller importert vises som tekst, aldri som HTML.
 */
export function RankingListTool({
  labels,
  local,
}: {
  labels: LeaderboardLabels
  /** Hvor lista ligger: overskrift og forklaring over eksport og import */
  local: { h2: string; body: string }
}) {
  const stored = useStoredText()
  const ready = stored !== undefined
  const list = useMemo<SavedList>(() => {
    if (stored === undefined || stored === null) return emptyList()
    const parsed = parseList(stored)
    return parsed.ok ? parsed.list : emptyList()
  }, [stored])
  const table = useMemo(() => replay(list), [list])

  /** Fanen brukeren har valgt. null: spillere til det er to av dem, deretter kamp. */
  const [chosenTab, setTab] = useState<Tab | null>(null)
  const [newName, setNewName] = useState('')
  const [addError, setAddError] = useState<PlayerError | null>(null)
  const [edit, setEdit] = useState<{ id: number; name: string; error: PlayerError | null } | null>(null)
  const [removeError, setRemoveError] = useState<number | null>(null)
  const [playerA, setPlayerA] = useState<number | null>(null)
  const [playerB, setPlayerB] = useState<number | null>(null)
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  const [confirm, setConfirm] = useState<Confirm>(null)
  const [importError, setImportError] = useState<ImportError | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const tabRow = useRef<HTMLDivElement>(null)
  useTabFit(tabRow, list.players.length)

  const save = (next: SavedList) => {
    if (ready) writeStored(serialize(next))
  }
  const nameOf = (id: number) => list.players.find((p) => p.id === id)?.name ?? '?'
  const playerErrors: Record<PlayerError, string> = {
    empty: labels.errEmpty,
    tooLong: labels.errTooLong,
    duplicate: labels.errDuplicate,
    full: labels.errFull,
    unknown: labels.errEmpty,
    hasMatches: labels.removeBlocked,
  }

  // Valgene i kampskjemaet kan peke på spillere som er fjernet, eller på samme spiller
  const ids = new Set(list.players.map((p) => p.id))
  const a = playerA !== null && ids.has(playerA) ? playerA : null
  const b = playerB !== null && ids.has(playerB) && playerB !== a ? playerB : null
  const result: Outcome | null = outcome === 'draw' && !list.allowDraw ? null : outcome
  const ratings = new Map(table.standings.map((s) => [s.id, s.rating]))
  const preview =
    a !== null && b !== null && result !== null ? singles(ratings.get(a)!, ratings.get(b)!, list.k, result) : null
  const matchesFull = list.matches.length >= MAX_MATCHES
  const sortedPlayers = [...list.players].sort((x, y) => x.name.localeCompare(y.name))
  const hasContent = list.players.length > 0 || list.matches.length > 0 || list.name !== ''
  const enoughPlayers = list.players.length >= 2
  const tab: Tab = chosenTab ?? (enoughPlayers ? 'match' : 'players')
  const title = list.name.trim() || labels.standings
  const lastMatch = table.played[table.played.length - 1]

  function submitNewPlayer(event: React.FormEvent) {
    event.preventDefault()
    const added = addPlayer(list, newName)
    if (!added.ok) {
      setAddError(added.error)
      return
    }
    save(added.list)
    setNewName('')
    setAddError(null)
    // Brukeren legger til spillere: fanen skal ikke bytte under dem når den andre kommer
    setTab('players')
  }

  function submitRename(event: React.FormEvent) {
    event.preventDefault()
    if (!edit) return
    const renamed = renamePlayer(list, edit.id, edit.name)
    if (!renamed.ok) {
      setEdit({ ...edit, error: renamed.error })
      return
    }
    save(renamed.list)
    setEdit(null)
  }

  function remove(id: number) {
    const removed = removePlayer(list, id)
    if (!removed.ok) {
      setRemoveError(id)
      return
    }
    setRemoveError(null)
    save(removed.list)
  }

  function submitMatch(event: React.FormEvent) {
    event.preventDefault()
    if (a === null || b === null || result === null) return
    const added = addMatch(list, a, b, result, Date.now())
    if (!added.ok) return
    save(added.list)
    setOutcome(null)
  }

  function exportList() {
    const url = URL.createObjectURL(new Blob([serialize(list)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = EXPORT_FILE
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  async function chooseFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setConfirm(null)
    if (file.size > MAX_FILE_BYTES) {
      setImportError('tooLarge')
      return
    }
    let text: string
    try {
      text = await file.text()
    } catch {
      setImportError('notJson')
      return
    }
    const parsed = parseList(text)
    if (!parsed.ok) {
      setImportError(parsed.error)
      return
    }
    setImportError(null)
    setConfirm({ kind: 'import', list: parsed.list })
  }

  function importMessage(error: ImportError): string {
    const e = labels.importErrors
    switch (error) {
      case 'tooLarge':
        return e.tooLarge
      case 'notJson':
        return e.notJson
      case 'notObject':
      case 'wrongFormat':
        return e.wrongFormat
      case 'wrongVersion':
        return e.wrongVersion
      case 'tooManyPlayers':
      case 'tooManyMatches':
        return e.tooMany
      default:
        return e.invalid
    }
  }

  function confirmed() {
    if (!confirm) return
    if (confirm.kind === 'clear') writeStored(null)
    else save(confirm.list)
    setConfirm(null)
    setEdit(null)
    setRemoveError(null)
    setOutcome(null)
    setPlayerA(null)
    setPlayerB(null)
    setTab(null)
  }

  function tabKey(event: React.KeyboardEvent) {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (step === 0) return
    event.preventDefault()
    const next = TABS[(TABS.indexOf(tab) + step + TABS.length) % TABS.length]
    setTab(next)
    document.getElementById(`list-tab-${next}`)?.focus()
  }

  const tabNames: Record<Tab, string> = { match: labels.newMatch, players: labels.players, settings: labels.settings }
  const outcomes: { value: Outcome; label: string; full: string }[] = []
  if (a !== null && b !== null) {
    outcomes.push({ value: 'a', label: nameOf(a), full: fill(labels.won, { name: nameOf(a) }) })
    if (list.allowDraw) outcomes.push({ value: 'draw', label: labels.draw, full: labels.draw })
    outcomes.push({ value: 'b', label: nameOf(b), full: fill(labels.won, { name: nameOf(b) }) })
  }
  const history = table.played.slice(-HISTORY_SHOWN).reverse()

  return (
    <div className={`rl ${poppins.variable}`} data-testid="list-tool" data-ready={ready}>
      <div className="rl-grid">
        {/* Feltet der lista endres */}
        <section className="rl-edit site-card" aria-labelledby="list-edit-title" data-testid="list-edit">
          <h2 id="list-edit-title" className="rl-edit-title">
            <EditIcon />
            {labels.editHeading}
          </h2>
          <div ref={tabRow} className="rl-tabs" role="tablist" aria-labelledby="list-edit-title">
            {TABS.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                id={`list-tab-${name}`}
                aria-selected={tab === name}
                aria-controls="list-panel"
                tabIndex={tab === name ? 0 : -1}
                onClick={() => setTab(name)}
                onKeyDown={tabKey}
              >
                <span className="rl-tab-label">{tabNames[name]}</span>
                {name === 'players' && list.players.length > 0 && <span className="rl-tab-count">{list.players.length}</span>}
              </button>
            ))}
          </div>

          <div className="rl-panel" role="tabpanel" id="list-panel" aria-labelledby={`list-tab-${tab}`} data-testid={`list-${tab}`}>
            {/* Ny kamp */}
            {tab === 'match' &&
              (!enoughPlayers ? (
                <p className="rl-hint">{labels.needTwoPlayers}</p>
              ) : (
                <form onSubmit={submitMatch}>
                  <div className="rl-versus">
                    <PlayerSelect
                      id="list-a"
                      label={labels.playerA}
                      placeholder={labels.choosePlayer}
                      players={sortedPlayers.filter((p) => p.id !== b)}
                      value={a}
                      onChange={setPlayerA}
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element -- lite, ferdig pakket bilde */}
                    <img className="rl-vs" src="/demo/vs.webp" alt="" />
                    <PlayerSelect
                      id="list-b"
                      label={labels.playerB}
                      placeholder={labels.choosePlayer}
                      players={sortedPlayers.filter((p) => p.id !== a)}
                      value={b}
                      onChange={setPlayerB}
                    />
                  </div>

                  {outcomes.length > 0 && (
                    <fieldset className="mt-5">
                      <legend className="site-label">{labels.result}</legend>
                      <div className="seg">
                        {outcomes.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            aria-pressed={option.value === result}
                            aria-label={option.full}
                            title={option.full}
                            data-outcome={option.value}
                            onClick={() => setOutcome(option.value)}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  <div className="mt-4" aria-live="polite">
                    {preview && a !== null && b !== null ? (
                      <div className="grid gap-2" data-testid="list-preview">
                        <PreviewRow name={nameOf(a)} before={ratings.get(a)!} after={preview.newA} change={preview.changeA} />
                        <PreviewRow name={nameOf(b)} before={ratings.get(b)!} after={preview.newB} change={preview.changeB} />
                      </div>
                    ) : (
                      <p className="rl-hint">{labels.pickTwo}</p>
                    )}
                  </div>

                  <button type="submit" disabled={!preview || matchesFull} className="rl-primary mt-5 w-full">
                    {labels.confirmMatch}
                  </button>
                  {matchesFull && <p className="rl-error">{labels.matchesFull}</p>}
                  <p className="rl-note">{labels.doublesNote}</p>
                </form>
              ))}

            {/* Spillere */}
            {tab === 'players' && (
              <>
                <form onSubmit={submitNewPlayer} className="flex gap-2">
                  <input
                    id="list-new-player"
                    type="text"
                    value={newName}
                    maxLength={MAX_PLAYER_NAME}
                    disabled={!ready}
                    onChange={(e) => {
                      setNewName(e.target.value)
                      setAddError(null)
                    }}
                    placeholder={labels.addPlaceholder}
                    aria-label={labels.addPlaceholder}
                    aria-invalid={addError !== null}
                    autoComplete="off"
                    className="site-input"
                  />
                  <button type="submit" disabled={!ready} className="rl-primary shrink-0">
                    {labels.add}
                  </button>
                </form>
                {addError && (
                  <p className="rl-error" role="alert">
                    {playerErrors[addError]}
                  </p>
                )}

                {list.players.length > 0 && (
                  <>
                    <ul className="rl-players" data-testid="list-player-list">
                      {list.players.map((p) => (
                        <li key={p.id}>
                          {edit?.id === p.id ? (
                            <form onSubmit={submitRename} className="flex flex-col gap-2 py-1.5">
                              <input
                                type="text"
                                value={edit.name}
                                maxLength={MAX_PLAYER_NAME}
                                onChange={(e) => setEdit({ id: p.id, name: e.target.value, error: null })}
                                aria-label={labels.rename}
                                autoComplete="off"
                                autoFocus
                                className="site-input"
                              />
                              {edit.error && (
                                <p className="rl-error mt-0" role="alert">
                                  {playerErrors[edit.error]}
                                </p>
                              )}
                              <div className="flex gap-2">
                                <button type="submit" className="rl-quiet">
                                  {labels.save}
                                </button>
                                <button type="button" className="rl-quiet" onClick={() => setEdit(null)}>
                                  {labels.cancel}
                                </button>
                              </div>
                            </form>
                          ) : (
                            <>
                              <div className="flex items-center gap-1">
                                <span className="rl-player-name">{p.name}</span>
                                <button
                                  type="button"
                                  className="rl-icon-button"
                                  aria-label={`${labels.rename}: ${p.name}`}
                                  title={labels.rename}
                                  data-action="rename"
                                  onClick={() => {
                                    setRemoveError(null)
                                    setEdit({ id: p.id, name: p.name, error: null })
                                  }}
                                >
                                  <EditIcon />
                                </button>
                                <button
                                  type="button"
                                  className="rl-icon-button"
                                  aria-label={`${labels.remove}: ${p.name}`}
                                  title={labels.remove}
                                  data-action="remove"
                                  onClick={() => remove(p.id)}
                                >
                                  <CloseIcon />
                                </button>
                              </div>
                              {removeError === p.id && (
                                <p className="rl-error mt-0 pb-2" role="alert">
                                  {labels.removeBlocked}
                                </p>
                              )}
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                    <p className="rl-note tabular-nums">{fill(labels.playerCount, { count: list.players.length, max: MAX_PLAYERS })}</p>
                  </>
                )}

                {enoughPlayers && (
                  <button type="button" className="rl-quiet mt-4 w-full" data-testid="list-to-match" onClick={() => setTab('match')}>
                    {labels.registerMatch}
                  </button>
                )}
              </>
            )}

            {/* Innstillinger */}
            {tab === 'settings' && (
              <>
                <label htmlFor="list-name" className="site-label">
                  {labels.listName}
                </label>
                <input
                  id="list-name"
                  type="text"
                  value={list.name}
                  maxLength={MAX_LIST_NAME}
                  disabled={!ready}
                  onChange={(e) => save(setListName(list, e.target.value))}
                  placeholder={labels.listNamePlaceholder}
                  autoComplete="off"
                  className="site-input"
                />

                <fieldset className="mt-5">
                  <legend className="site-label">{labels.kFactor}</legend>
                  <div className="seg seg-fit">
                    {K_FACTORS.map((k: KFactor) => (
                      <button key={k} type="button" aria-pressed={list.k === k} data-k={k} onClick={() => save(setKFactor(list, k))}>
                        {labels.kNames[k]} ({k})
                      </button>
                    ))}
                  </div>
                  <p className="rl-note">{labels.kHint}</p>
                </fieldset>

                <label className="rl-check">
                  <input
                    id="list-allow-draw"
                    type="checkbox"
                    checked={list.allowDraw}
                    onChange={(e) => save(setAllowDraw(list, e.target.checked))}
                  />
                  {labels.allowDraw}
                </label>
              </>
            )}
          </div>
        </section>

        {/* Lista, tegnet som scoreboardet i appen, og kampene under */}
        <div className="rl-view">
          <section className="rl-board" data-testid="list-table">
            <header className="rl-board-head">
              <h2 className="rl-board-title">{title}</h2>
            </header>
            <div className="rl-board-body">
              {list.players.length === 0 ? (
                <>
                  <div className="rl-ghost" aria-hidden="true">
                    {[1, 2, 3].map((rank) => (
                      <div key={rank} className="rl-row">
                        <span className="rl-rank">
                          <span style={rankStyle(rank)}>{rank}</span>
                        </span>
                        <i />
                        <i />
                      </div>
                    ))}
                  </div>
                  {ready ? (
                    <div className="rl-empty">
                      <p className="rl-empty-title">{labels.emptyTitle}</p>
                      <p>{labels.emptyBody}</p>
                    </div>
                  ) : (
                    <p className="rl-empty" data-testid="list-loading">
                      {labels.loading}
                    </p>
                  )}
                </>
              ) : (
                <>
                  <table className="rl-table" role="table" aria-label={title}>
                    <thead role="rowgroup">
                      <tr role="row" className="rl-cols">
                        <th role="columnheader" scope="col">
                          {labels.colRank}
                        </th>
                        <th role="columnheader" scope="col">
                          {labels.colPlayer}
                        </th>
                        <th role="columnheader" scope="col">
                          {list.allowDraw ? labels.colRecordDraw : labels.colRecord}
                        </th>
                        <th role="columnheader" scope="col">
                          {labels.colLast}
                        </th>
                        <th role="columnheader" scope="col">
                          {labels.colRating}
                        </th>
                        <td aria-hidden="true" className="rl-avatar" />
                      </tr>
                    </thead>
                    <tbody role="rowgroup">
                      {table.standings.map((s) => {
                        const justPlayed = lastMatch !== undefined && (lastMatch.a === s.id || lastMatch.b === s.id)
                        return (
                          <tr key={s.id} role="row" className="rl-row" data-player={s.name}>
                            <td role="cell" className="rl-rank">
                              <span style={rankStyle(s.rank)}>{s.rank}</span>
                            </td>
                            <th role="rowheader" scope="row" className="rl-name">
                              {s.name}
                            </th>
                            <td role="cell" className="rl-record" data-cell="record">
                              {list.allowDraw ? `${s.wins}-${s.draws}-${s.losses}` : `${s.wins}-${s.losses}`}
                            </td>
                            <td role="cell" className="rl-last" data-cell="last">
                              {s.lastChange !== null && (
                                // Merket til de to som nettopp spilte kommer inn på nytt for hver kamp
                                <span key={justPlayed ? list.matches.length : 0} className={justPlayed ? 'pop-in' : undefined}>
                                  <Delta change={s.lastChange} />
                                </span>
                              )}
                            </td>
                            <td role="cell" className="rl-rating" data-cell="rating">
                              {s.rating}
                            </td>
                            <td aria-hidden="true" className="rl-avatar" style={{ '--c': avatarColor(s.name) } as React.CSSProperties}>
                              {initials(s.name)}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                  {!enoughPlayers && <p className="rl-empty">{labels.emptyBody}</p>}
                </>
              )}
            </div>
          </section>

          {list.players.length > 0 && (
            <section className="rl-history site-card" data-testid="list-history">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="rl-h">{labels.history}</h2>
                {list.matches.length > 0 && (
                  <button type="button" className="rl-quiet rl-quiet-small" onClick={() => save(undoLastMatch(list))} data-testid="list-undo">
                    <UndoIcon />
                    {labels.undo}
                  </button>
                )}
              </div>
              {history.length === 0 ? (
                <p className="rl-hint mt-3">{labels.noMatches}</p>
              ) : (
                <>
                  <ol className="rl-matches">
                    {history.map((m) => {
                      const nameA = nameOf(m.a)
                      const nameB = nameOf(m.b)
                      const sentence =
                        m.result === 'draw'
                          ? fill(labels.drew, { a: nameA, b: nameB })
                          : m.result === 'a'
                            ? fill(labels.beat, { winner: nameA, loser: nameB })
                            : fill(labels.beat, { winner: nameB, loser: nameA })
                      // Endringene står i samme rekkefølge som navnene i setningen
                      const [first, second] = m.result === 'b' ? [m.changeB, m.changeA] : [m.changeA, m.changeB]
                      return (
                        <li key={m.index}>
                          <span className="min-w-0 break-words">{sentence}</span>
                          <span className="flex shrink-0 gap-1.5">
                            <Delta change={first} />
                            <Delta change={second} />
                          </span>
                        </li>
                      )
                    })}
                  </ol>
                  {list.matches.length > HISTORY_SHOWN && (
                    <p className="rl-note">{fill(labels.historyShowing, { shown: HISTORY_SHOWN, total: list.matches.length })}</p>
                  )}
                </>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Hvor lista ligger, og flytt eller tøm */}
      <section className="rl-storage site-card" data-testid="list-data">
        <div className="min-w-0">
          <h2 className="rl-h rl-storage-title">
            <span className="rl-storage-icon" aria-hidden="true">
              <LockIcon />
            </span>
            {local.h2}
          </h2>
          <p className="rl-storage-body">{local.body}</p>
        </div>
        <div className="min-w-0">
          <h3 className="rl-h rl-storage-title">{labels.data}</h3>
          <p className="rl-storage-body">{labels.dataHint}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="rl-quiet" onClick={exportList} disabled={!hasContent} data-testid="list-export">
              {labels.exportFile}
            </button>
            <button type="button" className="rl-quiet" disabled={!ready} onClick={() => fileInput.current?.click()}>
              {labels.importFile}
            </button>
            <input ref={fileInput} type="file" accept="application/json,.json" onChange={chooseFile} className="hidden" data-testid="list-file" />
            <button
              type="button"
              className="rl-quiet"
              disabled={!hasContent}
              data-testid="list-clear"
              onClick={() => {
                setImportError(null)
                setConfirm({ kind: 'clear' })
              }}
            >
              {labels.clear}
            </button>
          </div>

          {importError && (
            <p className="rl-error" role="alert" data-testid="list-import-error">
              {importMessage(importError)}
            </p>
          )}

          {confirm && (
            <div className="rl-confirm" role="alertdialog" aria-labelledby="list-confirm-text" data-testid="list-confirm">
              <p id="list-confirm-text" className="break-words">
                {confirm.kind === 'clear'
                  ? labels.clearConfirm
                  : fill(labels.importConfirm, {
                      name: confirm.list.name.trim() || labels.unnamed,
                      players: confirm.list.players.length,
                      matches: confirm.list.matches.length,
                    })}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className="rl-danger" data-testid="list-confirm-yes" onClick={confirmed}>
                  {confirm.kind === 'clear' ? labels.yesClear : labels.yesReplace}
                </button>
                <button type="button" className="rl-quiet" onClick={() => setConfirm(null)}>
                  {labels.cancel}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function PlayerSelect({
  id,
  label,
  placeholder,
  players,
  value,
  onChange,
}: {
  id: string
  label: string
  placeholder: string
  players: { id: number; name: string }[]
  value: number | null
  onChange: (id: number | null) => void
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="site-label">
        {label}
      </label>
      <select
        id={id}
        value={value === null ? '' : String(value)}
        onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
        className="site-input"
      >
        <option value="">{placeholder}</option>
        {players.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  )
}

function PreviewRow({ name, before, after, change }: { name: string; before: number; after: number; change: number }) {
  return (
    <div className="rl-preview">
      <span className="min-w-0 truncate font-semibold text-white">{name}</span>
      <span className="flex shrink-0 items-center gap-2 tabular-nums whitespace-nowrap" dir="ltr">
        <span className="rl-preview-before">
          {before}
          <span aria-hidden="true">{' → '}</span>
        </span>
        <span className="font-bold text-white" data-preview="after">
          {after}
        </span>
        <span data-preview="change" data-change={formatChange(change)}>
          <Delta change={change} />
        </span>
      </span>
    </div>
  )
}
