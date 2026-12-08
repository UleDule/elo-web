'use client'

import { useMemo, useRef, useState, useSyncExternalStore } from 'react'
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
  exampleList,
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
  type MiniList,
  type PlayerError,
} from '@/app/site/leaderboard'

// ---------------------------------------------------------------------------
// Lagring. Lista ligger i localStorage i denne nettleseren og ingen andre steder.
// Det gjøres ingen nettverkskall herfra.
//
// useSyncExternalStore leser lagringen først etter at siden er tegnet på klienten.
// Serveren og første tegning på klienten viser derfor det samme ("henter lista"),
// og lista kommer rett etterpå. Endres lista i en annen fane, følger denne med.
// ---------------------------------------------------------------------------

const STORAGE_KEY = 'elo-rankings-mini'
const EXPORT_FILE = 'elo-rankings-mini.json'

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

const CARD = 'rounded-2xl p-5 sm:p-6 bg-card'
const CARD_STYLE = { border: '1px solid rgba(184,90,255,0.16)' }
const INPUT =
  'w-full min-w-0 rounded-xl px-3.5 py-2.5 text-base text-white bg-black/30 outline-none transition-shadow focus:ring-2 focus:ring-primary placeholder:text-muted/70'
const INPUT_STYLE = { border: '1px solid rgba(184,90,255,0.30)' }
const BUTTON_PRIMARY =
  'rounded-xl px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:brightness-110 transition disabled:opacity-40 disabled:hover:brightness-100'
const BUTTON_QUIET =
  'rounded-xl px-4 py-2.5 text-sm font-semibold text-white bg-white/[0.07] hover:bg-white/[0.12] transition-colors disabled:opacity-40'
const BUTTON_SMALL = 'rounded-lg px-2.5 py-1.5 text-xs font-semibold text-text/85 bg-white/[0.06] hover:bg-white/[0.12] transition-colors'
const HEADING = 'text-lg font-bold text-white'

function changeColor(change: number | null): string | undefined {
  if (change === null || change === 0) return undefined
  return change > 0 ? '#4ADE80' : '#F87171'
}

type Confirm = null | { kind: 'clear' } | { kind: 'import'; list: MiniList }

/**
 * Mini-rangeringen. All logikk ligger i app/site/leaderboard.ts: kampene er fasiten,
 * og tabellen regnes ut på nytt fra dem hver gang.
 * Alt brukeren har skrevet eller importert vises som tekst, aldri som HTML.
 */
export function MiniLeaderboard({ labels }: { labels: LeaderboardLabels }) {
  const stored = useStoredText()
  const list = useMemo<MiniList | null>(() => {
    if (stored === undefined) return null
    if (stored === null) return emptyList()
    const parsed = parseList(stored)
    return parsed.ok ? parsed.list : emptyList()
  }, [stored])
  const table = useMemo(() => (list ? replay(list) : null), [list])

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

  if (!list || !table) {
    return (
      <div className={`${CARD} text-muted`} style={CARD_STYLE} data-testid="mini-loading">
        {labels.loading}
      </div>
    )
  }

  const save = (next: MiniList) => writeStored(serialize(next))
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

  function submitNewPlayer(event: React.FormEvent) {
    event.preventDefault()
    const added = addPlayer(list!, newName)
    if (!added.ok) {
      setAddError(added.error)
      return
    }
    save(added.list)
    setNewName('')
    setAddError(null)
  }

  function submitRename(event: React.FormEvent) {
    event.preventDefault()
    if (!edit) return
    const renamed = renamePlayer(list!, edit.id, edit.name)
    if (!renamed.ok) {
      setEdit({ ...edit, error: renamed.error })
      return
    }
    save(renamed.list)
    setEdit(null)
  }

  function remove(id: number) {
    const removed = removePlayer(list!, id)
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
    const added = addMatch(list!, a, b, result, Date.now())
    if (!added.ok) return
    save(added.list)
    setOutcome(null)
  }

  function exportList() {
    const url = URL.createObjectURL(new Blob([serialize(list!)], { type: 'application/json' }))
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

  const outcomes: { value: Outcome; label: string }[] = []
  if (a !== null && b !== null) {
    outcomes.push({ value: 'a', label: fill(labels.won, { name: nameOf(a) }) })
    if (list.allowDraw) outcomes.push({ value: 'draw', label: labels.draw })
    outcomes.push({ value: 'b', label: fill(labels.won, { name: nameOf(b) }) })
  }

  const history = table.played.slice(-HISTORY_SHOWN).reverse()

  // På telefonen står spillerne først til det er to av dem. Deretter kampen først.
  const order = enoughPlayers
    ? { match: 'order-1', table: 'order-2', history: 'order-3', players: 'order-4', settings: 'order-5', data: 'order-6' }
    : { players: 'order-1', match: 'order-2', table: 'order-3', history: 'order-4', settings: 'order-5', data: 'order-6' }

  return (
    <div data-testid="mini" className="flex flex-col gap-5">
      {list.example && (
        <div
          className="rounded-2xl px-5 py-4 flex flex-wrap items-center gap-x-3 gap-y-2"
          style={{ background: 'rgba(245,184,0,0.10)', border: '1px solid rgba(245,184,0,0.45)' }}
          data-testid="mini-example"
        >
          <span className="rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-black bg-gold">
            {labels.exampleBadge}
          </span>
          <span className="text-sm text-text/90">{labels.exampleNote}</span>
        </div>
      )}

      <div
        className={`flex flex-col gap-5 ${
          list.players.length > 0 ? 'lg:grid lg:grid-cols-2 lg:items-start' : 'w-full lg:max-w-xl lg:mx-auto'
        }`}
      >
        {/* Venstre kolonne på brede skjermer: kamp, spillere, innstillinger, flytt eller tøm */}
        <div className="contents lg:flex lg:flex-col lg:gap-5">
          {/* Registrer kamp. Vises når det er noen å velge mellom. */}
          {list.players.length > 0 && (
            <section className={`${CARD} ${order.match} lg:order-none`} style={CARD_STYLE} data-testid="mini-match">
              <h2 className={HEADING}>{labels.registerMatch}</h2>
              {!enoughPlayers ? (
                <p className="mt-3 text-sm text-muted leading-relaxed">{labels.needTwoPlayers}</p>
              ) : (
                <form onSubmit={submitMatch} className="mt-4">
                  <div className="grid grid-cols-2 gap-3">
                    <PlayerSelect
                      id="mini-a"
                      label={labels.playerA}
                      placeholder={labels.choosePlayer}
                      players={sortedPlayers.filter((p) => p.id !== b)}
                      value={a}
                      onChange={setPlayerA}
                    />
                    <PlayerSelect
                      id="mini-b"
                      label={labels.playerB}
                      placeholder={labels.choosePlayer}
                      players={sortedPlayers.filter((p) => p.id !== a)}
                      value={b}
                      onChange={setPlayerB}
                    />
                  </div>

                  {outcomes.length > 0 && (
                    <fieldset className="mt-4">
                      <legend className="text-sm font-semibold text-text/90 mb-2">{labels.result}</legend>
                      <div className="flex flex-col gap-1.5 rounded-xl p-1.5 bg-black/30">
                        {outcomes.map((option) => {
                          const active = option.value === result
                          return (
                            <button
                              key={option.value}
                              type="button"
                              aria-pressed={active}
                              data-outcome={option.value}
                              onClick={() => setOutcome(option.value)}
                              className={`rounded-lg px-3 py-2.5 text-sm font-semibold truncate transition-colors ${
                                active ? 'bg-primary text-white' : 'text-text/85 hover:bg-white/5'
                              }`}
                            >
                              {option.label}
                            </button>
                          )
                        })}
                      </div>
                    </fieldset>
                  )}

                  <div className="mt-4" aria-live="polite">
                    {preview && a !== null && b !== null ? (
                      <div className="grid gap-2" data-testid="mini-preview">
                        <PreviewRow name={nameOf(a)} before={ratings.get(a)!} after={preview.newA} change={preview.changeA} />
                        <PreviewRow name={nameOf(b)} before={ratings.get(b)!} after={preview.newB} change={preview.changeB} />
                      </div>
                    ) : (
                      <p className="text-sm text-muted leading-relaxed">{labels.pickTwo}</p>
                    )}
                  </div>

                  <button type="submit" disabled={!preview || matchesFull} className={`mt-4 w-full ${BUTTON_PRIMARY} py-3 text-base`}>
                    {labels.confirmMatch}
                  </button>
                  {matchesFull && <p className="mt-2 text-sm text-red">{labels.matchesFull}</p>}
                  <p className="mt-3 text-xs text-muted">{labels.doublesNote}</p>
                </form>
              )}
            </section>
          )}

          {/* Spillere */}
          <section className={`${CARD} ${order.players} lg:order-none`} style={CARD_STYLE} data-testid="mini-players">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className={HEADING}>{list.players.length === 0 ? labels.emptyTitle : labels.players}</h2>
              {list.players.length > 0 && (
                <span className="text-xs text-muted tabular-nums">
                  {fill(labels.playerCount, { count: list.players.length, max: MAX_PLAYERS })}
                </span>
              )}
            </div>
            {!enoughPlayers && <p className="mt-2 text-sm text-muted leading-relaxed">{labels.emptyBody}</p>}

            <form onSubmit={submitNewPlayer} className="mt-4 flex gap-2">
              <input
                id="mini-new-player"
                type="text"
                value={newName}
                maxLength={MAX_PLAYER_NAME}
                onChange={(e) => {
                  setNewName(e.target.value)
                  setAddError(null)
                }}
                placeholder={labels.addPlaceholder}
                aria-label={labels.addPlaceholder}
                aria-invalid={addError !== null}
                autoComplete="off"
                className={INPUT}
                style={INPUT_STYLE}
              />
              <button type="submit" className={`shrink-0 ${BUTTON_PRIMARY}`}>
                {labels.add}
              </button>
            </form>
            {addError && (
              <p className="mt-2 text-sm text-red" role="alert">
                {playerErrors[addError]}
              </p>
            )}

            {!hasContent && (
              <button
                type="button"
                className={`mt-4 w-full ${BUTTON_QUIET}`}
                data-testid="mini-try-example"
                onClick={() => save(exampleList(labels.exampleName, Date.now()))}
              >
                {labels.tryExample}
              </button>
            )}

            {list.players.length > 0 && (
              <ul className="mt-4 flex flex-col divide-y divide-white/5 max-h-80 overflow-y-auto" data-testid="mini-player-list">
                {list.players.map((p) => (
                  <li key={p.id} className="py-2">
                    {edit?.id === p.id ? (
                      <form onSubmit={submitRename} className="flex flex-col gap-2">
                        <input
                          type="text"
                          value={edit.name}
                          maxLength={MAX_PLAYER_NAME}
                          onChange={(e) => setEdit({ id: p.id, name: e.target.value, error: null })}
                          aria-label={labels.rename}
                          autoComplete="off"
                          autoFocus
                          className={INPUT}
                          style={INPUT_STYLE}
                        />
                        {edit.error && (
                          <p className="text-sm text-red" role="alert">
                            {playerErrors[edit.error]}
                          </p>
                        )}
                        <div className="flex gap-2">
                          <button type="submit" className={BUTTON_SMALL}>
                            {labels.save}
                          </button>
                          <button type="button" className={BUTTON_SMALL} onClick={() => setEdit(null)}>
                            {labels.cancel}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="flex items-center gap-2">
                          <span className="flex-1 min-w-0 truncate text-white">{p.name}</span>
                          <button
                            type="button"
                            className={BUTTON_SMALL}
                            onClick={() => {
                              setRemoveError(null)
                              setEdit({ id: p.id, name: p.name, error: null })
                            }}
                          >
                            {labels.rename}
                          </button>
                          <button type="button" className={BUTTON_SMALL} onClick={() => remove(p.id)}>
                            {labels.remove}
                          </button>
                        </div>
                        {removeError === p.id && (
                          <p className="mt-1 text-sm text-red" role="alert">
                            {labels.removeBlocked}
                          </p>
                        )}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Innstillinger */}
          <section className={`${CARD} ${order.settings} lg:order-none`} style={CARD_STYLE} data-testid="mini-settings">
            <h2 className={HEADING}>{labels.settings}</h2>
            <label htmlFor="mini-list-name" className="mt-4 block text-sm font-semibold text-text/90 mb-2">
              {labels.listName}
            </label>
            <input
              id="mini-list-name"
              type="text"
              value={list.name}
              maxLength={MAX_LIST_NAME}
              onChange={(e) => save(setListName(list, e.target.value))}
              placeholder={labels.listNamePlaceholder}
              autoComplete="off"
              className={INPUT}
              style={INPUT_STYLE}
            />

            <fieldset className="mt-5">
              <legend className="text-sm font-semibold text-text/90 mb-2">{labels.kFactor}</legend>
              <div className="flex gap-1.5 rounded-xl p-1.5 bg-black/30">
                {K_FACTORS.map((k: KFactor) => {
                  const active = list.k === k
                  return (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={active}
                      data-k={k}
                      onClick={() => save(setKFactor(list, k))}
                      className={`flex-1 rounded-lg px-2 py-2.5 text-[13px] sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                        active ? 'bg-primary text-white' : 'text-text/80 hover:bg-white/5'
                      }`}
                    >
                      {labels.kNames[k]} ({k})
                    </button>
                  )
                })}
              </div>
              <p className="mt-2 text-xs text-muted leading-relaxed">{labels.kHint}</p>
            </fieldset>

            <label className="mt-5 flex items-center gap-3 text-sm font-semibold text-text/90 cursor-pointer">
              <input
                id="mini-allow-draw"
                type="checkbox"
                checked={list.allowDraw}
                onChange={(e) => save(setAllowDraw(list, e.target.checked))}
                className="w-5 h-5 accent-[#B85AFF]"
              />
              {labels.allowDraw}
            </label>
          </section>

          {/* Flytt eller tøm */}
          <section className={`${CARD} ${order.data} lg:order-none`} style={CARD_STYLE} data-testid="mini-data">
            <h2 className={HEADING}>{labels.data}</h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">{labels.dataHint}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className={BUTTON_QUIET} onClick={exportList} disabled={!hasContent} data-testid="mini-export">
                {labels.exportFile}
              </button>
              <button type="button" className={BUTTON_QUIET} onClick={() => fileInput.current?.click()}>
                {labels.importFile}
              </button>
              <input
                ref={fileInput}
                type="file"
                accept="application/json,.json"
                onChange={chooseFile}
                className="hidden"
                data-testid="mini-file"
              />
              <button
                type="button"
                className={BUTTON_QUIET}
                disabled={!hasContent}
                data-testid="mini-clear"
                onClick={() => {
                  setImportError(null)
                  setConfirm({ kind: 'clear' })
                }}
              >
                {labels.clear}
              </button>
            </div>

            {importError && (
              <p className="mt-3 text-sm text-red" role="alert" data-testid="mini-import-error">
                {importMessage(importError)}
              </p>
            )}

            {confirm && (
              <div
                className="mt-4 rounded-xl p-4"
                style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.40)' }}
                role="alertdialog"
                aria-labelledby="mini-confirm-text"
                data-testid="mini-confirm"
              >
                <p id="mini-confirm-text" className="text-sm text-white leading-relaxed break-words">
                  {confirm.kind === 'clear'
                    ? labels.clearConfirm
                    : fill(labels.importConfirm, {
                        name: confirm.list.name.trim() || labels.unnamed,
                        players: confirm.list.players.length,
                        matches: confirm.list.matches.length,
                      })}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white bg-red/80 hover:bg-red transition-colors"
                    data-testid="mini-confirm-yes"
                    onClick={() => {
                      if (confirm.kind === 'clear') writeStored(null)
                      else save(confirm.list)
                      setConfirm(null)
                      setEdit(null)
                      setRemoveError(null)
                      setOutcome(null)
                      setPlayerA(null)
                      setPlayerB(null)
                    }}
                  >
                    {confirm.kind === 'clear' ? labels.yesClear : labels.yesReplace}
                  </button>
                  <button type="button" className={BUTTON_QUIET} onClick={() => setConfirm(null)}>
                    {labels.cancel}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Høyre kolonne på brede skjermer: tabell og historikk */}
        {list.players.length > 0 && (
          <div className="contents lg:flex lg:flex-col lg:gap-5">
            <section className={`${CARD} ${order.table} lg:order-none`} style={CARD_STYLE} data-testid="mini-table">
              <h2 className={`${HEADING} break-words`}>{list.name.trim() || labels.standings}</h2>
              <table className="mt-3 w-full text-sm sm:text-base">
                <thead>
                  <tr className="text-xs text-muted">
                    <th scope="col" className="py-2 pe-2 font-medium text-start w-8">
                      {labels.colRank}
                    </th>
                    <th scope="col" className="py-2 pe-2 font-medium text-start">
                      {labels.colPlayer}
                    </th>
                    <th scope="col" className="py-2 px-2 font-medium text-end">
                      {labels.colRating}
                    </th>
                    <th scope="col" className="py-2 px-2 font-medium text-end whitespace-nowrap">
                      {list.allowDraw ? labels.colRecordDraw : labels.colRecord}
                    </th>
                    <th scope="col" className="py-2 ps-2 font-medium text-end">
                      {labels.colLast}
                    </th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  {table.standings.map((s) => (
                    <tr key={s.id} className="border-t border-white/5" data-player={s.name}>
                      <td className="py-2.5 pe-2 text-muted">{s.rank}</td>
                      <th scope="row" className="py-2.5 pe-2 font-semibold text-white text-start max-w-0 w-full truncate">
                        {s.name}
                      </th>
                      <td className="py-2.5 px-2 text-end font-bold text-white" data-cell="rating">
                        {s.rating}
                      </td>
                      <td className="py-2.5 px-2 text-end text-text/85 whitespace-nowrap" data-cell="record">
                        {list.allowDraw ? `${s.wins}-${s.draws}-${s.losses}` : `${s.wins}-${s.losses}`}
                      </td>
                      <td className="py-2.5 ps-2 text-end font-semibold" style={{ color: changeColor(s.lastChange) }} data-cell="last">
                        {s.lastChange === null ? '' : formatChange(s.lastChange)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className={`${CARD} ${order.history} lg:order-none`} style={CARD_STYLE} data-testid="mini-history">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className={HEADING}>{labels.history}</h2>
                {list.matches.length > 0 && (
                  <button type="button" className={BUTTON_SMALL} onClick={() => save(undoLastMatch(list))} data-testid="mini-undo">
                    {labels.undo}
                  </button>
                )}
              </div>
              {history.length === 0 ? (
                <p className="mt-3 text-sm text-muted">{labels.noMatches}</p>
              ) : (
                <>
                  <ol className="mt-3 flex flex-col divide-y divide-white/5">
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
                        <li key={m.index} className="py-2.5 flex items-center justify-between gap-3">
                          <span className="min-w-0 break-words text-sm sm:text-base text-text">{sentence}</span>
                          <span className="shrink-0 text-sm font-semibold tabular-nums whitespace-nowrap">
                            <span style={{ color: changeColor(first) }}>{formatChange(first)}</span>
                            <span className="text-muted"> / </span>
                            <span style={{ color: changeColor(second) }}>{formatChange(second)}</span>
                          </span>
                        </li>
                      )
                    })}
                  </ol>
                  {list.matches.length > HISTORY_SHOWN && (
                    <p className="mt-3 text-xs text-muted">
                      {fill(labels.historyShowing, { shown: HISTORY_SHOWN, total: list.matches.length })}
                    </p>
                  )}
                </>
              )}
            </section>
          </div>
        )}
      </div>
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
      <label htmlFor={id} className="block text-sm font-semibold text-text/90 mb-2">
        {label}
      </label>
      <select
        id={id}
        value={value === null ? '' : String(value)}
        onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
        className={`${INPUT} appearance-none`}
        style={INPUT_STYLE}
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
    <div className="flex items-center justify-between gap-3 rounded-xl px-4 py-3 bg-black/25">
      <span className="min-w-0 truncate font-semibold text-white">{name}</span>
      <span className="shrink-0 tabular-nums whitespace-nowrap">
        <span className="text-muted">{before}</span>
        <span className="text-muted" aria-hidden="true">
          {' → '}
        </span>
        <span className="font-bold text-white" data-preview="after">
          {after}
        </span>
        <span className="ms-2 font-bold" style={{ color: changeColor(change) }} data-preview="change">
          {formatChange(change)}
        </span>
      </span>
    </div>
  )
}
