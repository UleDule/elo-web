// Kontroll av kampene i telefonen øverst på idrettssidene (app/site/mock/SportBoard.tsx).
//
// Kjør:  node scripts/klatring-kontroll.mjs
//
// Scoreboardet der viser kamper i ring: den som står på 4. plass, slår nummer 3, så
// nummer 2 og til slutt nummer 1. Deretter er det den nye fireren sin tur. Kontrollen
// regner gjennom de tolv kampene for hver idrett, med ratingene i mock/data.ts og
// utregningen i elo.ts, og ser at:
//   1. hver seier flytter vinneren nøyaktig én plass opp, og ingen står likt,
//   2. vinneren får like mye som taperen mister,
//   3. alle står på plassen og ratingen de startet med etter tolv kamper,
//      så rekken kan gå i ring uten å gli ut.
// Endres ratingene i data.ts eller rekkefølgen i SportBoard.tsx, kjøres denne på nytt.
import { singles } from '../app/site/elo.ts'
import { SPORT_CAST } from '../app/site/mock/data.ts'

// Samme som i SportBoard.tsx
const K = 32
const CLIMB = [4, 3, 2]
const POOL = 4

let feil = 0
let kontrollert = 0

function sjekk(navn, ok, detalj = '') {
  kontrollert++
  if (!ok) feil++
  console.log(`${ok ? 'OK  ' : 'FEIL'} ${navn}${detalj ? `: ${detalj}` : ''}`)
}

for (const [idrett, spillere] of Object.entries(SPORT_CAST)) {
  const start = spillere.map((p) => p.elo)
  const elo = [...start]
  let order = spillere.map((_, i) => i)
  sjekk(`${idrett}: lista starter sortert etter rating`, start.every((r, i) => i === 0 || start[i - 1] > r), start.join(' '))

  const endringer = []
  let flyttetRiktig = true
  let likeMye = true
  for (let kamp = 0; kamp < CLIMB.length * POOL; kamp++) {
    const plass = CLIMB[kamp % CLIMB.length]
    const vinner = order[plass - 1]
    const taper = order[plass - 2]
    const r = singles(elo[vinner], elo[taper], K, 'a')
    if (r.changeA !== -r.changeB) likeMye = false
    elo[vinner] = r.newA
    elo[taper] = r.newB
    endringer.push(r.changeA)
    const ventet = [...order]
    ventet[plass - 1] = taper
    ventet[plass - 2] = vinner
    const ny = [...order].sort((a, b) => elo[b] - elo[a])
    if (ny.join() !== ventet.join() || new Set(elo).size !== elo.length) flyttetRiktig = false
    order = ny
  }
  sjekk(`${idrett}: hver seier flytter vinneren én plass opp`, flyttetRiktig, `endringer ${endringer.join(' ')}`)
  sjekk(`${idrett}: vinneren får det taperen mister`, likeMye)
  sjekk(
    `${idrett}: etter tolv kamper står alle som de startet`,
    elo.join() === start.join() && order.every((p, i) => p === i),
    elo.slice(0, POOL).join(' '),
  )
}

console.log(`\n${kontrollert} kontrollert, ${feil} feil`)
if (feil) process.exitCode = 1
