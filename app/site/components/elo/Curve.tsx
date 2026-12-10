'use client'

import { useRef, useState } from 'react'
import { percentFormat } from '@/app/site/config'
import { expectedScore, formatChange, singles } from '@/app/site/elo'
import { Figure, fill } from './parts'

// Kurven fra ratingforskjell til vinnersjanse: formelen for forventet resultat,
// tegnet. Leseren drar i glidebryteren (eller peker på kurven) og ser sjansen og
// poengene for seier og tap. Tallene kommer fra elo.ts.

const K = 32
const MAX = 400
const STEP = 10
/** Ratingen motstanderen har i utregningen. Bare forskjellen betyr noe. */
const BASE = 1500

const xOf = (diff: number) => ((diff + MAX) / (2 * MAX)) * 100
const yOf = (chance: number) => (1 - chance) * 100

const POINTS: string[] = []
for (let diff = -MAX; diff <= MAX; diff += STEP) {
  POINTS.push(`${xOf(diff).toFixed(2)},${yOf(expectedScore(BASE + diff, BASE)).toFixed(2)}`)
}
const LINE = `M${POINTS.join(' L')}`
const AREA = `${LINE} L100,100 L0,100 Z`

const sign = (change: number) => (change > 0 ? 'up' : change < 0 ? 'down' : 'none')

const Y_TICKS = [0, 0.25, 0.5, 0.75, 1]
const X_TICKS = [-400, -200, 0, 200, 400]

export type CurveLabels = {
  title: string
  caption: string
  slider: string
  above: string
  below: string
  equal: string
  chance: string
  win: string
  loss: string
}

export function Curve({ labels, numberLocale }: { labels: CurveLabels; numberLocale: string }) {
  const [diff, setDiff] = useState(100)
  const plot = useRef<HTMLDivElement>(null)
  const percent = percentFormat(numberLocale)

  const chance = expectedScore(BASE + diff, BASE)
  const win = singles(BASE + diff, BASE, K, 'a').changeA
  const loss = singles(BASE + diff, BASE, K, 'b').changeA
  const sentence = diff > 0 ? fill(labels.above, diff) : diff < 0 ? fill(labels.below, -diff) : labels.equal

  function follow(event: React.PointerEvent) {
    const box = plot.current?.getBoundingClientRect()
    if (!box || box.width === 0) return
    const share = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width))
    setDiff(Math.round((share * 2 * MAX - MAX) / STEP) * STEP)
  }

  return (
    <Figure title={labels.title} caption={labels.caption}>
      {/* Grafen går fra venstre mot høyre på alle språk, også arabisk, som tallinjen den er */}
      <div className="plot-wrap" dir="ltr">
        <div className="plot-yaxis" aria-hidden="true">
          {Y_TICKS.map((tick) => (
            <span key={tick} style={{ top: `${yOf(tick)}%` }}>
              {percent.format(tick)}
            </span>
          ))}
        </div>
        <div className="plot" ref={plot} onPointerDown={follow} onPointerMove={follow} data-testid="curve-plot">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {Y_TICKS.map((tick) => (
              <line key={tick} className={tick === 0 ? 'plot-base' : 'plot-grid'} x1="0" x2="100" y1={yOf(tick)} y2={yOf(tick)} />
            ))}
            <path d={AREA} fill="var(--series-a)" opacity="0.1" />
            <path d={LINE} className="plot-line" stroke="var(--series-a)" />
            <line className="plot-cross" x1={xOf(diff)} x2={xOf(diff)} y1="0" y2="100" />
          </svg>
          <span
            className="plot-dot"
            style={{ left: `${xOf(diff)}%`, top: `${yOf(chance)}%`, background: 'var(--series-a)' }}
          />
        </div>
        <div />
        <div className="plot-xaxis" aria-hidden="true">
          {X_TICKS.map((tick) => (
            <span key={tick} dir="ltr" style={{ left: `${xOf(tick)}%` }}>
              {formatChange(tick)}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="curve-diff" className="flex items-baseline justify-between gap-3 text-sm" style={{ color: 'var(--ink-2)' }}>
          <span>{labels.slider}</span>
          <b className="text-base font-bold text-white tabular-nums" dir="ltr">
            {formatChange(diff)}
          </b>
        </label>
        <input
          id="curve-diff"
          type="range"
          dir="ltr"
          className="fig-range mt-2"
          min={-MAX}
          max={MAX}
          step={STEP}
          value={diff}
          onChange={(event) => setDiff(Number(event.target.value))}
        />
      </div>

      <div className="mt-4" aria-live="polite">
        <p className="text-base font-semibold text-white">{sentence}</p>
        <dl className="fig-stats mt-3">
          <div className="fig-stat">
            <dt>{labels.chance}</dt>
            <dd data-testid="curve-chance">{percent.format(chance)}</dd>
          </div>
          <div className="fig-stat">
            <dt>{labels.win}</dt>
            <dd data-sign={sign(win)}>
              <bdi dir="ltr">{formatChange(win)}</bdi>
            </dd>
          </div>
          <div className="fig-stat">
            <dt>{labels.loss}</dt>
            <dd data-sign={sign(loss)}>
              <bdi dir="ltr">{formatChange(loss)}</bdi>
            </dd>
          </div>
        </dl>
      </div>
    </Figure>
  )
}
