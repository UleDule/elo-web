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
// Scoreboardet lever: med noen sekunders mellomrom spilles en kamp, og den vises i
// fire steg, så det går an å følge med på hva som skjer:
//   1. De to som møtes, merkes, med VS-merket mellom seg.
//   2. Resultatet: vinneren blir grønn og får poeng, taperen blir rød og mister dem.
//   3. Vinneren går forbi taperen.
//   4. Merkene går bort.
// Endringen regnes ut med singles() fra elo.ts, altså de samme tallene appen ville gitt.

const K = 32

// Kampene går i ring. Den som står på 4. plass, slår først nummer 3, så nummer 2 og
// til slutt nummer 1, og står da øverst. Så er det den nye fireren sin tur. Etter tolv
// kamper har alle fire klatret én gang, og alle står på plassen og ratingen de startet
// med (ratingene i data.ts er valgt slik), så rekken kan gå i ring uten å gli ut.
const CLIMB = [4, 3, 2] as const
/** Så mange av de øverste er med i kampene. De tegnes utenfor skjermen, så de kan stikke ut. */
const POOL = 4

// Plass og størrelse for de fire øverste plassene (em på telefonen, fra toppen av
// skjermen). De tre første stikker ut. Fireren ligger i skjermen som resten av lista,
// med samme avstand til raden over som radene under har seg imellom.
const ROW_HEIGHT = 6.35
const ROW_GAP = 0.65
const TOP = [
  { y: 11.9, scale: 1.385 },
  { y: 19.0, scale: 1.243 },
  { y: 25.4, scale: 1.11 },
  { y: 25.4 + ROW_HEIGHT * 1.11 + ROW_GAP, scale: 1 },
]
const ROW_PITCH = ROW_HEIGHT + ROW_GAP
/** Rammen rundt skjermen, som radene utenfor skjermen må flyttes med */
const FRAME = 0.936

/** Hvor raden på en plass står, og hvor stor den er */
function place(rank: number): { y: number; scale: number } {
  if (rank <= TOP.length) return TOP[rank - 1]
  return { y: TOP[TOP.length - 1].y + (rank - TOP.length) * ROW_PITCH, scale: 1 }
}

// Stegene i en kamp, og hvor lenge hvert av dem står (millisekunder)
type Phase = 'idle' | 'pair' | 'result' | 'moved'
const WAIT: Record<Phase, number> = { idle: 1200, pair: 1000, result: 1300, moved: 1700 }
/** Ekstra pause når en spiller nettopp har tatt førsteplassen */
const LEADER_HOLD = 900

type State = {
  /** Rating per spiller, i samme rekkefølge som players */
  elo: number[]
  /** Spillerne etter plass */
  order: number[]
  /** Endringen som vises ved raden etter en kamp */
  change: number[]
  phase: Phase
  /** De to som spiller, som plass i players. -1 når ingen spiller. */
  winner: number
  loser: number
  played: number
}

function ranked(elo: number[], previous: number[]): number[] {
  return [...previous].sort((a, b) => elo[b] - elo[a])
}

/** Ett steg videre i kampen */
function step(state: State): State {
  if (state.phase === 'idle') {
    const rank = CLIMB[state.played % CLIMB.length]
    const winner = state.order[rank - 1]
    const loser = state.order[rank - 2]
    if (winner === undefined || loser === undefined) return state
    return { ...state, phase: 'pair', winner, loser, change: state.elo.map(() => 0) }
  }
  if (state.phase === 'pair') {
    const result = singles(state.elo[state.winner], state.elo[state.loser], K, 'a')
    const elo = [...state.elo]
    elo[state.winner] = result.newA
    elo[state.loser] = result.newB
    const change = state.elo.map(() => 0)
    change[state.winner] = result.changeA
    change[state.loser] = result.changeB
    return { ...state, phase: 'result', elo, change }
  }
  if (state.phase === 'result') return { ...state, phase: 'moved', order: ranked(state.elo, state.order) }
  return { ...state, phase: 'idle', winner: -1, loser: -1, played: state.played + 1 }
}

/** Kampen som er i gang, gjort ferdig: plass og rating slik de står når alt er i ro */
function settled(state: State): State {
  let done = state
  while (done.phase !== 'idle') done = step(done)
  return done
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
  const [live, next] = useReducer(step, players, (list): State => ({
    elo: list.map((p) => p.elo),
    order: list.map((_, i) => i),
    change: list.map(() => 0),
    phase: 'idle',
    winner: -1,
    loser: -1,
    played: 0,
  }))
  const [ref, visible] = useVisible<HTMLDivElement>()
  const reduced = useReducedMotion()
  // Har brukeren bedt om mindre bevegelse, står scoreboardet stille, uten en halv kamp
  const state = reduced ? settled(live) : live

  // Den som nettopp vant, står øverst: da står resultatet litt lenger
  const newLeader = state.phase === 'moved' && state.order[0] === state.winner

  useEffect(() => {
    // Bare mens skjermen er synlig. Ventetiden følger steget kampen står i, så den
    // fortsetter der den slapp når skjermen kommer tilbake i vinduet.
    if (!visible || reduced) return
    const timer = window.setTimeout(next, WAIT[state.phase] + (newLeader ? LEADER_HOLD : 0))
    return () => window.clearTimeout(timer)
  }, [visible, reduced, state.phase, newLeader])

  const titleSize = title.length <= 12 ? 3.8 : title.length <= 16 ? 3.4 : 2.9
  const showResult = state.phase === 'result' || state.phase === 'moved'

  /** Merket på raden: de to som møtes, så vinner og taper */
  const markOf = (i: number): 'pair' | 'win' | 'loss' | undefined => {
    if (i !== state.winner && i !== state.loser) return undefined
    if (state.phase === 'pair') return 'pair'
    return i === state.winner ? 'win' : 'loss'
  }

  // VS-merket står på skjøten mellom de to som møtes. Plassen følger kampen som er i
  // gang eller kommer, så merket alt står riktig når det skal vises.
  const lower = CLIMB[state.played % CLIMB.length]
  const upper = place(lower - 1)
  const versusScale = (upper.scale + place(lower).scale) / 2
  const versusY = upper.y + ROW_HEIGHT * upper.scale + (lower === POOL ? ROW_GAP / 2 : 0) + FRAME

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
          if (i < POOL) return null
          const rank = state.order.indexOf(i) + 1
          return (
            <Row
              key={player.name}
              player={player}
              rank={rank}
              elo={state.elo[i]}
              change={0}
              showChange={false}
              className="app-row-in"
              style={{ transform: `translate3d(0, ${place(rank).y}em, 0)` }}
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

      {/* De fire øverste, utenfor skjermen: de tre første stikker ut av telefonen, og
          raden kan gli mellom fjerdeplassen i skjermen og plassene som stikker ut. */}
      {players.slice(0, POOL).map((player, i) => {
        const rank = state.order.indexOf(i) + 1
        const at = place(rank)
        return (
          <Row
            key={player.name}
            player={player}
            rank={rank}
            elo={state.elo[i]}
            change={state.change[i]}
            showChange={showResult && state.change[i] !== 0}
            mark={markOf(i)}
            pop={rank < POOL}
            className="app-row-top"
            style={{
              transform: `translate3d(-50%, ${at.y + FRAME}em, 0) scale(${at.scale})`,
              zIndex: 20 - rank,
            }}
          />
        )
      })}
      <img
        className="app-versus"
        src="/demo/vs.webp"
        alt=""
        data-on={state.phase === 'pair'}
        style={{ '--y': `${versusY}em`, '--s': versusScale } as React.CSSProperties}
      />
    </div>
  )
}

function Row({
  player,
  rank,
  elo,
  change,
  showChange,
  mark,
  pop,
  className,
  style,
}: {
  player: DemoPlayer
  rank: number
  elo: number
  change: number
  showChange: boolean
  mark?: 'pair' | 'win' | 'loss'
  /** Raden stikker ut av telefonen */
  pop?: boolean
  className: string
  style: React.CSSProperties
}) {
  const colors = RANK_COLORS[Math.min(rank, RANK_COLORS.length) - 1]
  const Arrow = change < 0 ? ArrowDownIcon : ArrowUpIcon
  return (
    <div className={`app-row ${className}`} data-mark={mark} data-pop={pop} style={style}>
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
