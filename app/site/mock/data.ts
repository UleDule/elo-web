// Det som står i de tegnede app-skjermene: spillerne, ratingene og tekstene.
//
// Tekstene er appens egne (lib/l10n/app_<språk>.arb i app-repoet), så knappene heter
// det samme her som i appen. Spillerne er demospillerne fra butikkbildene
// (lib/core/demo_content.dart), med ulik besetning på hver idrettsside.
import type { SportSlug } from '@/app/site/config'

export type MockLang = 'nb' | 'en' | 'de' | 'fr'

export type DemoPlayer = { name: string; photo: string; elo: number }

function cast(names: string[], ratings: number[]): DemoPlayer[] {
  return names.map((name, i) => ({ name, photo: `/demo/${name.toLowerCase()}.webp`, elo: ratings[i] }))
}

// De fire øverste ligger tett. Scoreboardet i toppen av siden viser kamper der nummer 4
// slår nummer 3, så nummer 2 og til slutt nummer 1 (se SportBoard.tsx). Ratingene er
// valgt slik at hver seier flytter vinneren nøyaktig én plass opp, og slik at alle står
// på plassen og ratingen de startet med når alle fire har klatret én gang (tolv kamper).
// scripts/klatring-kontroll.mjs regner det etter. Endres ratingene, kjøres den på nytt.
export const SPORT_CAST: Record<SportSlug, DemoPlayer[]> = {
  'table-tennis': cast(
    ['Chen', 'Lucas', 'Emma', 'Oliver', 'Sofia', 'Erik', 'Maria', 'David', 'Lisa'],
    [1252, 1238, 1217, 1204, 1128, 1062, 1010, 968, 921],
  ),
  foosball: cast(
    ['David', 'Maria', 'Frank', 'Lisa', 'James', 'Aaliyah', 'Chen', 'Oliver', 'Emma'],
    [1240, 1224, 1206, 1187, 1110, 1051, 1003, 955, 903],
  ),
  darts: cast(
    ['Erik', 'Aaliyah', 'Oliver', 'Frank', 'Maria', 'Chen', 'Lucas', 'Sofia', 'James'],
    [1294, 1281, 1259, 1243, 1151, 1077, 1024, 980, 934],
  ),
  pool: cast(
    ['Sofia', 'James', 'Lisa', 'David', 'Lucas', 'Emma', 'Frank', 'Aaliyah', 'Erik'],
    [1255, 1237, 1222, 1199, 1119, 1058, 1006, 962, 915],
  ),
}

/** Utsnittet av banneret som vises i toppen av scoreboardet (object-position) */
export const BANNER_FOCUS: Record<SportSlug, string> = {
  'table-tennis': '50% 62%',
  foosball: '50% 52%',
  darts: '50% 44%',
  pool: '50% 58%',
}

/**
 * Forstørring av banneret i telefonen, for idretter der motivet ellers havner bak
 * kamerahullet. origin er punktet i bildet som står i ro (transform-origin).
 */
export const BANNER_ZOOM: Partial<Record<SportSlug, { scale: number; origin: string }>> = {
  'table-tennis': { scale: 1.3, origin: '3% 28%' },
}

export type AppStrings = {
  newScoreboard: string
  scoreboardName: string
  sportType: string
  singles: string
  doubles: string
  on: string
  create: string
  /** {name} */
  inviteTo: string
  scanToJoin: string
  sendInvitation: string
  registerMatch: string
  whoWon: string
  /** Idrettens navn i appen, med emojien appen bruker */
  sport: Record<SportSlug, string>
  /** Navnet på scoreboardet i eksempelet */
  listName: Record<SportSlug, string>
}

export const APP_STRINGS: Record<MockLang, AppStrings> = {
  nb: {
    newScoreboard: 'Ny scoreboard',
    scoreboardName: 'Navn på scoreboard',
    sportType: 'Type idrett/spill',
    singles: 'Singles',
    doubles: 'Doubles',
    on: 'På',
    create: 'Opprett scoreboard',
    inviteTo: 'Inviter til "{name}"',
    scanToJoin: 'Skann for å bli med i scoreboardet',
    sendInvitation: 'Send invitasjon',
    registerMatch: 'Registrer kamp',
    whoWon: 'Hvem vant?',
    sport: { 'table-tennis': 'Bordtennis 🏓', foosball: 'Foosball ⚽', darts: 'Dart 🎯', pool: 'Biljard 🎱' },
    listName: { 'table-tennis': 'Lunsjligaen', foosball: 'Kontorcupen', darts: 'Torsdagsdart', pool: 'Biljardgjengen' },
  },
  en: {
    newScoreboard: 'New scoreboard',
    scoreboardName: 'Scoreboard name',
    sportType: 'Game type',
    singles: 'Singles',
    doubles: 'Doubles',
    on: 'On',
    create: 'Create scoreboard',
    inviteTo: 'Invite to "{name}"',
    scanToJoin: 'Scan to join the scoreboard',
    sendInvitation: 'Send invitation',
    registerMatch: 'Register match',
    whoWon: 'Who won?',
    sport: { 'table-tennis': 'Table tennis 🏓', foosball: 'Foosball ⚽', darts: 'Darts 🎯', pool: 'Pool 🎱' },
    listName: { 'table-tennis': 'Lunch League', foosball: 'Office Cup', darts: 'Thursday Darts', pool: 'Pool Night' },
  },
  de: {
    newScoreboard: 'Neue Tabelle',
    scoreboardName: 'Name der Tabelle',
    sportType: 'Spielart',
    singles: 'Singles',
    doubles: 'Doubles',
    on: 'An',
    create: 'Tabelle erstellen',
    inviteTo: 'Zu "{name}" einladen',
    scanToJoin: 'Scannen, um der Tabelle beizutreten',
    sendInvitation: 'Einladung senden',
    registerMatch: 'Spiel registrieren',
    whoWon: 'Wer hat gewonnen?',
    sport: { 'table-tennis': 'Tischtennis 🏓', foosball: 'Tischfußball ⚽', darts: 'Darts 🎯', pool: 'Billard 🎱' },
    listName: { 'table-tennis': 'Mittagsliga', foosball: 'Büro-Cup', darts: 'Donnerstags-Darts', pool: 'Billardrunde' },
  },
  fr: {
    newScoreboard: 'Nouveau classement',
    scoreboardName: 'Nom du classement',
    sportType: 'Type de sport/jeu',
    singles: 'Simple',
    doubles: 'Double',
    on: 'Oui',
    create: 'Créer le classement',
    inviteTo: 'Inviter dans "{name}"',
    scanToJoin: 'Scanne pour rejoindre le classement',
    sendInvitation: "Envoyer l'invitation",
    registerMatch: 'Enregistrer un match',
    whoWon: 'Qui a gagné ?',
    sport: { 'table-tennis': 'Tennis de table 🏓', foosball: 'Baby-foot ⚽', darts: 'Fléchettes 🎯', pool: 'Billard 🎱' },
    listName: { 'table-tennis': 'Ligue du midi', foosball: 'Coupe du bureau', darts: 'Fléchettes du jeudi', pool: 'Soirée billard' },
  },
}

/** Appens tekster for et språk. Sidene med tegnede skjermer finnes på disse fire. */
export function appStrings(lang: string): AppStrings {
  return APP_STRINGS[(lang in APP_STRINGS ? lang : 'en') as MockLang]
}
