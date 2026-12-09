import { FLOW, FLOW_TEXT } from '@/app/site/colors'
import type { EloContent } from '@/app/site/content/types'
import { K_FACTORS, expectedScore, formatChange, singles, type Outcome } from '@/app/site/elo'
import { TrophyIcon } from '@/app/site/mock/icons'
import { Delta, Figure } from './parts'

// Figurene på ELO-siden som ikke trenger JavaScript. Alle tall regnes ut her med
// elo.ts, så figurene, tabellene og kalkulatoren aldri kan vise ulike tall.

type Figures = EloContent['figures']

const K = 32
const OWN = 1000

// ---------------------------------------------------------------------------
// Det teller hvem du slår: seier oppover og tap nedover, mot fem motstandere
// ---------------------------------------------------------------------------

const OPPONENTS = [800, 900, 1000, 1100, 1200]
/** Høyden på den høyeste søylen */
const BAR_REM = 4.3

export function BeatsChart({ t }: { t: Figures }) {
  const rows = OPPONENTS.map((opponent) => ({
    opponent,
    win: singles(OWN, opponent, K, 'a').changeA,
    loss: singles(OWN, opponent, K, 'b').changeA,
  }))
  const top = Math.max(...rows.map((r) => Math.max(r.win, -r.loss)))
  const height = (value: number) => `${((Math.abs(value) / top) * BAR_REM).toFixed(2)}rem`

  return (
    <Figure title={t.beats.title} caption={t.beats.caption}>
      <div className="fig-legend mb-3" aria-hidden="true">
        <span className="fig-key">
          <i style={{ background: 'var(--ok)' }} />
          {t.win}
        </span>
        <span className="fig-key">
          <i style={{ background: 'var(--bad)' }} />
          {t.loss}
        </span>
      </div>
      <div className="beats" aria-hidden="true">
        {rows.map((r) => (
          <div key={r.opponent} className="beats-col" tabIndex={0} data-own={r.opponent === OWN}>
            <div className="beats-up">
              <span className="beats-val">{formatChange(r.win)}</span>
              <i style={{ height: height(r.win) }} />
            </div>
            <div className="beats-down">
              <i style={{ height: height(r.loss) }} />
              <span className="beats-val">{formatChange(r.loss)}</span>
            </div>
            <span className="beats-x">{r.opponent}</span>
            <span className="tip">
              <b>{r.opponent}</b>
              <span className="block">
                {t.win} <b>{formatChange(r.win)}</b>
              </span>
              <span className="block">
                {t.loss} <b>{formatChange(r.loss)}</b>
              </span>
            </span>
          </div>
        ))}
      </div>
      <p className="beats-axis" aria-hidden="true">
        {t.beats.axis}
      </p>
      {/* De samme tallene som tabell, for skjermlesere */}
      <table className="sr-only">
        <caption>{t.beats.title}</caption>
        <thead>
          <tr>
            <th scope="col">{t.beats.axis}</th>
            <th scope="col">{t.win}</th>
            <th scope="col">{t.loss}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.opponent}>
              <th scope="row">{r.opponent}</th>
              <td>{formatChange(r.win)}</td>
              <td>{formatChange(r.loss)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  )
}

// ---------------------------------------------------------------------------
// Tommelfingerregler: forskjell i rating, vinnersjanse og poeng
// ---------------------------------------------------------------------------

const DIFFERENCES = [0, 50, 100, 200, 300, 400]

export function RuleTable({ t, numberLocale }: { t: Figures; numberLocale: string }) {
  const percent = new Intl.NumberFormat(numberLocale, { style: 'percent', maximumFractionDigits: 0 })
  return (
    <div className="site-card overflow-x-auto">
      <table className="w-full text-base">
        <caption className="px-2.5 sm:px-5 pt-4 pb-1 text-start text-sm font-semibold text-white">{t.curve.tableCaption}</caption>
        <thead>
          <tr className="text-xs sm:text-sm leading-tight text-muted">
            <th scope="col" className="px-2.5 sm:px-5 py-3 font-medium text-start">
              {t.curve.colDiff}
            </th>
            <th scope="col" className="px-2.5 sm:px-5 py-3 font-medium text-end">
              {t.curve.colChance}
            </th>
            <th scope="col" className="px-2.5 sm:px-5 py-3 font-medium text-end">
              {t.curve.colFavorite}
            </th>
            <th scope="col" className="px-2.5 sm:px-5 py-3 font-medium text-end">
              {t.curve.colUnderdog}
            </th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {DIFFERENCES.map((diff) => (
            <tr key={diff} className="border-t border-white/5">
              <th scope="row" className="px-2.5 sm:px-5 py-3 font-semibold text-white text-start">
                {diff}
              </th>
              <td className="px-2.5 sm:px-5 py-3 text-end text-text">{percent.format(expectedScore(OWN + diff, OWN))}</td>
              <td className="px-2.5 sm:px-5 py-3 text-end">
                <Delta change={singles(OWN + diff, OWN, K, 'a').changeA} />
              </td>
              <td className="px-2.5 sm:px-5 py-3 text-end">
                <Delta change={singles(OWN, OWN + diff, K, 'a').changeA} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---------------------------------------------------------------------------
// K-faktoren: de samme ti kampene med Treg, Normal og Rask
// ---------------------------------------------------------------------------

/** Sju seire og tre tap, mot motstandere som alltid har 1000 */
const RESULTS: Outcome[] = ['a', 'a', 'b', 'a', 'a', 'a', 'b', 'a', 'b', 'a']
const K_COLORS: Record<(typeof K_FACTORS)[number], string> = { 16: 'var(--k-16)', 32: 'var(--k-32)', 64: 'var(--k-64)' }
const Y_TICKS = [1000, 1050, 1100]
const Y_MIN = 990
const Y_MAX = 1118

export function KChart({ t, names }: { t: Figures; names: Record<16 | 32 | 64, string> }) {
  const series = K_FACTORS.map((k) => {
    const ratings = [OWN]
    for (const result of RESULTS) ratings.push(singles(ratings[ratings.length - 1], OWN, k, result).newA)
    return { k, name: `${names[k]} (${k})`, color: K_COLORS[k], ratings }
  })
  const xOf = (match: number) => (match / RESULTS.length) * 100
  const yOf = (rating: number) => (1 - (rating - Y_MIN) / (Y_MAX - Y_MIN)) * 100
  const matches = RESULTS.map((_, i) => i + 1)
  const matchLabel = (match: number) => (match === 0 ? t.kChart.start : `${t.kChart.axis} ${match}`)

  return (
    <Figure title={t.kChart.title} caption={t.kChart.caption}>
      <div className="fig-legend mb-4">
        {series.map((s) => (
          <span key={s.k} className="fig-key">
            <i data-line="true" style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
      </div>
      <div className="plot-wrap">
        <div className="plot-yaxis" aria-hidden="true">
          {Y_TICKS.map((tick) => (
            <span key={tick} style={{ top: `${yOf(tick)}%` }}>
              {tick}
            </span>
          ))}
        </div>
        <div className="plot">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {Y_TICKS.map((tick) => (
              <line key={tick} className={tick === OWN ? 'plot-base' : 'plot-grid'} x1="0" x2="100" y1={yOf(tick)} y2={yOf(tick)} />
            ))}
            {series.map((s) => (
              <path
                key={s.k}
                className="plot-line"
                stroke={s.color}
                d={`M${s.ratings.map((rating, i) => `${xOf(i).toFixed(2)},${yOf(rating).toFixed(2)}`).join(' L')}`}
              />
            ))}
          </svg>
          {series.map((s) => (
            <span
              key={s.k}
              className="plot-dot"
              style={{ left: '100%', top: `${yOf(s.ratings[s.ratings.length - 1])}%`, background: s.color }}
            />
          ))}
          {/* Én stripe per kamp med tallene for alle tre */}
          {[0, ...matches].map((match) => (
            <div key={match} className="plot-hit" tabIndex={0} style={{ insetInlineStart: `${xOf(match)}%` }} aria-hidden="true">
              <span className="tip" data-side={match <= RESULTS.length / 2 ? 'right' : 'left'}>
                <span className="block mb-0.5">{matchLabel(match)}</span>
                {[...series].reverse().map((s) => (
                  <span key={s.k} className="tip-row">
                    <i style={{ background: s.color }} />
                    <b>{s.ratings[match]}</b>
                    {s.name}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
        <div className="plot-ends" aria-hidden="true">
          {series.map((s) => (
            <span key={s.k} style={{ top: `${yOf(s.ratings[s.ratings.length - 1])}%` }}>
              {s.name}
            </span>
          ))}
        </div>

        {/* Seier (opp) og tap (ned) i hver kamp */}
        <div className="plot-results" aria-hidden="true">
          {RESULTS.map((result, i) => (
            <svg key={i} viewBox="0 0 10 10" style={{ insetInlineStart: `${xOf(i + 1)}%` }}>
              {result === 'a' ? <path d="M5 1.5 9 8.5H1z" fill="var(--ok)" /> : <path d="M5 8.5 9 1.5H1z" fill="var(--bad)" />}
            </svg>
          ))}
        </div>
        <div className="plot-xaxis" aria-hidden="true">
          {[0, ...matches].map((match) => (
            <span key={match} data-start={match === 0 || undefined} style={{ left: `${xOf(match)}%` }}>
              {match === 0 ? t.kChart.start : match}
            </span>
          ))}
        </div>
        <p className="plot-xtitle" aria-hidden="true">
          {t.kChart.axis}
        </p>
      </div>

      {/* De samme tallene som tabell, for skjermlesere */}
      <table className="sr-only">
        <caption>{t.kChart.title}</caption>
        <thead>
          <tr>
            <th scope="col">{t.kChart.axis}</th>
            {series.map((s) => (
              <th key={s.k} scope="col">
                {s.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[0, ...matches].map((match) => (
            <tr key={match}>
              <th scope="row">{match === 0 ? t.kChart.start : match}</th>
              {series.map((s) => (
                <td key={s.k}>{s.ratings[match]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  )
}

// ---------------------------------------------------------------------------
// Hvor ELO kommer fra: tre punkter på en tidslinje, i fargeflytens farger
// ---------------------------------------------------------------------------

function OriginIcon({ index }: { index: number }) {
  if (index === 0) {
    // Sjakkbonde
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="6.3" r="3.3" />
        <path d="M8.6 10.4h6.8v1.7h-1.3c.1 2.6 1 4.2 2.6 6H7.3c1.600-1.800 2.500-3.400 2.600-6H8.600z" />
        <rect x="5.7" y="19" width="12.6" height="2.7" rx="1" />
      </svg>
    )
  }
  if (index === 1) {
    // Jordklode
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
      </svg>
    )
  }
  return <TrophyIcon />
}

export function Timeline({ items }: { items: Figures['origin'] }) {
  return (
    <ol className="origin">
      {items.map((item, i) => {
        // To og to farger fra fargeflyten: lilla, rosa, oransje
        const at = Math.min(i * 2, FLOW.length - 1)
        return (
          <li key={item.year}>
            <span
              className="origin-icon"
              style={{ '--from': FLOW_TEXT[at], '--to': FLOW_TEXT[Math.min(at + 1, FLOW_TEXT.length - 1)] } as React.CSSProperties}
            >
              <OriginIcon index={i} />
            </span>
            <span className="headline origin-year">{item.year}</span>
            <p>{item.text}</p>
          </li>
        )
      })}
    </ol>
  )
}
