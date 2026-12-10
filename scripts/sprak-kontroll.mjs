// Kontroll av tekstfilene til innholdssidene (app/site/content/<språk>.ts).
//
// Kjør:  node scripts/sprak-kontroll.mjs            alle språk som har en fil
//        node scripts/sprak-kontroll.mjs es pt      bare disse
//
// Norsk (nb.ts) er master. Hvert annet språk skal ha
// 1. nøyaktig samme form: samme nøkler, like lange lister, tekst der master har tekst
// 2. de samme plassholderne ({name}, {count} ...) i hver tekst
// 3. ingen tankestrek, ingen doble mellomrom, ingen tomme tekster
// 4. formelen og tallene i den uendret
// I tillegg advares det om titler og beskrivelser som blir for lange i søk, store ord i
// overskrifter som blir for lange for skjermen, og tekster som er helt like master
// eller engelsk (kan være glemt å oversette).
import { readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const MAPPE = join(dirname(fileURLToPath(import.meta.url)), '..', 'app', 'site', 'content')
const IKKE_SPRAK = new Set(['types', 'index', 'home.generated', 'phones.generated'])

// Etter tittelen kommer " | ELO Rankings" (15 tegn). Søk kutter rundt 60 til 65 tegn.
const TITTEL_MAKS = 50
const BESKRIVELSE_MAKS = 160
// Det store ordet i overskriften. Bredere skrift (kyrillisk, arabisk, CJK) tåler færre tegn.
const STORT_ORD_MAKS = { default: 16, ru: 14, uk: 14, vi: 14, ar: 12, ja: 8, ko: 8 }

const alle = readdirSync(MAPPE)
  .filter((f) => f.endsWith('.ts'))
  .map((f) => f.slice(0, -3))
  .filter((f) => !IKKE_SPRAK.has(f))
const valgt = process.argv.slice(2).length > 0 ? process.argv.slice(2) : alle.filter((s) => s !== 'nb')

async function hent(sprak) {
  const modul = await import(pathToFileURL(join(MAPPE, `${sprak}.ts`)).href)
  const innhold = modul[sprak]
  if (!innhold) throw new Error(`${sprak}.ts eksporterer ikke "${sprak}"`)
  return innhold
}

// Tankestrek og kort tankestrek (U+2013 og U+2014), skrevet uten selve tegnene
const TANKESTREK = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`)

const plassholdere = (s) => (s.match(/\{[a-zA-Z]+\}/g) ?? []).slice().sort().join(' ')

// Tekster som gjerne er like på flere språk: navn, tall, formler og korte merkelapper
function kanVaereLik(sti, tekst) {
  if (tekst.length <= 12) return true
  if (/^[\d\s.,+\-−×/()^=EK]+$/.test(tekst)) return true
  return /players\.(a|b)$|\.year$|formula\.(expected|updated)$/.test(sti)
}

function sammenlign(sprak, master, engelsk, tekster) {
  const feil = []
  const advarsler = []

  function ga(sti, m, t, e) {
    if (typeof m === 'function') {
      if (typeof t !== 'function') feil.push(`${sti}: skal være en funksjon`)
      return
    }
    if (typeof m === 'string') {
      if (typeof t !== 'string') return void feil.push(`${sti}: skal være tekst`)
      // Den lille linja over eller under det store ordet kan være tom
      if (t === '' && /\.headline\.(pre|post)$/.test(sti)) return
      if (t.trim() === '') return void feil.push(`${sti}: tom tekst`)
      if (t !== t.trim()) feil.push(`${sti}: mellomrom først eller sist`)
      if (/ {2,}/.test(t)) feil.push(`${sti}: doble mellomrom`)
      if (TANKESTREK.test(t)) feil.push(`${sti}: tankestrek (bruk komma, punktum, kolon eller parentes)`)
      if (plassholdere(m) !== plassholdere(t)) {
        feil.push(`${sti}: plassholdere "${plassholdere(t)}", master har "${plassholdere(m)}"`)
      }
      if (sprak !== 'en' && !kanVaereLik(sti, t)) {
        if (t === m) advarsler.push(`${sti}: lik norsk ("${t.slice(0, 50)}")`)
        else if (typeof e === 'string' && t === e) advarsler.push(`${sti}: lik engelsk ("${t.slice(0, 50)}")`)
      }
      tekster.push([sti, t])
      return
    }
    if (typeof m === 'number') {
      if (t !== m) feil.push(`${sti}: skal være ${m}, er ${JSON.stringify(t)}`)
      return
    }
    if (Array.isArray(m)) {
      if (!Array.isArray(t)) return void feil.push(`${sti}: skal være en liste`)
      if (t.length !== m.length) feil.push(`${sti}: ${t.length} elementer, master har ${m.length}`)
      m.forEach((x, i) => {
        if (i < t.length) ga(`${sti}[${i}]`, x, t[i], Array.isArray(e) ? e[i] : undefined)
      })
      return
    }
    if (m && typeof m === 'object') {
      if (!t || typeof t !== 'object' || Array.isArray(t)) return void feil.push(`${sti}: skal være et objekt`)
      for (const k of Object.keys(m)) {
        if (!(k in t)) feil.push(`${sti ? `${sti}.` : ''}${k}: mangler`)
        else ga(sti ? `${sti}.${k}` : k, m[k], t[k], e && typeof e === 'object' ? e[k] : undefined)
      }
      for (const k of Object.keys(t)) {
        if (!(k in m)) feil.push(`${sti ? `${sti}.` : ''}${k}: finnes ikke i master`)
      }
    }
  }

  return { ga, feil, advarsler }
}

function ekstra(sprak, t, feil, advarsler) {
  // Navnet skal stå i teksten skjermleseren får
  try {
    const s = t.elo.players.wins('Emma')
    if (typeof s !== 'string' || !s.includes('Emma')) feil.push('elo.players.wins: navnet mangler i teksten')
  } catch (e) {
    feil.push(`elo.players.wins: ${e.message}`)
  }

  // Formelen er lik på alle språk, bare ordene er oversatt. Arabisk har usynlige
  // retningstegn rundt formelen og ordene, og hardt mellomrom inni ordene: de telles ikke.
  const retningstegn = new RegExp('[' + String.fromCharCode(0x200e, 0x200f, 0x202a) + '-' + String.fromCharCode(0x202e, 0x2066) + '-' + String.fromCharCode(0x2069) + ']', 'g')
  const vask = (s) => s.replace(retningstegn, '').replaceAll(String.fromCharCode(0xa0), ' ')
  const f = { expected: vask(t.elo.formula.expected), updated: vask(t.elo.formula.updated) }
  if (!/^E = 1 \/ \(1 \+ 10\^\(\(.+ \/ 400\)\)$/.test(f.expected)) {
    feil.push('elo.formula.expected: skal ha formen "E = 1 / (1 + 10^((… − …) / 400))"')
  }
  if (!/= .+ \+ K × \(.+ − E\)$/.test(f.updated)) {
    feil.push('elo.formula.updated: skal ha formen "… = … + K × (… − E)"')
  }

  // Titler og beskrivelser
  const sider = [
    ['home', { title: t.home.title, description: t.home.description }, true],
    ['elo.meta', t.elo.meta, false],
    ['leaderboard.meta', t.leaderboard.meta, false],
    ...Object.entries(t.sports.pages).map(([slug, p]) => [`sports.pages.${slug}.meta`, p.meta, false]),
  ]
  for (const [sti, meta, harNavn] of sider) {
    // Forsidetittelen har navnet i seg selv, de andre får " | ELO Rankings" lagt til
    const maks = harNavn ? TITTEL_MAKS + 15 : TITTEL_MAKS
    if (meta.title.length > maks) advarsler.push(`${sti}.title: ${meta.title.length} tegn (høyst ${maks})`)
    if (meta.description.length > BESKRIVELSE_MAKS) {
      advarsler.push(`${sti}.description: ${meta.description.length} tegn (høyst ${BESKRIVELSE_MAKS})`)
    }
  }

  // Det store ordet i overskriftene
  const maksOrd = STORT_ORD_MAKS[sprak] ?? STORT_ORD_MAKS.default
  const overskrifter = [
    ['elo.headline', t.elo.headline],
    ['leaderboard.headline', t.leaderboard.headline],
    ...Object.entries(t.sports.pages).map(([slug, p]) => [`sports.pages.${slug}.headline`, p.headline]),
  ]
  for (const [sti, h] of overskrifter) {
    if (h.big.trim() === '') feil.push(`${sti}.big: det store ordet mangler`)
    const lengste = Math.max(...h.big.split(/\s+/).map((o) => o.length))
    if (lengste > maksOrd) advarsler.push(`${sti}.big: "${h.big}" har et ord på ${lengste} tegn (høyst ${maksOrd})`)
  }
}

const master = await hent('nb')
const engelsk = await hent('en')
let feilTotalt = 0

for (const sprak of valgt) {
  let innhold
  try {
    innhold = await hent(sprak)
  } catch (e) {
    console.log(`\n${sprak}: FEIL, fila kan ikke leses: ${e.message}`)
    feilTotalt++
    continue
  }
  const tekster = []
  const { ga, feil, advarsler } = sammenlign(sprak, master, engelsk, tekster)
  ga('', master, innhold, engelsk)
  ekstra(sprak, innhold, feil, advarsler)

  console.log(`\n${sprak}: ${tekster.length} tekster, ${feil.length} feil, ${advarsler.length} advarsler`)
  for (const f of feil) console.log(`  FEIL  ${f}`)
  for (const a of advarsler) console.log(`  obs   ${a}`)
  feilTotalt += feil.length
}

console.log(`\n${valgt.length} språk kontrollert, ${feilTotalt} feil`)
process.exit(feilTotalt === 0 ? 0 : 1)
