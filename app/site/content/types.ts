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
  /** Hovedpoenget først: hva en rating er, i to setninger */
  lead: string
  toCalculator: string
  /** Spillerne i duellen og figurene */
  players: {
    a: string
    b: string
    /** Teksten skjermlesere får på knappen: "Emma vinner" */
    wins: (name: string) => string
  }
  /** Rett under toppen: tre ting tallet forteller, hvert med en liten figur */
  tells: {
    h2: string
    items: { title: string; body: string }[]
    /** Tallet gjelder bare i gruppa det er regnet ut i */
    note: string
  }
  how: { h2: string; body: string[] }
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
    /** Over de tre valgene: "Seier mot en like god spiller gir" */
    equalLabel: string
    rows: { name: string; k: 16 | 32 | 64; fits: string }[]
  }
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
    /** Valget for å skrive inn en egen K-faktor (sjakk bruker for eksempel 10, 20 og 40) */
    customK: string
    winChance: string
    newRating: string
    change: string
    note: string
  }
  /** Startrating, uavgjort og doubles: ett avsnitt hver. Doubles står sist, foran figuren. */
  good: { h2: string; items: { h3: string; body: string }[] }
  /** Historien: hvem Arpad Elo var, og hvorfor tallet hans brukes overalt */
  history: {
    h2: string
    intro: string[]
    duelPhoto: { alt: string; caption: string }
    recognized: { h3: string; body: string[] }
    today: { h3: string; body: string[] }
    hallPhoto: { alt: string; caption: string }
    /** Foran navnet på fotografen: "Foto" */
    photoBy: string
    /** Etter lisensen, når bildet er beskåret */
    cropped: string
  }
  faq: { h2: string; items: { q: string; a: string }[] }
  /** Appen som referanse, helt til slutt på siden */
  app: { h2: string; body: string; pointsHeading: string; points: string[] }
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
    /** Kurven fra ratingforskjell til vinnersjanse */
    curve: {
      title: string
      caption: string
      slider: string
      /** {n} */
      above: string
      /** {n} */
      below: string
      equal: string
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
    /** Stigen med ratingkravene i sjakk. Tallene står i koden. */
    ladder: {
      title: string
      caption: string
      top: string
      gm: string
      im: string
      fm: string
      cm: string
      note: string
    }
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
    /** Hovedargumentet for appen, vist på forsiden: scoreboardet ligger i skyen,
     *  og rangeringen oppdateres live hos alle når noen registrerer en kamp. */
    online: string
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
