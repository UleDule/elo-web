import { formatChange } from '@/app/site/elo'

// Småting figurene på ELO-siden deler. Uten egen tilstand, så de kan brukes både
// fra serveren og i figurene som kjører i nettleseren.

/** Rammen rundt en figur: tittel, forklaring og selve figuren. */
export function Figure({
  title,
  caption,
  children,
  className = '',
}: {
  title: string
  caption?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <figure className={`fig site-card ${className}`}>
      <figcaption>
        <p className="fig-title">{title}</p>
        {caption && <p className="fig-caption">{caption}</p>}
      </figcaption>
      <div className="fig-body">{children}</div>
    </figure>
  )
}

/**
 * Endringen etter en kamp, som merket i appen: grønt opp, rødt ned.
 * dir="ltr" holder fortegnet foran tallet også på arabisk (ellers blir +12 til 12+).
 */
export function Delta({ change }: { change: number }) {
  return (
    <span className="delta" dir="ltr" data-sign={change > 0 ? 'up' : change < 0 ? 'down' : 'none'}>
      {formatChange(change)}
    </span>
  )
}

/**
 * Vinnersjansen til to sider: tallene i hver ende og en tynn todelt strek.
 * a og b er andeler (0 til 1), aText og bText er de samme som tekst.
 */
export function ChanceBar({
  label,
  a,
  b,
  aText,
  bText,
}: {
  label: string
  a: number
  b: number
  aText: string
  bText: string
}) {
  return (
    <div>
      <div className="chance-head">
        <b>{aText}</b>
        <span>{label}</span>
        <b>{bText}</b>
      </div>
      <div className="chance-bar" aria-hidden="true">
        <i style={{ flexGrow: Math.round(a * 1000), background: 'var(--series-a)' }} />
        <i style={{ flexGrow: Math.round(b * 1000), background: 'var(--series-b)' }} />
      </div>
    </div>
  )
}

/** Tekst med {n} byttet ut: fill('Du har {n} poeng mer', 100) */
export function fill(template: string, n: number | string): string {
  return template.replace('{n}', String(n))
}
