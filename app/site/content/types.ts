// Tekstene til de nye innholdssidene (ELO-siden og idrettssidene).
// Norsk (nb.ts) er master. Et nytt språk er en ny fil med samme form, lagt til i index.ts.
import type { SportSlug } from '@/app/site/config'

export type Headline = { pre: string; big: string; post: string }

export type CommonContent = {
  nav: {
    eloRating: string
    sports: string
    support: string
    privacy: string
    language: string
    home: string
  }
  /** Navnet på hver idrettsside i menyer og lenker */
  sportNames: Record<SportSlug, string>
  download: {
    heading: string
    body: string
    scan: string
  }
  learn: {
    heading: string
    eloTitle: string
    eloBody: string
    sportsHeading: string
  }
  footer: {
    tagline: string
    explore: string
    help: string
  }
}

export type EloContent = {
  meta: { title: string; description: string }
  headline: Headline
  /** Svaret først: hva ELO er, i to setninger */
  lead: string
  toCalculator: string
  how: { h2: string; body: string[] }
  example: {
    h2: string
    intro: string
    playerA: string
    playerB: string
    colPlayer: string
    colBefore: string
    colChance: string
    ifAWins: (a: string) => string
    ifBWins: (b: string) => string
    ifDraw: string
    outro: string
  }
  formula: {
    h2: string
    intro: string
    expectedLabel: string
    expected: string
    newLabel: string
    updated: string
    legend: string[]
  }
  kFactor: {
    h2: string
    body: string[]
    colName: string
    colK: string
    colEqual: string
    colFits: string
    rows: { name: string; k: 16 | 32 | 64; fits: string }[]
  }
  more: { h2: string; body: string[] }[]
  calculator: {
    h2: string
    intro: string
    playerA: string
    playerB: string
    rating: string
    result: string
    aWins: string
    draw: string
    bWins: string
    kFactor: string
    kNames: Record<16 | 32 | 64, string>
    winChance: string
    newRating: string
    change: string
    note: string
  }
  faq: { h2: string; items: { q: string; a: string }[] }
  cta: { h2: string; body: string }
}

export type SportContent = {
  meta: { title: string; description: string }
  headline: Headline
  lead: string
  why: { h2: string; items: { title: string; body: string }[] }
  steps: { h2: string; items: { title: string; body: string }[] }
  sections: { h2: string; body: string[] }[]
  faq: { q: string; a: string }[]
}

export type SiteContent = {
  common: CommonContent
  home: {
    /** <title> og beskrivelse på forsiden. Resten av forsiden er butikktekstene. */
    title: string
    description: string
  }
  elo: EloContent
  sports: {
    labels: {
      stepsEyebrow: string
      faqHeading: string
      eloLinkTitle: string
      eloLinkBody: string
      otherSports: string
      breadcrumbHome: string
    }
    pages: Record<SportSlug, SportContent>
  }
}
