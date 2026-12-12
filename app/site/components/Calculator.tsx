'use client'

import { useState, type ReactNode } from 'react'
import { colon, percentFormat } from '@/app/site/config'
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

// Egen K-faktor: et heltall fra 1 til 100. Sjakk bruker for eksempel 10, 20 og 40,
// og 20 er det vanligste der, så det står ferdig utfylt.
const K_MIN = 1
const K_MAX = 100
const DEFAULT_CUSTOM_K = '20'

function parse(value: string, min = MIN, max = MAX): number | null {
  if (!/^\d{1,4}$/.test(value.trim())) return null
  const n = Number(value)
  return n >= min && n <= max ? n : null
}

/**
 * ELO-kalkulatoren. Regner med app/site/elo.ts, som følger appens formel og avrunding.
 * numberLocale styrer hvordan prosent skrives (64% på engelsk, 64 % på norsk og tysk).
 */
export function Calculator({ labels, numberLocale }: { labels: Labels; numberLocale: string }) {
  const [a, setA] = useState('1100')
  const [b, setB] = useState('1000')
  const [k, setK] = useState<KFactor | 'custom'>(DEFAULT_K)
  const [customK, setCustomK] = useState(DEFAULT_CUSTOM_K)
  const [outcome, setOutcome] = useState<Outcome>('a')

  const ratingA = parse(a)
  const ratingB = parse(b)
  const kValue = k === 'custom' ? parse(customK, K_MIN, K_MAX) : k
  const result =
    ratingA !== null && ratingB !== null && kValue !== null ? singles(ratingA, ratingB, kValue, outcome) : null
  const percent = percentFormat(numberLocale)

  const outcomes: { value: Outcome; label: string }[] = [
    { value: 'a', label: labels.aWins },
    { value: 'draw', label: labels.draw },
    { value: 'b', label: labels.bWins },
  ]

  return (
    <div className="fig site-card">
      <div className="grid gap-4 sm:grid-cols-2">
        <RatingField id="calc-a" label={`${labels.playerA}${colon(numberLocale)} ${labels.rating}`} value={a} onChange={setA} valid={ratingA !== null} />
        <RatingField id="calc-b" label={`${labels.playerB}${colon(numberLocale)} ${labels.rating}`} value={b} onChange={setB} valid={ratingB !== null} />
      </div>

      {/* Resultat og K-faktor under hverandre: K-raden har fire valg og trenger hele bredden */}
      <div className="mt-6 flex flex-col gap-6">
        <Choice
          legend={labels.result}
          options={outcomes}
          value={outcome}
          onChange={setOutcome}
        />
        <Choice<KFactor | 'custom'>
          legend={labels.kFactor}
          options={[
            ...K_FACTORS.map((value) => ({ value, label: `${labels.kNames[value]} (${value})` })),
            { value: 'custom', label: labels.customK },
          ]}
          value={k}
          onChange={setK}
          segClassName="seg seg-grid4"
        >
          {k === 'custom' && (
            <div className="mt-3 flex items-center gap-3">
              <label htmlFor="calc-k" className="text-base font-semibold text-white" dir="ltr">
                K =
              </label>
              <input
                id="calc-k"
                type="number"
                inputMode="numeric"
                min={K_MIN}
                max={K_MAX}
                step={1}
                value={customK}
                onChange={(e) => setCustomK(e.target.value)}
                aria-invalid={kValue === null}
                aria-label={labels.kFactor}
                className="calc-input site-input tabular-nums"
                style={{ width: '6.5rem', fontSize: '1.125rem', fontWeight: 700 }}
              />
            </div>
          )}
        </Choice>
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
      <label htmlFor={id} className="site-label">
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
        className="calc-input site-input tabular-nums"
        style={{ fontSize: '1.5rem', fontWeight: 700 }}
      />
    </div>
  )
}

function Choice<T extends string | number>({
  legend,
  options,
  value,
  onChange,
  children,
  segClassName = 'seg seg-fit',
}: {
  legend: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  children?: ReactNode
  segClassName?: string
}) {
  return (
    <fieldset>
      <legend className="site-label">{legend}</legend>
      <div className={segClassName}>
        {options.map((option) => (
          <button
            key={String(option.value)}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {children}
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
    <div className="rounded-2xl p-5" style={{ background: 'rgba(0,0,0,0.22)', border: '1px solid rgba(255,255,255,0.06)' }}>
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
            <bdi dir="ltr">{change === null ? '?' : formatChange(change)}</bdi>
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
