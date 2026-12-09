'use client'

/* eslint-disable @next/next/no-img-element -- små, ferdig pakkede bilder og SVG */
import { useEffect, useReducer } from 'react'
import { RANK_COLORS } from '@/app/site/colors'
import { Counter } from '@/app/site/components/Counter'
import { useReducedMotion, useVisible } from '@/app/site/components/Reveal'
import { singles } from '@/app/site/elo'
import { ArrowDownIcon, ArrowUpIcon, BarsIcon, ChevronIcon, HistoryIcon, PeopleIcon, TrophyIcon, TuneIcon } from './icons'
import type { DemoPlayer } from './data'

// Rangeringsskjermen i appen, tegnet i HTML: banneret bak toppen, radene og menyen.
// De tre øverste radene stikker ut av telefonen, som i butikkbildene.
//
// Scoreboardet lever: med noen sekunders mellomrom registreres en kamp. Endringen
// regnes ut med singles() fra elo.ts, altså de samme tallene appen ville gitt, og
// spillerne bytter plass når den ene går forbi den andre.

const K = 32

// Hvem som slår hvem i hver kamp, som plass på lista når kampen spilles: [vinner, taper].
// Etter fire kamper står alle der de startet, så rekken kan gå i ring.
const MATCHES: [number, number][] = [
  [2, 1],
  [5, 4],
  [2, 1],
  [5, 4],
]

// Radene som stikker ut: plass og størrelse for 1., 2. og 3. plass (em på telefonen).
const POPPED = [
  { y: 11.9, scale: 1.385 },
  { y: 19.0, scale: 1.243 },
  { y: 25.4, scale: 1.11 },
]
const FIRST_ROW = 13.15
const ROW_PITCH = 7.0

type State = {
  /** Rating per spiller, i samme rekkefølge som players */
  elo: number[]
  /** Spillerne etter plass */
  order: number[]
  /** Endringen som vises ved raden etter en kamp */
  change: number[]
  showChange: boolean
  played: number
}

function ranked(elo: number[], previous: number[]): number[] {
  return [...previous].sort((a, b) => elo[b] - elo[a])
}

function reducer(state: State, action: 'play' | 'sort' | 'clear'): State {
  if (action === 'sort') return { ...state, order: ranked(state.elo, state.order) }
  if (action === 'clear') return { ...state, showChange: false }
  const order = ranked(state.elo, state.order)
  const [winnerRank, loserRank] = MATCHES[state.played % MATCHES.length]
  const winner = order[winnerRank - 1]
  const loser = order[loserRank - 1]
  if (winner === undefined || loser === undefined) return state
  const result = singles(state.elo[winner], state.elo[loser], K, 'a')
  const elo = [...state.elo]
  elo[winner] = result.newA
  elo[loser] = result.newB
  const change = state.elo.map(() => 0)
  change[winner] = result.changeA
  change[loser] = result.changeB
  return { elo, order, change, showChange: true, played: state.played + 1 }
}

export function SportBoard({
  title,
  banner,
  bannerFocus,
  bannerZoom,
  players,
  label,
}: {
  title: string
  /** Adressen til bannerbildet */
  banner: string
  bannerFocus: string
  /** Forstørring av banneret, når motivet ellers havner bak kamerahullet */
  bannerZoom?: { scale: number; origin: string }
  players: DemoPlayer[]
  /** Beskrivelsen skjermlesere får i stedet for den tegnede skjermen */
  label: string
}) {
  const [state, dispatch] = useReducer(reducer, players, (list): State => ({
    elo: list.map((p) => p.elo),
    order: list.map((_, i) => i),
    change: list.map(() => 0),
    showChange: false,
    played: 0,
  }))
  const [ref, visible] = useVisible<HTMLDivElement>()
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!visible || reduced) return
    // Kampen registreres, spillerne bytter plass, og merkene med endringen går bort.
    // Bare mens skjermen er synlig. 'play' rydder først, så det er trygt å starte midt i.
    const steps: ['play' | 'sort' | 'clear', number][] = [
      ['play', 1600],
      ['sort', 1000],
      ['clear', 2600],
    ]
    let step = 0
    let timer = 0
    const next = () => {
      const [action, wait] = steps[step % steps.length]
      timer = window.setTimeout(() => {
        dispatch(action)
        step++
        next()
      }, wait)
    }
    next()
    return () => window.clearTimeout(timer)
  }, [visible, reduced])

  const titleSize = title.length <= 12 ? 3.8 : title.length <= 16 ? 3.4 : 2.9

  return (
    <div ref={ref} className="mock-phone" role="img" aria-label={label}>
      <div className="mock-screen">
        <div className="app-header">
          <img
            className="app-banner"
            src={banner}
            alt=""
            style={{
              objectPosition: bannerFocus,
              transform: bannerZoom ? `scale(${bannerZoom.scale})` : undefined,
              transformOrigin: bannerZoom?.origin,
            }}
          />
          <span className="app-banner-tint" />
          <ChevronIcon className="app-header-icon" style={{ left: '1.2em' }} />
          <div className="app-title-box">
            <span className="app-title" style={{ fontSize: `${titleSize}em` }}>
              {title}
            </span>
          </div>
          <TuneIcon className="app-header-icon" style={{ right: '1.5em' }} />
        </div>

        {players.map((player, i) => {
          if (i < POPPED.length) return null
          const rank = state.order.indexOf(i) + 1
          return (
            <Row
              key={player.name}
              player={player}
              rank={rank}
              elo={state.elo[i]}
              change={state.change[i]}
              showChange={state.showChange && state.change[i] !== 0}
              className="app-row-in"
              style={{ transform: `translate3d(0, ${FIRST_ROW + (rank - 1) * ROW_PITCH}em, 0)` }}
            />
          )
        })}

        <div className="app-nav">
          <TrophyIcon className="app-nav-icon" style={{ left: '3.75em' }} />
          <PeopleIcon className="app-nav-icon" style={{ left: '11.3em' }} />
          <img className="app-vs" src="/demo/vs.webp" alt="" />
          <HistoryIcon className="app-nav-icon" style={{ left: '27.7em' }} />
          <BarsIcon className="app-nav-icon" style={{ left: '35.25em' }} />
        </div>
      </div>
      <span className="mock-island" />

      {/* De tre øverste, utenfor skjermen så de kan stikke ut av telefonen */}
      {players.slice(0, POPPED.length).map((player, i) => {
        const rank = state.order.indexOf(i) + 1
        const place = POPPED[rank - 1] ?? POPPED[POPPED.length - 1]
        return (
          <Row
            key={player.name}
            player={player}
            rank={rank}
            elo={state.elo[i]}
            change={state.change[i]}
            showChange={state.showChange && state.change[i] !== 0}
            className="app-row-pop"
            style={{
              transform: `translate3d(-50%, ${place.y + 0.936}em, 0) scale(${place.scale})`,
              zIndex: 20 - rank,
            }}
          />
        )
      })}
    </div>
  )
}

function Row({
  player,
  rank,
  elo,
  change,
  showChange,
  className,
  style,
}: {
  player: DemoPlayer
  rank: number
  elo: number
  change: number
  showChange: boolean
  className: string
  style: React.CSSProperties
}) {
  const colors = RANK_COLORS[Math.min(rank, RANK_COLORS.length) - 1]
  const Arrow = change < 0 ? ArrowDownIcon : ArrowUpIcon
  return (
    <div className={`app-row ${className}`} style={style}>
      <div className="app-rank-box">
        <span
          className="app-rank"
          style={{ '--r1': colors[0], '--r2': colors[1], '--r3': colors[2], '--r4': colors[3] } as React.CSSProperties}
        >
          {rank}
        </span>
      </div>
      <div className="app-name-box">
        <span className="app-name">{player.name}</span>
      </div>
      <div className="app-elo-box">
        <span className="app-change" data-on={showChange} data-up={change >= 0}>
          <Arrow style={{ width: '1.2em', height: '1.2em', fill: 'currentColor', marginInlineEnd: '0.2em' }} />
          <span>{Math.abs(change)}</span>
        </span>
        <span className="app-elo">
          <Counter value={elo} />
        </span>
      </div>
      <img className="app-photo" src={player.photo} alt="" loading="lazy" />
    </div>
  )
}
