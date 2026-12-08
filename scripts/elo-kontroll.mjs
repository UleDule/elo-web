// Kontroll av at nettsidens ELO-utregning (app/site/elo.ts) gir samme tall som appen.
//
// Kjør:  node scripts/elo-kontroll.mjs
//
// To slags kontroll:
// 1. Regnestykker gjort for hånd etter formelen i appens lib/services/elo_service.dart.
// 2. Ekte kamper fra appens database (scripts/elo-kontroll-kamper.csv): rating før
//    kampen, K-faktor og endringen appen faktisk lagret.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dartRound, doubles, expectedScore, singles } from '../app/site/elo.ts'

const her = dirname(fileURLToPath(import.meta.url))
let feil = 0
let kontrollert = 0

function lik(navn, faktisk, ventet) {
  kontrollert++
  const ok = JSON.stringify(faktisk) === JSON.stringify(ventet)
  if (!ok) feil++
  console.log(`${ok ? 'OK  ' : 'FEIL'} ${navn}: fikk ${JSON.stringify(faktisk)}, ventet ${JSON.stringify(ventet)}`)
}

console.log('1. Regnestykker for hånd')

// Like spillere: E = 0,5. Seier gir K * 0,5.
lik('1000 mot 1000, K 16, A vinner', pair(singles(1000, 1000, 16, 'a')), [8, -8])
lik('1000 mot 1000, K 32, A vinner', pair(singles(1000, 1000, 32, 'a')), [16, -16])
lik('1000 mot 1000, K 64, A vinner', pair(singles(1000, 1000, 64, 'a')), [32, -32])

// 1100 mot 1000: E(A) = 1 / (1 + 10^(-100/400)) = 1 / 1,56234 = 0,640065
lik('forventet resultat 1100 mot 1000', expectedScore(1100, 1000).toFixed(6), '0.640065')
// A vinner: 32 * (1 - 0,640065) = 11,52 -> 12.  B: 32 * (0 - 0,359935) = -11,52 -> -12
lik('1100 mot 1000, K 32, A vinner', pair(singles(1100, 1000, 32, 'a')), [12, -12])
// B vinner: 32 * (0 - 0,640065) = -20,48 -> -20.  B: 32 * (1 - 0,359935) = 20,48 -> 20
lik('1100 mot 1000, K 32, B vinner', pair(singles(1100, 1000, 32, 'b')), [-20, 20])
// Uavgjort: 32 * (0,5 - 0,640065) = -4,48 -> -4.  B: +4
lik('1100 mot 1000, K 32, uavgjort', pair(singles(1100, 1000, 32, 'draw')), [-4, 4])
// 400 poeng forskjell: E = 1 / 1,1 = 0,909091. 32 * 0,090909 = 2,91 -> 3
lik('1400 mot 1000, K 32, A vinner', pair(singles(1400, 1000, 32, 'a')), [3, -3])
// Samme kamp, lavest ranket vinner: 32 * 0,909091 = 29,09 -> 29
lik('1400 mot 1000, K 32, B vinner', pair(singles(1400, 1000, 32, 'b')), [-29, 29])
// 800 poeng forskjell, K 64: E = 1 / 1,01 = 0,990099. 64 * 0,009901 = 0,63 -> 1
lik('1400 mot 600, K 64, A vinner', pair(singles(1400, 600, 64, 'a')), [1, -1])
// Nye ratinger
lik('nye ratinger 1100 mot 1000, K 32, B vinner', news(singles(1100, 1000, 32, 'b')), [1080, 1020])

// Avrunding: Dart runder halve bort fra null. Math.round(-12.5) i JavaScript gir -12.
lik('dartRound(12.5)', dartRound(12.5), 13)
lik('dartRound(-12.5)', dartRound(-12.5), -13)
lik('dartRound(-0.4) er 0, ikke -0', Object.is(dartRound(-0.4), 0), true)
// Egendefinert K 25 mot like spillere: 25 * 0,5 = 12,5 -> 13 og -13
lik('1000 mot 1000, K 25, A vinner', pair(singles(1000, 1000, 25, 'a')), [13, -13])

// Doubles: snitt med heltallsdivisjon. (1001 + 1002) ~/ 2 = 1001, (900 + 1100) ~/ 2 = 1000.
const d = doubles(1001, 1002, 900, 1100, 32, 'a')
lik('doubles: snitt (1001, 1002) og (900, 1100)', [d.averageA, d.averageB], [1001, 1000])
// E = 1 / (1 + 10^(-1/400)) = 0,501439. 32 * 0,498561 = 15,95 -> 16
lik('doubles: lag A vinner, K 32', [d.changeA, d.changeB], [16, -16])

console.log('\n2. Ekte kamper fra appens database')

const linjer = readFileSync(join(her, 'elo-kontroll-kamper.csv'), 'utf8')
  .split(/\r?\n/)
  .filter((l) => l && !l.startsWith('#'))

const telling = {}
let avvik = 0
for (const linje of linjer) {
  const [type, resultat, k, b1, b2, b3, b4, c1, c2] = linje.split(',')
  const utfall = resultat === 'draw' ? 'draw' : resultat === 'player1_win' ? 'a' : 'b'
  let fikk
  if (type === 'doubles') {
    const r = doubles(+b1, +b3, +b2, +b4, +k, utfall)
    fikk = [r.changeA, r.changeB]
  } else {
    fikk = pair(singles(+b1, +b2, +k, utfall))
  }
  kontrollert++
  const noekkel = `${type}, ${resultat}, K ${k}`
  telling[noekkel] = (telling[noekkel] ?? 0) + 1
  if (fikk[0] !== +c1 || fikk[1] !== +c2) {
    avvik++
    feil++
    console.log(`FEIL ${linje}: nettsiden gir ${fikk.join(' og ')}`)
  }
}
for (const [noekkel, antall] of Object.entries(telling)) console.log(`     ${noekkel}: ${antall} kamper`)
console.log(`${avvik === 0 ? 'OK  ' : 'FEIL'} ${linjer.length - avvik} av ${linjer.length} ekte kamper gir samme endring som appen lagret`)

console.log(`\n${kontrollert} kontroller, ${feil} feil`)
process.exit(feil === 0 ? 0 : 1)

function pair(r) {
  return [r.changeA, r.changeB]
}
function news(r) {
  return [r.newA, r.newB]
}
