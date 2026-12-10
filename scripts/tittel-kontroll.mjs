// Kontroll av navnet på invitasjonssidene og i delingsbildene (app/invite/title.ts)
// og av ordrekkefølgen for arabisk tekst i bildene (app/og/bidi.ts).
//
// Kjør:  node scripts/tittel-kontroll.mjs
//
// 1. Skriften velges etter tegnene i navnet, og emoji og symboler teller ikke med.
// 2. Emoji skilles ut, så de beholder fargene sine.
// 3. Store bokstaver følger språket (tyrkisk i blir İ).
// 4. Navnet får plass i boksen i delingsbildet, med færrest mulig linjer.
// 5. Arabiske ord settes i riktig rekkefølge, og latinske ord og tall beholder sin.
import { layoutTitle, titleFace, titleFit, titleParts, titleText, titleWidth } from '../app/invite/title.ts'
import { startsRtl, visualOrder } from '../app/og/bidi.ts'

let feil = 0
let kontrollert = 0
function lik(faktisk, ventet, hva) {
  kontrollert++
  if (JSON.stringify(faktisk) !== JSON.stringify(ventet)) {
    feil++
    console.log(`FEIL  ${hva}: fikk ${JSON.stringify(faktisk)}, ventet ${JSON.stringify(ventet)}`)
  }
}
function sann(betingelse, hva) {
  kontrollert++
  if (!betingelse) {
    feil++
    console.log(`FEIL  ${hva}`)
  }
}

// Tegn skrevet som tall, så fila ikke inneholder tegn som er vanskelige å se
const tegn = (...koder) => String.fromCodePoint(...koder)
const BORDTENNIS = tegn(0x1f3d3) // bordtennisracket
const HJERTE = tegn(0x2764, 0xfe0f) // rødt hjerte med emojivalg
const NORGE = tegn(0x1f1f3, 0x1f1f4) // flagg: to regionbokstaver
const STJERNE = tegn(0x2605) // svart stjerne (symbol, ikke emoji)
const RUSSISK = tegn(0x41d, 0x430, 0x441, 0x442, 0x43e, 0x43b, 0x44c, 0x43d, 0x44b, 0x439) // Настольный
const VIETNAMESISK = tegn(0x110, 0x1ed9, 0x69) // Đội
const DAWRI = tegn(0x62f, 0x648, 0x631, 0x64a) // دوري
const TINIS = tegn(0x62a, 0x646, 0x633) // تنس
const TAWILA = tegn(0x627, 0x644, 0x637, 0x627, 0x648, 0x644, 0x629) // الطاولة
const JAPANSK = tegn(0x5353, 0x7403) // 卓球
const KOREANSK = tegn(0xd0c1, 0xad6c) // 탁구
const TYRKISK_I = tegn(0x130) // İ

// 1. Skriften
lik(titleFace('After Work Smash'), 'bebas', 'latinsk navn')
lik(titleFace('Åsane Bordtennis Élite'), 'bebas', 'latinsk navn med aksenter')
lik(titleFace(RUSSISK), 'oswald', 'kyrillisk navn')
lik(titleFace(`${VIETNAMESISK} A`), 'oswald', 'vietnamesisk navn')
lik(titleFace(`${DAWRI} ${TINIS}`), 'cairo', 'arabisk navn')
lik(titleFace(`${DAWRI} Smash`), 'cairo', 'arabisk og latinsk')
lik(titleFace(JAPANSK), 'plain', 'japansk navn')
lik(titleFace(KOREANSK), 'plain', 'koreansk navn')
lik(titleFace(`Kontoret ${JAPANSK}`), 'plain', 'blandet skrift')
lik(titleFace(`${BORDTENNIS} Kontoret`), 'bebas', 'emoji teller ikke med')
lik(titleFace(`Team ${STJERNE} 2024`), 'bebas', 'symboler teller ikke med')
lik(titleFace(`${RUSSISK} ${HJERTE} ${NORGE}`), 'oswald', 'kyrillisk med emoji')
lik(titleFace(''), 'bebas', 'tomt navn')

// 2. Emoji
lik(titleParts(`${BORDTENNIS} Kontoret`), [{ text: BORDTENNIS, emoji: true }, { text: ' Kontoret', emoji: false }], 'emoji først')
lik(
  titleParts(`Smash ${HJERTE} ${NORGE}`).map((p) => p.emoji),
  [false, true, false, true],
  'hjerte og flagg er emoji, mellomrommet ikke',
)
lik(titleParts(`Team ${STJERNE}`).length, 1, 'et symbol er vanlig tekst')

// 3. Store bokstaver
lik(titleText('Ligi', 'bebas', 'tr'), `L${TYRKISK_I}G${TYRKISK_I}`, 'tyrkisk i')
lik(titleText('Ligi', 'bebas', 'en'), 'LIGI', 'engelsk i')
lik(titleText(` ${JAPANSK} abc `, 'plain', 'ja'), `${JAPANSK} abc`, 'brødskrift beholder små bokstaver')

// 4. Plassen i delingsbildet
const BOKS = { width: 640, height: 213, maxSize: 170, lineHeight: 0.98 }
for (const navn of ['A', 'Kontoret', 'After Work Smash', 'ping pong på jobben', 'The Extremely Long Scoreboard Name Of Our Club', 'Donaudampfschifffahrtsgesellschaft', `${BORDTENNIS} Kontoret`]) {
  const tekst = titleText(navn, 'bebas', 'en')
  const { lines, size } = layoutTitle(tekst, 'bebas', BOKS)
  sann(lines.join(' ') === tekst, `${navn}: linjene inneholder hele navnet`)
  sann(size > 0 && size <= BOKS.maxSize, `${navn}: størrelsen er innenfor`)
  sann(
    lines.every((linje) => titleWidth(linje, 'bebas') * size <= BOKS.width),
    `${navn}: alle linjer får plass i bredden`,
  )
  sann(lines.length * size * BOKS.lineHeight <= BOKS.height + 1, `${navn}: linjene får plass i høyden`)
}
lik(layoutTitle('KONTORET', 'bebas', BOKS).lines.length, 1, 'kort navn står på én linje')
lik(layoutTitle('AFTER WORK SMASH', 'bebas', BOKS).lines.length, 1, 'vanlig navn står på én linje')
sann(layoutTitle('THE EXTREMELY LONG SCOREBOARD NAME OF OUR CLUB', 'bebas', BOKS).lines.length > 1, 'langt navn deles')

// Størrelsen på siden: korte navn større, lange mindre, lange ord krympes
sann(titleFit('Kontoret', 'bebas', 'nb') > titleFit('After Work Smash', 'bebas', 'en'), 'kort navn er større')
sann(titleFit('After Work Smash', 'bebas', 'en') > titleFit('The Extremely Long Scoreboard Name Of Our Club', 'bebas', 'en'), 'langt navn er mindre')
sann(titleFit('Donaudampfschifffahrtsgesellschaft', 'bebas', 'de') >= 0.5, 'langt ord krymper ikke under halv størrelse')
{
  const navn = 'Tischtennisverein Musterstadt'
  const bredesteOrd = Math.max(...titleText(navn, 'bebas', 'de').split(' ').map((ord) => titleWidth(ord, 'bebas')))
  sann(bredesteOrd * titleFit(navn, 'bebas', 'de') <= 6.6, 'det lengste ordet får plass på én linje på telefon')
}

// 5. Arabisk ordrekkefølge
lik(visualOrder('After Work Smash', true), 'After Work Smash', 'latinsk tekst endres ikke')
lik(visualOrder(`${DAWRI} ${TINIS} ${TAWILA}`, true), `${TAWILA} ${TINIS} ${DAWRI}`, 'arabiske ord snus')
lik(visualOrder(`${TINIS} ${TAWILA} · 12 ${DAWRI}`, true), `${DAWRI} 12 · ${TAWILA} ${TINIS}`, 'tall midt i arabisk tekst')
lik(
  visualOrder(`${DAWRI} After Work Smash`, true),
  `After Work Smash ${DAWRI}`,
  'latinske ord beholder rekkefølgen i arabisk tekst',
)
lik(
  visualOrder(`Spot as ${DAWRI} ${TINIS} · Darts`, false),
  `Spot as ${TINIS} ${DAWRI} · Darts`,
  'arabisk navn i latinsk tekst',
)
lik(startsRtl(`${DAWRI} Smash`), true, 'arabisk først: leses fra høyre')
lik(startsRtl(`12 ${DAWRI}`), true, 'tall teller ikke som første bokstav')
lik(startsRtl(`Smash ${DAWRI}`), false, 'latinsk først: leses fra venstre')
lik(startsRtl(`${BORDTENNIS} ${DAWRI}`), true, 'emoji teller ikke som første bokstav')

console.log(`${kontrollert} kontroller, ${feil} feil`)
process.exit(feil ? 1 : 0)
