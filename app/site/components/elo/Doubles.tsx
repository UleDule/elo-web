'use client'

/* eslint-disable @next/next/no-img-element -- små, ferdig pakkede bilder */
import { useState } from 'react'
import { percentFormat } from '@/app/site/config'
import { doubles } from '@/app/site/elo'
import { ChanceBar, Delta, Figure } from './parts'

// En doubleskamp, regnet ut med doubles() fra elo.ts: snittet av hvert lag møtes,
// og begge på laget får samme endring på sin egen rating. Leseren velger hvem som vinner.

const K = 32

export type DoublesPlayer = { name: string; photo: string; rating: number }

export type DoublesLabels = {
  title: string
  caption: string
  teamA: string
  teamB: string
  average: string
  aWins: string
  bWins: string
  chance: string
}

export function Doubles({
  teamA,
  teamB,
  labels,
  numberLocale,
  className = '',
}: {
  teamA: [DoublesPlayer, DoublesPlayer]
  teamB: [DoublesPlayer, DoublesPlayer]
  labels: DoublesLabels
  numberLocale: string
  className?: string
}) {
  const [winner, setWinner] = useState<'a' | 'b'>('a')
  const percent = percentFormat(numberLocale)
  const r = doubles(teamA[0].rating, teamA[1].rating, teamB[0].rating, teamB[1].rating, K, winner)

  const teams = [
    { key: 'a' as const, name: labels.teamA, players: teamA, average: r.averageA, change: r.changeA, color: 'var(--series-a)' },
    { key: 'b' as const, name: labels.teamB, players: teamB, average: r.averageB, change: r.changeB, color: 'var(--series-b)' },
  ]

  return (
    <Figure title={labels.title} caption={labels.caption} className={`dbl ${className}`}>
      <div className="dbl-teams" aria-live="polite">
        {teams.map((team, i) => (
          <div key={team.key} className="contents">
            {i === 1 && <img className="dbl-vs" src="/demo/vs.webp" alt="" />}
            <div className="dbl-team" data-won={winner === team.key}>
              <p className="dbl-team-name">
                <i style={{ background: team.color }} />
                {team.name}
              </p>
              {team.players.map((p) => (
                <div key={p.name} className="dbl-player">
                  <img src={p.photo} alt="" loading="lazy" />
                  <span className="dbl-player-name">{p.name}</span>
                  <span className="dbl-player-elo" dir="ltr">
                    {p.rating}
                    <span aria-hidden="true"> → </span>
                    <b>{p.rating + team.change}</b>
                  </span>
                  <Delta change={team.change} />
                </div>
              ))}
              <p className="dbl-avg">
                <span>{labels.average}</span>
                <b>{team.average}</b>
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 font-sans">
        <ChanceBar
          label={labels.chance}
          a={r.expectedA}
          b={r.expectedB}
          aText={percent.format(r.expectedA)}
          bText={percent.format(r.expectedB)}
        />
      </div>

      <div className="seg mt-5 font-sans">
        <button type="button" aria-pressed={winner === 'a'} onClick={() => setWinner('a')}>
          {labels.aWins}
        </button>
        <button type="button" aria-pressed={winner === 'b'} onClick={() => setWinner('b')}>
          {labels.bWins}
        </button>
      </div>
    </Figure>
  )
}
