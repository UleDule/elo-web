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
  /** Tekstene i figurene. Tallene regnes ut i koden (elo.ts), ikke her. */
  figures: {
    /** Foran en endring: "Seier gir +12" */
    win: string
    loss: string
    chance: string
    /** Duellen øverst på siden */
    duel: {
      eyebrow: string
      prompt: string
      again: string
      kLabel: string
      asExpected: string
      upset: string
      even: string
      reset: string
    }
    /** Søylene som viser at det teller hvem du slår */
    beats: { title: string; caption: string; axis: string }
    /** Kurven fra ratingforskjell til vinnersjanse, og tabellen under */
    curve: {
      title: string
      caption: string
      slider: string
      /** {n} */
      above: string
      /** {n} */
      below: string
      equal: string
      tableCaption: string
      colDiff: string
      colChance: string
      colFavorite: string
      colUnderdog: string
    }
    /** De samme ti kampene med tre K-faktorer */
    kChart: { title: string; caption: string; axis: string; start: string }
    doubles: {
      title: string
      caption: string
      teamA: string
      teamB: string
      average: string
      aWins: string
      bWins: string
    }
    /** Tidslinja under "Hvor kommer ELO fra?" */
    origin: { year: string; text: string }[]
  }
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

/** Tekstene i selve verktøyet på /leaderboard. Bare tekst (ingen funksjoner), fordi de
 *  sendes til en klientkomponent. Plassholdere står i krøllparentes: {name}. */
export type LeaderboardLabels = {
  loading: string
  unnamed: string
  // Tom tilstand
  emptyTitle: string
  emptyBody: string
  /** Overskriften på feltet der lista endres */
  editHeading: string
  // Innstillinger
  settings: string
  listName: string
  listNamePlaceholder: string
  kFactor: string
  kNames: Record<16 | 32 | 64, string>
  kHint: string
  allowDraw: string
  // Spillere
  players: string
  /** {count} {max} */
  playerCount: string
  addPlaceholder: string
  add: string
  rename: string
  save: string
  cancel: string
  remove: string
  removeBlocked: string
  errEmpty: string
  errTooLong: string
  errDuplicate: string
  errFull: string
  // Registrer kamp
  /** Navnet på fanen i redigeringsfeltet */
  newMatch: string
  registerMatch: string
  playerA: string
  playerB: string
  choosePlayer: string
  result: string
  /** {name} */
  won: string
  draw: string
  confirmMatch: string
  needTwoPlayers: string
  pickTwo: string
  matchesFull: string
  doublesNote: string
  // Tabell
  standings: string
  colRank: string
  colPlayer: string
  colRating: string
  colRecord: string
  colRecordDraw: string
  colLast: string
  // Historikk
  history: string
  /** {shown} {total} */
  historyShowing: string
  /** {winner} {loser} */
  beat: string
  /** {a} {b} */
  drew: string
  undo: string
  noMatches: string
  // Flytt eller tøm
  data: string
  dataHint: string
  exportFile: string
  importFile: string
  clear: string
  clearConfirm: string
  yesClear: string
  /** {name} {players} {matches} */
  importConfirm: string
  yesReplace: string
  importErrors: {
    notJson: string
    tooLarge: string
    wrongFormat: string
    wrongVersion: string
    tooMany: string
    invalid: string
  }
}

export type LeaderboardContent = {
  meta: { title: string; description: string }
  headline: Headline
  lead: string
  /** Navnet i menyen, brødsmulene og bunnen */
  navName: string
  /** Kortet under "Lær mer" på forsiden */
  card: { title: string; body: string }
  /** Lenken under kalkulatoren på ELO-siden */
  fromCalculator: string
  ui: LeaderboardLabels
  /** Hvor lista ligger: bare i nettleseren */
  local: { h2: string; body: string }
  /** Hva appen gir i tillegg */
  app: { h2: string; body: string; points: string[] }
  faq: { h2: string; items: { q: string; a: string }[] }
}

export type SiteContent = {
  common: CommonContent
  home: {
    /** <title> og beskrivelse på forsiden. Resten av forsiden er butikktekstene. */
    title: string
    description: string
  }
  elo: EloContent
  leaderboard: LeaderboardContent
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
