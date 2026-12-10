/* eslint-disable @next/next/no-img-element -- små, ferdig pakkede bilder */
import { FLOW, FLOW_TEXT } from '@/app/site/colors'
import { percentFormat, type PercentFormat } from '@/app/site/config'
import type { EloContent } from '@/app/site/content/types'
import { K_FACTORS, expectedScore, formatChange, singles, type Outcome } from '@/app/site/elo'
import { TrophyIcon } from '@/app/site/mock/icons'
import { ChanceBar, Figure } from './parts'

// Figurene på ELO-siden som ikke trenger JavaScript. Alle tall regnes ut her med
// elo.ts, så figurene og kalkulatoren aldri kan vise ulike tall.

type Figures = EloContent['figures']

const OWN = 1000

// ---------------------------------------------------------------------------
// Hva tallet forteller: tre kort med hver sin lille figur
// ---------------------------------------------------------------------------

export type Face = { name: string; photo: string; rating: number }

function Pair({ a, b, label, percent }: { a: Face; b: Face; label: string; percent: PercentFormat }) {
  const chance = expectedScore(a.rating, b.rating)
  const sides = [
    { face: a, color: 'var(--series-a)' },
    { face: b, color: 'var(--series-b)' },
  ]
  return (
    <>
      <div className="tell-pair">
        {sides.map(({ face, color }, i) => (
          <div key={face.name} className="contents">
            {i === 1 && <img className="tell-vs" src="/demo/vs.webp" alt="" />}
            <div className="tell-face" data-side={i === 0 ? 'a' : 'b'}>
              <img src={face.photo} alt="" style={{ '--c': color } as React.CSSProperties} />
              <span>
                {face.name}
                <b>{face.rating}</b>
              </span>
            </div>
          </div>
        ))}
      </div>
      <ChanceBar label={label} a={chance} b={1 - chance} aText={percent.format(chance)} bText={percent.format(1 - chance)} />
    </>
  )
}

export function TellCards({
  t,
  chanceLabel,
  ranking,
  favorite,
  even,
  numberLocale,
  className = '',
}: {
  t: EloContent['tells']
  chanceLabel: string
  /** Kort 1: en liten rangering, best først */
  ranking: Face[]
  /** Kort 2: to spillere med tydelig forskjell */
  favorite: [Face, Face]
  /** Kort 3: to spillere som er omtrent like gode */
  even: [Face, Face]
  numberLocale: string
  className?: string
}) {
  const percent = percentFormat(numberLocale)
  const art = [
    <div key="rank" className="tell-rank">
      {ranking.map((face, i) => (
        <div key={face.name} className="tell-row" data-rank={i + 1}>
          <b>{i + 1}</b>
          <img src={face.photo} alt="" />
          <span>{face.name}</span>
          <em>{face.rating}</em>
        </div>
      ))}
    </div>,
    <Pair key="favorite" a={favorite[0]} b={favorite[1]} label={chanceLabel} percent={percent} />,
    <Pair key="even" a={even[0]} b={even[1]} label={chanceLabel} percent={percent} />,
  ]
  return (
    <ul className={`tells ${className}`}>
      {t.items.map((item, i) => (
        <li key={item.title} className="fig tell site-card">
          {/* Figuren viser det teksten sier, så skjermlesere får bare teksten */}
          <div className="tell-art" aria-hidden="true">
            {art[i]}
          </div>
          <h3 className="tell-title">{item.title}</h3>
          <p className="tell-body">{item.body}</p>
        </li>
      ))}
    </ul>
  )
}

// ---------------------------------------------------------------------------
// K-faktoren: de tre vanlige valgene, og hva en seier mot en like god spiller gir
// ---------------------------------------------------------------------------

export function KChoices({ t }: { t: EloContent['kFactor'] }) {
  return (
    <div className="kchoices">
      <p className="kchoices-label">{t.equalLabel}</p>
      <ul>
        {t.rows.map((row) => (
          <li key={row.k}>
            <span className="kchoices-name">
              <i style={{ background: K_COLORS[row.k] }} aria-hidden="true" />
              {row.name}
              <span>K {row.k}</span>
            </span>
            <b dir="ltr">{formatChange(singles(OWN, OWN, row.k, 'a').changeA)}</b>
            <p>{row.fits}</p>
          </li>
        ))}
      </ul>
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
      {/* Grafen går fra venstre mot høyre på alle språk, også arabisk. Tekstene i den
          får retningen fra språket sitt (dir="auto"). */}
      <div className="plot-wrap" dir="ltr">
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
                <span className="block mb-0.5" dir="auto">
                  {matchLabel(match)}
                </span>
                {[...series].reverse().map((s) => (
                  <span key={s.k} className="tip-row" dir="auto">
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
            <span key={s.k} dir="auto" style={{ top: `${yOf(s.ratings[s.ratings.length - 1])}%` }}>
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
            <span key={match} dir="auto" data-start={match === 0 || undefined} style={{ left: `${xOf(match)}%` }}>
              {match === 0 ? t.kChart.start : match}
            </span>
          ))}
        </div>
        <p className="plot-xtitle" dir="auto" aria-hidden="true">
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

// ---------------------------------------------------------------------------
// Målestokken i sjakk: ratingkravene til titlene og den høyeste ratingen noen har hatt,
// tegnet i riktig avstand fra hverandre. Kilde: Wikipedia, «FIDE titles» og
// «Elo rating system» (lest desember 2026).
// ---------------------------------------------------------------------------

const LADDER_TOP = 2882
const LADDER_MAX = 2900
const LADDER_MIN = 2150
const LADDER_TICKS = [2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900]

export function Ladder({ t }: { t: Figures['ladder'] }) {
  const marks = [
    { rating: LADDER_TOP, label: t.top, top: true },
    { rating: 2500, label: t.gm, top: false },
    { rating: 2400, label: t.im, top: false },
    { rating: 2300, label: t.fm, top: false },
    { rating: 2200, label: t.cm, top: false },
  ]
  const yOf = (rating: number) => `${(((LADDER_MAX - rating) / (LADDER_MAX - LADDER_MIN)) * 100).toFixed(2)}%`
  return (
    <Figure title={t.title} caption={t.caption}>
      <div className="ladder">
        <div className="ladder-axis" aria-hidden="true">
          {LADDER_TICKS.map((tick) => (
            <i key={tick} style={{ top: yOf(tick) }} />
          ))}
        </div>
        <ol>
          {marks.map((mark) => (
            <li key={mark.rating} style={{ top: yOf(mark.rating) }} data-top={mark.top || undefined}>
              <b>{mark.rating}</b>
              <i aria-hidden="true" />
              <span>{mark.label}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="ladder-note">{t.note}</p>
    </Figure>
  )
}

// ---------------------------------------------------------------------------
// Bilde med bildetekst og kreditering. Bildene er hentet fra Wikimedia Commons under
// CC BY-SA, som krever at fotograf og lisens står ved bildet, og at det sies fra når
// bildet er beskåret.
// ---------------------------------------------------------------------------

export type PhotoSource = {
  src: string
  width: number
  height: number
  author: string
  /** Siden bildet er hentet fra */
  source: string
  licence: string
  licenceUrl: string
}

export function Photo({
  photo,
  alt,
  caption,
  photoBy,
  cropped,
}: {
  photo: PhotoSource
  alt: string
  caption: string
  photoBy: string
  cropped: string
}) {
  return (
    <figure className="photo">
      <img src={photo.src} width={photo.width} height={photo.height} alt={alt} loading="lazy" decoding="async" />
      <figcaption>
        <span className="photo-caption">{caption}</span>
        <span className="photo-credit">
          {photoBy}: <a href={photo.source}>{photo.author}</a>,{' '}
          <a href={photo.licenceUrl} rel="license">
            {photo.licence}
          </a>
          , {cropped}
        </span>
      </figcaption>
    </figure>
  )
}
