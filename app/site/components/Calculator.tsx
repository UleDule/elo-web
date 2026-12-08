'use client'

import { useState } from 'react'
import { colon } from '@/app/site/config'
import type { EloContent } from '@/app/site/content/types'
import {
  DEFAULT_K,
  K_FACTORS,
  formatChange,
  singles,
  type KFactor,
  type Outcome,
} from '@/app/site/elo'

type Labels = EloContent['calculator']

// Kalkulatoren godtar et videre område enn appens start-ELO (100 til 3000), siden
// en rating kan vokse utover det.
const MIN = 0
const MAX = 5000

function parse(value: string): number | null {
  if (!/^\d{1,4}$/.test(value.trim())) return null
  const n = Number(value)
  return n >= MIN && n <= MAX ? n : null
}

/**
 * ELO-kalkulatoren. Regner med app/site/elo.ts, som følger appens formel og avrunding.
 * numberLocale styrer hvordan prosent skrives (64% på engelsk, 64 % på norsk og tysk).
 */
export function Calculator({ labels, numberLocale }: { labels: Labels; numberLocale: string }) {
  const [a, setA] = useState('1100')
  const [b, setB] = useState('1000')
  const [k, setK] = useState<KFactor>(DEFAULT_K)
  const [outcome, setOutcome] = useState<Outcome>('a')

  const ratingA = parse(a)
  const ratingB = parse(b)
  const result = ratingA !== null && ratingB !== null ? singles(ratingA, ratingB, k, outcome) : null
  const percent = new Intl.NumberFormat(numberLocale, { style: 'percent', maximumFractionDigits: 0 })

  const outcomes: { value: Outcome; label: string }[] = [
    { value: 'a', label: labels.aWins },
    { value: 'draw', label: labels.draw },
    { value: 'b', label: labels.bWins },
  ]

  return (
    <div
      className="rounded-3xl p-5 sm:p-8"
      style={{
        background: 'linear-gradient(160deg, rgba(184,90,255,0.16) 0%, rgba(30,27,46,0.9) 55%)',
        border: '1px solid rgba(184,90,255,0.30)',
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <RatingField id="calc-a" label={`${labels.playerA}${colon(numberLocale)} ${labels.rating}`} value={a} onChange={setA} valid={ratingA !== null} />
        <RatingField id="calc-b" label={`${labels.playerB}${colon(numberLocale)} ${labels.rating}`} value={b} onChange={setB} valid={ratingB !== null} />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Choice
          legend={labels.result}
          options={outcomes}
          value={outcome}
          onChange={setOutcome}
        />
        <Choice
          legend={labels.kFactor}
          options={K_FACTORS.map((value) => ({ value, label: `${labels.kNames[value]} (${value})` }))}
          value={k}
          onChange={setK}
        />
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2" aria-live="polite">
        <ResultCard
          name={labels.playerA}
          labels={labels}
          colon={colon(numberLocale)}
          chance={result ? percent.format(result.expectedA) : null}
          change={result ? result.changeA : null}
          newRating={result ? result.newA : null}
        />
        <ResultCard
          name={labels.playerB}
          labels={labels}
          colon={colon(numberLocale)}
          chance={result ? percent.format(result.expectedB) : null}
          change={result ? result.changeB : null}
          newRating={result ? result.newB : null}
        />
      </div>

      <p className="mt-5 text-sm text-muted leading-relaxed">{labels.note}</p>
    </div>
  )
}

function RatingField({
  id,
  label,
  value,
  onChange,
  valid,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  valid: boolean
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-text/90 mb-2">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={MIN}
        max={MAX}
        step={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!valid}
        className="calc-input w-full rounded-xl px-4 py-3 text-2xl font-bold text-white bg-black/30 outline-none transition-shadow focus:ring-2 focus:ring-primary"
        style={{ border: `1px solid ${valid ? 'rgba(184,90,255,0.30)' : 'rgba(248,113,113,0.8)'}` }}
      />
    </div>
  )
}

function Choice<T extends string | number>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-text/90 mb-2">{legend}</legend>
      <div className="flex gap-1.5 rounded-xl p-1.5 bg-black/30">
        {options.map((option) => {
          const active = option.value === value
          return (
            <button
              key={String(option.value)}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={`flex-1 rounded-lg px-2 py-2.5 text-[13px] sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                active ? 'bg-primary text-white' : 'text-text/80 hover:bg-white/5'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

function ResultCard({
  name,
  labels,
  colon: colonSign,
  chance,
  change,
  newRating,
}: {
  name: string
  labels: Labels
  colon: string
  chance: string | null
  change: number | null
  newRating: number | null
}) {
  const tone = change === null || change === 0 ? '#E8E4F0' : change > 0 ? '#4ADE80' : '#F87171'
  return (
    <div className="rounded-2xl p-5 bg-black/25" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
      <p className="text-sm font-semibold text-white">{name}</p>
      <dl className="mt-3 grid grid-cols-[1fr_auto] items-end gap-x-4 gap-y-3">
        <div>
          <dt className="text-xs uppercase tracking-wide text-muted">{labels.newRating}</dt>
          <dd className="text-4xl font-extrabold text-white tabular-nums leading-tight" data-testid="calc-new">
            {newRating ?? '?'}
          </dd>
        </div>
        <div className="text-end">
          <dt className="text-xs uppercase tracking-wide text-muted">{labels.change}</dt>
          <dd className="text-2xl font-bold tabular-nums leading-tight" style={{ color: tone }} data-testid="calc-change">
            {change === null ? '?' : formatChange(change)}
          </dd>
        </div>
        <div className="col-span-2 flex gap-1.5 text-sm text-muted">
          <dt>
            {labels.winChance}
            {colonSign}
          </dt>
          <dd className="text-text font-semibold tabular-nums" data-testid="calc-chance">
            {chance ?? '?'}
          </dd>
        </div>
      </dl>
    </div>
  )
}
