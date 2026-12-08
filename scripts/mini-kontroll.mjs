// Kontroll av mini-rangeringen (app/site/leaderboard.ts).
//
// Kjør:  node scripts/mini-kontroll.mjs
//
// 1. Ratingene i tabellen er like dem man får ved å bruke singles() kamp for kamp.
// 2. Angre siste kamp gir nøyaktig tilstanden før kampen.
// 3. K-faktoren per kamp bevares når lista sin K-faktor endres underveis.
// 4. Reglene for spillere og kamper (tak, navn, fjerning).
// 5. Importkontrollen godtar en gyldig fil og avviser ugyldige.
import { singles } from '../app/site/elo.ts'
import {
  FORMAT,
  MAX_FILE_BYTES,
  MAX_MATCHES,
  MAX_PLAYERS,
  addMatch,
  addPlayer,
  emptyList,
  exampleList,
  parseList,
  removePlayer,
  renamePlayer,
  replay,
  serialize,
  setAllowDraw,
  setKFactor,
  undoLastMatch,
} from '../app/site/leaderboard.ts'

let feil = 0
let kontrollert = 0

function lik(navn, faktisk, ventet, stille = false) {
  kontrollert++
  const ok = JSON.stringify(faktisk) === JSON.stringify(ventet)
  if (!ok) feil++
  if (!ok || !stille) {
    console.log(`${ok ? 'OK  ' : 'FEIL'} ${navn}${ok ? '' : `: fikk ${JSON.stringify(faktisk)}, ventet ${JSON.stringify(ventet)}`}`)
  }
}

// Tilfeldige tall som blir like hver gang (mulberry32)
function tilfeldig(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function ok(resultat) {
  if (!resultat.ok) throw new Error(`uventet feil: ${resultat.error}`)
  return resultat.list
}

function ratinger(liste) {
  const ut = {}
  for (const s of replay(liste).standings) ut[s.id] = s.rating
  return ut
}

// ---------------------------------------------------------------------------
console.log('1. Tabellen mot singles() kamp for kamp')

const rnd = tilfeldig(20261208)
let liste = setAllowDraw(emptyList(), true)
for (const navn of ['Lucas', 'Chen', 'Emma', 'James', 'Erik', 'Sofia', 'David', 'Maria']) {
  liste = ok(addPlayer(liste, navn))
}

// Fasit ført for hånd ved siden av: rating, seire, uavgjort, tap og siste endring
const fasit = new Map(liste.players.map((p) => [p.id, { rating: 1000, wins: 0, draws: 0, losses: 0, last: null }]))
const kVerdier = [16, 32, 64]
const brukteK = []
const ANTALL = 400
let kampForKampFeil = 0

for (let i = 0; i < ANTALL; i++) {
  // K-faktoren byttes underveis, slik en bruker kan gjøre
  if (i % 37 === 0) liste = setKFactor(liste, kVerdier[Math.floor(rnd() * 3)])
  const a = 1 + Math.floor(rnd() * 8)
  let b = 1 + Math.floor(rnd() * 8)
  if (b === a) b = (a % 8) + 1
  const t = rnd()
  const resultat = t < 0.45 ? 'a' : t < 0.9 ? 'b' : 'draw'

  const fa = fasit.get(a)
  const fb = fasit.get(b)
  const r = singles(fa.rating, fb.rating, liste.k, resultat)
  fa.rating = r.newA
  fb.rating = r.newB
  fa.last = r.changeA
  fb.last = r.changeB
  if (resultat === 'draw') {
    fa.draws++
    fb.draws++
  } else if (resultat === 'a') {
    fa.wins++
    fb.losses++
  } else {
    fb.wins++
    fa.losses++
  }
  brukteK.push(liste.k)

  liste = ok(addMatch(liste, a, b, resultat, 1_700_000_000_000 + i * 60_000))

  // Etter hver kamp skal tabellen være lik fasiten
  const tabell = replay(liste).standings
  for (const s of tabell) {
    const f = fasit.get(s.id)
    if (
      s.rating !== f.rating ||
      s.wins !== f.wins ||
      s.draws !== f.draws ||
      s.losses !== f.losses ||
      s.lastChange !== f.last
    ) {
      kampForKampFeil++
    }
  }
}
lik(`${ANTALL} kamper mellom 8 spillere: avvik fra singles() kamp for kamp`, kampForKampFeil, 0)

const slutt = replay(liste)
lik(
  'sluttrating per spiller er lik fasiten',
  Object.fromEntries(slutt.standings.map((s) => [s.id, s.rating]).sort((x, y) => x[0] - y[0])),
  Object.fromEntries([...fasit].map(([id, f]) => [id, f.rating])),
)
lik(
  'summen av ratingene',
  slutt.standings.reduce((sum, s) => sum + s.rating, 0),
  [...fasit.values()].reduce((sum, f) => sum + f.rating, 0),
)
lik('tabellen er sortert på rating', slutt.standings.every((s, i, alle) => i === 0 || alle[i - 1].rating >= s.rating), true)
lik('plassene er 1 til 8', slutt.standings.map((s) => s.rank), [1, 2, 3, 4, 5, 6, 7, 8])
lik('antall kamper i historikken', slutt.played.length, ANTALL)
lik(
  'seire, uavgjort og tap summerer til spilte kamper',
  slutt.standings.every((s) => s.wins + s.draws + s.losses === s.played),
  true,
)
console.log(`     ratinger til slutt: ${slutt.standings.map((s) => `${s.name} ${s.rating}`).join(', ')}`)

// ---------------------------------------------------------------------------
console.log('\n2. Angre siste kamp')

let angreFeil = 0
{
  let l = setAllowDraw(emptyList(), true)
  for (const navn of ['A', 'B', 'C', 'D']) l = ok(addPlayer(l, navn))
  const r2 = tilfeldig(7)
  for (let i = 0; i < 120; i++) {
    const a = 1 + Math.floor(r2() * 4)
    const b = (a % 4) + 1
    const for_ = serialize(l)
    const tabellFor = JSON.stringify(replay(l))
    const etter = ok(addMatch(l, a, b, ['a', 'b', 'draw'][Math.floor(r2() * 3)], i))
    const angret = undoLastMatch(etter)
    if (serialize(angret) !== for_ || JSON.stringify(replay(angret)) !== tabellFor) angreFeil++
    l = etter
  }
  lik('120 kamper: angre gir lista og tabellen fra før kampen', angreFeil, 0)
  lik('angre på tom liste gjør ingenting', serialize(undoLastMatch(emptyList())), serialize(emptyList()))
  // Angre flere ganger går bakover kamp for kamp
  let bakover = l
  for (let i = 0; i < 120; i++) bakover = undoLastMatch(bakover)
  lik('angre 120 ganger gir alle på 1000', Object.values(ratinger(bakover)), [1000, 1000, 1000, 1000])
}

// ---------------------------------------------------------------------------
console.log('\n3. K-faktor per kamp bevares')

lik('hver kamp har K-faktoren som gjaldt da den ble registrert', liste.matches.map((m) => m.k), brukteK)
lik('alle tre K-faktorene er brukt i løpet av kampene', [...new Set(brukteK)].sort((x, y) => x - y), [16, 32, 64])
{
  let l = emptyList()
  l = ok(addPlayer(l, 'A'))
  l = ok(addPlayer(l, 'B'))
  l = ok(addMatch(l, 1, 2, 'a', 1)) // K 32: +16 / -16
  const for_ = replay(l).played[0]
  lik('første kamp med K 32', [for_.k, for_.changeA, for_.changeB], [32, 16, -16])
  l = setKFactor(l, 64)
  const etter = replay(l).played[0]
  lik('samme kamp etter at lista er satt til K 64', [etter.k, etter.changeA, etter.changeB], [32, 16, -16])
  lik('ratingene er uendret av K-byttet', ratinger(l), { 1: 1016, 2: 984 })
  l = ok(addMatch(l, 1, 2, 'a', 2))
  const ny = replay(l).played[1]
  const ventet = singles(1016, 984, 64, 'a')
  lik('neste kamp bruker K 64', [ny.k, ny.changeA, ny.changeB], [64, ventet.changeA, ventet.changeB])
  l = setKFactor(l, 16)
  lik(
    'K 16 etterpå endrer ingen av de to kampene',
    replay(l).played.map((m) => [m.k, m.changeA]),
    [
      [32, 16],
      [64, ventet.changeA],
    ],
  )
  const lest = parseList(serialize(l))
  lik('K per kamp overlever lagring og lesing', lest.ok && lest.list.matches.map((m) => m.k), [32, 64])
}

// ---------------------------------------------------------------------------
console.log('\n4. Regler for spillere og kamper')
{
  let l = emptyList()
  lik('tomt navn avvises', addPlayer(l, '   '), { ok: false, error: 'empty' })
  lik('navn på 31 tegn avvises', addPlayer(l, 'x'.repeat(31)), { ok: false, error: 'tooLong' })
  l = ok(addPlayer(l, '  Emma   Larsen '))
  lik('mellomrom ryddes i navnet', l.players[0].name, 'Emma Larsen')
  lik('samme navn avvises, også med andre store og små bokstaver', addPlayer(l, 'emma larsen'), { ok: false, error: 'duplicate' })
  l = ok(addPlayer(l, 'Lucas'))
  l = ok(addPlayer(l, 'Chen'))
  lik('kamp mot seg selv avvises', addMatch(l, 1, 1, 'a', 1), { ok: false, error: 'samePlayer' })
  lik('kamp med ukjent spiller avvises', addMatch(l, 1, 99, 'a', 1), { ok: false, error: 'unknownPlayer' })
  lik('uavgjort avvises når det er slått av', addMatch(l, 1, 2, 'draw', 1), { ok: false, error: 'drawNotAllowed' })
  l = ok(addMatch(l, 1, 2, 'a', 1))
  lik('spiller med kamper kan ikke fjernes', removePlayer(l, 1), { ok: false, error: 'hasMatches' })
  lik('spiller uten kamper kan fjernes', ok(removePlayer(l, 3)).players.map((p) => p.id), [1, 2])
  lik('nytt navn beholder kampene og ratingen', ratinger(ok(renamePlayer(l, 1, 'Emma L'))), ratinger(l))
  lik('nytt navn som er opptatt avvises', renamePlayer(l, 1, 'LUCAS'), { ok: false, error: 'duplicate' })

  let full = emptyList()
  for (let i = 1; i <= MAX_PLAYERS; i++) full = ok(addPlayer(full, `Spiller ${i}`))
  lik(`spiller nummer ${MAX_PLAYERS + 1} avvises`, addPlayer(full, 'En til'), { ok: false, error: 'full' })

  let mange = ok(addPlayer(ok(addPlayer(emptyList(), 'A')), 'B'))
  mange = { ...mange, matches: Array.from({ length: MAX_MATCHES }, (_, i) => ({ a: 1, b: 2, result: i % 2 ? 'a' : 'b', k: 32, at: i })) }
  lik(`kamp nummer ${MAX_MATCHES + 1} avvises`, addMatch(mange, 1, 2, 'a', 1), { ok: false, error: 'full' })

  const eksempel = exampleList('Eksempel', 1_700_000_000_000)
  lik('eksempellista er gyldig og merket som eksempel', parseList(serialize(eksempel)), { ok: true, list: eksempel })
  lik('eksempellista har fire spillere', eksempel.players.map((p) => p.name), ['Lucas', 'Chen', 'Emma', 'James'])
}

// ---------------------------------------------------------------------------
console.log('\n5. Import')

const gyldig = JSON.parse(serialize(liste))
{
  const lest = parseList(serialize(liste))
  lik('gyldig fil godtas, og lista er den samme', lest.ok && serialize(lest.list), serialize(liste))
  lik('tabellen etter import er lik tabellen før', lest.ok && JSON.stringify(replay(lest.list)), JSON.stringify(replay(liste)))
  const medEkstra = parseList(JSON.stringify({ ...gyldig, html: '<img src=x onerror=alert(1)>', players: gyldig.players.map((p) => ({ ...p, admin: true })) }))
  lik('ukjente felt tas ikke med videre', medEkstra.ok && serialize(medEkstra.list), serialize(liste))
}

function endret(endring) {
  const kopi = JSON.parse(JSON.stringify(gyldig))
  endring(kopi)
  return JSON.stringify(kopi)
}

const ugyldige = [
  ['ikke JSON', 'dette er ikke json', 'notJson'],
  ['avkuttet fil', serialize(liste).slice(0, 200), 'notJson'],
  ['for stor fil', ' '.repeat(MAX_FILE_BYTES + 1), 'tooLarge'],
  ['en liste i stedet for et objekt', '[1,2,3]', 'notObject'],
  ['null', 'null', 'notObject'],
  ['annet format', endret((d) => (d.format = 'noe-annet')), 'wrongFormat'],
  ['format mangler', endret((d) => delete d.format), 'wrongFormat'],
  ['nyere versjon', endret((d) => (d.version = 2)), 'wrongVersion'],
  ['versjon som tekst', endret((d) => (d.version = '1')), 'wrongVersion'],
  ['navn på lista er et tall', endret((d) => (d.name = 123)), 'badName'],
  ['navn på lista er for langt', endret((d) => (d.name = 'x'.repeat(41))), 'badName'],
  ['K-faktor 40', endret((d) => (d.k = 40)), 'badK'],
  ['uavgjort som tekst', endret((d) => (d.allowDraw = 'ja')), 'badAllowDraw'],
  ['eksempelmerke mangler', endret((d) => delete d.example), 'badExample'],
  ['spillere er ikke en liste', endret((d) => (d.players = { 1: 'A' })), 'badPlayers'],
  ['101 spillere', endret((d) => (d.players = Array.from({ length: 101 }, (_, i) => ({ id: i + 1, name: `S${i + 1}` })))), 'tooManyPlayers'],
  ['spiller uten navn', endret((d) => delete d.players[0].name), 'badPlayer'],
  ['spillernavn på 31 tegn', endret((d) => (d.players[0].name = 'x'.repeat(31))), 'badPlayer'],
  ['spillernavn med linjeskift', endret((d) => (d.players[0].name = 'Emma\nLarsen')), 'badPlayer'],
  ['tomt spillernavn', endret((d) => (d.players[0].name = '')), 'badPlayer'],
  ['spiller-id som tekst', endret((d) => (d.players[0].id = '1')), 'badPlayer'],
  ['spiller-id med desimaler', endret((d) => (d.players[0].id = 1.5)), 'badPlayer'],
  ['to spillere med samme id', endret((d) => (d.players[1].id = d.players[0].id)), 'duplicatePlayer'],
  ['to spillere med samme navn', endret((d) => (d.players[1].name = d.players[0].name.toUpperCase())), 'duplicatePlayer'],
  ['kamper er ikke en liste', endret((d) => (d.matches = 'ingen')), 'badMatches'],
  ['2001 kamper', endret((d) => (d.matches = Array.from({ length: 2001 }, () => d.matches[0]))), 'tooManyMatches'],
  ['kamp med ukjent resultat', endret((d) => (d.matches[3].result = 'win')), 'badMatch'],
  ['kamp med K-faktor 100', endret((d) => (d.matches[3].k = 100)), 'badMatch'],
  ['kamp uten tidspunkt', endret((d) => delete d.matches[3].at), 'badMatch'],
  ['kamp mot seg selv', endret((d) => (d.matches[3].b = d.matches[3].a)), 'badMatch'],
  ['kamp som peker på en spiller som ikke finnes', endret((d) => (d.matches[3].a = 999)), 'matchUnknownPlayer'],
  ['kamp der spilleren er fjernet fra spillerlista', endret((d) => d.players.pop()), 'matchUnknownPlayer'],
]

const typer = new Set()
for (const [navn, tekst, ventet] of ugyldige) {
  const svar = parseList(tekst)
  lik(`avvist: ${navn} (${ventet})`, svar, { ok: false, error: ventet })
  if (!svar.ok) typer.add(svar.error)
}
console.log(`     ${ugyldige.length} ugyldige filer prøvd, ${typer.size} ulike typer feil: ${[...typer].join(', ')}`)
lik('formatnavnet i fila', gyldig.format, FORMAT)

console.log(`\n${kontrollert} kontroller, ${feil} feil`)
process.exit(feil === 0 ? 0 : 1)
