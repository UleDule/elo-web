'use client'

/* eslint-disable @next/next/no-img-element -- små, ferdig pakkede bilder */
import { useState } from 'react'
import { Counter } from '@/app/site/components/Counter'
import { expectedScore, singles } from '@/app/site/elo'
import { CheckIcon } from '@/app/site/mock/icons'
import { ChanceBar, Delta } from './parts'

// Duellen øverst på ELO-siden: to spillere, og leseren bestemmer hvem som vinner.
// Poengene flyttes med singles() fra elo.ts, altså akkurat som i appen. Ratingene
// blir stående etter hver kamp, så den som trykker flere ganger ser at favoritten
// får mindre og mindre for å vinne, og at et tap koster mer og mer.

const K = 32

export type DuelPlayer = {
  name: string
  photo: string
  rating: number
  /** Teksten skjermlesere får på knappen: "Emma vinner" */
  wins: string
}

export type DuelLabels = {
  eyebrow: string
  prompt: string
  again: string
  kLabel: string
  asExpected: string
  upset: string
  even: string
  reset: string
  chance: string
}

type Side = 'a' | 'b'
type Last = { winner: Side; changeA: number; changeB: number; kind: 'asExpected' | 'upset' | 'even' }
type State = { a: number; b: number; last: Last | null; round: number }

export function Duel({
  a,
  b,
  labels,
  numberLocale,
  className = '',
}: {
  a: DuelPlayer
  b: DuelPlayer
  labels: DuelLabels
  numberLocale: string
  className?: string
}) {
  const start: State = { a: a.rating, b: b.rating, last: null, round: 0 }
  const [state, setState] = useState<State>(start)
  const percent = new Intl.NumberFormat(numberLocale, { style: 'percent', maximumFractionDigits: 0 })
  const chanceA = expectedScore(state.a, state.b)

  function play(winner: Side) {
    setState((now) => {
      const r = singles(now.a, now.b, K, winner)
      const expected = winner === 'a' ? r.expectedA : r.expectedB
      const kind = expected >= 0.55 ? 'asExpected' : expected <= 0.45 ? 'upset' : 'even'
      return {
        a: r.newA,
        b: r.newB,
        last: { winner, changeA: r.changeA, changeB: r.changeB, kind },
        round: now.round + 1,
      }
    })
  }

  const { last, round } = state
  const sides: { side: Side; player: DuelPlayer; rating: number; change: number | null; color: string }[] = [
    { side: 'a', player: a, rating: state.a, change: last ? last.changeA : null, color: 'var(--series-a)' },
    { side: 'b', player: b, rating: state.b, change: last ? last.changeB : null, color: 'var(--series-b)' },
  ]

  return (
    <div className={`fig duel site-card ${className}`}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="eyebrow">{labels.eyebrow}</p>
        <p className="text-xs" style={{ color: 'var(--ink-2)' }}>
          {labels.kLabel}
        </p>
      </div>

      <div className="duel-sides mt-4">
        {sides.map(({ side, player, rating, change, color }, i) => (
          <div key={side} className="contents">
            {i === 1 && <img className="duel-vs" src="/demo/vs.webp" alt="" />}
            <button
              type="button"
              className="duel-side"
              data-won={last?.winner === side}
              onClick={() => play(side)}
              data-testid={`duel-${side}`}
            >
              <span className="sr-only">{player.wins}. </span>
              {last?.winner === side && (
                <span key={round} className="duel-check pop-in" aria-hidden="true">
                  <CheckIcon />
                </span>
              )}
              <img className="duel-face" src={player.photo} alt="" style={{ '--c': color } as React.CSSProperties} />
              <span className="duel-name">{player.name}</span>
              <span className="duel-elo" data-testid={`duel-rating-${side}`}>
                <Counter value={rating} />
              </span>
              <span className="duel-delta">
                {change !== null && (
                  <span key={round} className="pop-in">
                    <Delta change={change} />
                  </span>
                )}
              </span>
            </button>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <ChanceBar
          label={labels.chance}
          a={chanceA}
          b={1 - chanceA}
          aText={percent.format(chanceA)}
          bText={percent.format(1 - chanceA)}
        />
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 min-h-[3.25rem]">
        <p className="text-[0.9375rem] leading-snug text-white font-sans" aria-live="polite">
          {last ? labels[last.kind] : labels.prompt}
          {last && round < 4 && (
            <span className="block text-[0.8125rem]" style={{ color: 'var(--ink-2)' }}>
              {labels.again}
            </span>
          )}
        </p>
        {round > 0 && (
          <button
            type="button"
            onClick={() => setState(start)}
            className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold font-sans text-white bg-white/[0.08] hover:bg-white/[0.14] transition-colors"
          >
            {labels.reset}
          </button>
        )}
      </div>
    </div>
  )
}
