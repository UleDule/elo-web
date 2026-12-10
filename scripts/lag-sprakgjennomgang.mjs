// Lager det ChatGPT trenger for å lese gjennom språket på innholdssidene:
// én tekstfil per språk med all teksten (én tekst per nøkkel), lagt i én mappe per
// samtale, og de to promptene som limes inn.
//
// Bruk:  node scripts/lag-sprakgjennomgang.mjs <ut-mappe> <mappa lib/l10n i app-repoet> [mappe med notater]
//
// Notatmappa er valgfri: <kode>.txt der legges nederst i fila for det språket, under
// "Steder oversetteren var usikker på".
//
// Svaret fra ChatGPT viser til nøklene i filene ([elo.meta.title]). Det er de samme
// stiene som i app/site/content/<språk>.ts, så endringene kan føres rett inn.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const [OUT, L10N, NOTES] = process.argv.slice(2)
if (!OUT || !L10N) {
  console.error('Bruk: node scripts/lag-sprakgjennomgang.mjs <ut-mappe> <mappa lib/l10n i app-repoet> [mappe med notater]')
  process.exit(1)
}

// Rekkefølgen filene nummereres i, navnet på norsk, og leddet i adressen
const LANGS = [
  ['nb', 'norsk', 'no'],
  ['en', 'engelsk', ''],
  ['de', 'tysk', 'de'],
  ['fr', 'fransk', 'fr'],
  ['es', 'spansk', 'es'],
  ['pt', 'portugisisk', 'pt'],
  ['it', 'italiensk', 'it'],
  ['pl', 'polsk', 'pl'],
  ['ru', 'russisk', 'ru'],
  ['uk', 'ukrainsk', 'uk'],
  ['tr', 'tyrkisk', 'tr'],
  ['sq', 'albansk', 'sq'],
  ['ar', 'arabisk', 'ar'],
  ['ja', 'japansk', 'ja'],
  ['ko', 'koreansk', 'ko'],
  ['vi', 'vietnamesisk', 'vi'],
  ['id', 'indonesisk', 'id'],
]
// Hvilken variant av språket teksten er skrevet i, der det ikke gir seg selv
const VARIANT = {
  nb: 'bokmål',
  es: 'nøytral spansk, som skal fungere både i Spania og Latin-Amerika',
  pt: 'brasiliansk portugisisk',
  ar: 'moderne standardarabisk, så enkel som mulig',
}

// Samtalene: norsk og engelsk for seg, resten fem og fem med engelsk som referanse
const TALKS = [
  { prompt: 'A', langs: ['nb', 'en'] },
  { prompt: 'B', langs: ['de', 'fr', 'es', 'pt', 'it'] },
  { prompt: 'B', langs: ['pl', 'ru', 'uk', 'tr', 'sq'] },
  { prompt: 'B', langs: ['ar', 'ja', 'ko', 'vi', 'id'] },
]

// Ordene som står i appens knapper og menyer: nøkkel i appens språkfil og hva den er på norsk
const APP_WORDS = [
  ['createScoreboard', 'Opprett scoreboard'],
  ['registerMatch', 'Registrer kamp'],
  ['kFactor', 'K-faktor'],
  ['kFactorSlow', 'Treg'],
  ['kFactorNormal', 'Normal'],
  ['kFactorFast', 'Rask'],
  ['matchTypeSingles', 'Singles'],
  ['matchTypeDoubles', 'Doubles'],
  ['draw', 'Uavgjort'],
  ['startingElo', 'Start-ELO'],
]
// Idrettene i appens idrettsvelger
const APP_SPORTS = [
  ['sportsTableTennis', 'Bordtennis'],
  ['sportsFoosball', 'Foosball'],
  ['sportsDarts', 'Dart'],
  ['sportsBilliards', 'Biljard'],
  ['sportsPool', 'Pool'],
]

// Delene av innholdet, i rekkefølgen de står i fila. page er siste ledd i adressen.
const SECTIONS = [
  { title: 'FELLES: meny, bunn og nedlasting (står på alle sidene)', path: ['common'] },
  { title: 'FORSIDEN', path: ['home'], page: '' },
  { title: 'ELO-SIDEN', path: ['elo'], page: 'elo-rating' },
  { title: 'RANKINGLISTA (verktøyet i nettleseren)', path: ['leaderboard'], page: 'leaderboard' },
  { title: 'IDRETTSSIDENE: tekster som er felles for alle fire', path: ['sports', 'labels'] },
  { title: 'IDRETTSSIDE: BORDTENNIS', path: ['sports', 'pages', 'table-tennis'], page: 'table-tennis' },
  { title: 'IDRETTSSIDE: BORDFOTBALL', path: ['sports', 'pages', 'foosball'], page: 'foosball' },
  { title: 'IDRETTSSIDE: DART', path: ['sports', 'pages', 'darts'], page: 'darts' },
  { title: 'IDRETTSSIDE: BILJARD', path: ['sports', 'pages', 'pool'], page: 'pool' },
]

const LEGEND = `SLIK LESER DU FILA
Hver tekst står under nøkkelen sin i klammer. Bruk nøkkelen når du viser til en tekst.
  meta.title              tittelen i Google. Høyst 50 tegn (forsiden 65).
  meta.description        beskrivelsen i Google. Høyst 160 tegn.
  headline.pre/big/post   hovedoverskriften på siden. big er det store fargede ordet og må være kort.
  h2, h3                  underoverskrifter
  ...q og ...a            spørsmål og svar. De vises på siden og sendes til Google som spørsmål og svar.
  leaderboard.ui...       knapper og ledetekster i verktøyet. De må være korte.
  {ord i klammer}         fylles inn av koden (et navn, et tall). Skal stå uendret.`

/** Alle tekstene under et punkt i innholdet, som [sti, tekst]. Funksjoner kalles med en plassholder. */
function flatten(value, path, out = []) {
  if (typeof value === 'string') {
    if (value !== '') out.push([path.join('.'), value])
  } else if (typeof value === 'function') {
    out.push([path.join('.'), value('{name}')])
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => flatten(item, [...path, String(i)], out))
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) flatten(item, [...path, key], out)
  }
  return out
}

const at = (object, path) => path.reduce((value, key) => value[key], object)

const contentDir = join(REPO, 'app', 'site', 'content')
const available = new Set(readdirSync(contentDir).filter((f) => /^[a-z]{2}\.ts$/.test(f)).map((f) => f.slice(0, 2)))
const missing = LANGS.filter(([code]) => !available.has(code)).map(([code]) => code)
if (missing.length) console.log(`Mangler innholdsfil (hoppes over): ${missing.join(', ')}`)

const files = new Map()
let number = 0
for (const [code, name, segment] of LANGS) {
  number++
  if (!available.has(code)) continue
  const content = (await import(pathToFileURL(join(contentDir, `${code}.ts`)).href))[code]
  const arb = JSON.parse(readFileSync(join(L10N, `app_${code}.arb`), 'utf8'))
  const base = `https://elorankings.com${segment ? `/${segment}` : ''}`
  // Appens ord for en liste nøkler, med hva de er på norsk foran
  const words = (list) =>
    list.filter(([key]) => typeof arb[key] === 'string').map(([key, norwegian]) => `  ${`${norwegian}:`.padEnd(22)}${arb[key]}`)

  const lines = [
    `ELO RANKINGS: TEKSTENE PÅ NETTSIDEN, ${name.toUpperCase()}${VARIANT[code] ? ` (${VARIANT[code]})` : ''}`,
    '',
    LEGEND,
    '',
    'FASTE ORD FRA APPEN',
    'Disse ordene står i appens knapper og menyer. Nettsiden skal bruke de samme, så leseren kjenner seg igjen.',
    ...words(APP_WORDS),
    '',
    'IDRETTENE I APPENS IDRETTSVELGER',
    'Slik heter idrettene i appen. Nettsiden kan bruke navnet folk søker etter i titler og overskrifter,',
    'men der teksten ber leseren velge idretten i appen, skal appens navn stå.',
    ...words(APP_SPORTS),
    '',
  ]
  let count = 0
  const seen = new Set()
  for (const section of SECTIONS) {
    const entries = flatten(at(content, section.path), section.path).filter(([path]) => {
      // Idrettssidene ligger under sports.pages og har egne deler
      if (seen.has(path)) return false
      seen.add(path)
      return true
    })
    lines.push('='.repeat(72), section.title)
    if (section.page !== undefined) lines.push(`Adresse: ${base}${section.page ? `/${section.page}` : ''}`)
    lines.push('='.repeat(72), '')
    for (const [path, text] of entries) {
      lines.push(`[${path}]`, text, '')
      count++
    }
  }
  // Alt som ikke ligger under en av delene (skal ikke finnes: da mangler en del over)
  const rest = flatten(content, []).filter(([path]) => !seen.has(path))
  if (rest.length) throw new Error(`${code}: ${rest.length} tekster ligger utenfor delene, f.eks. ${rest[0][0]}`)

  const notes = NOTES && existsSync(join(NOTES, `${code}.txt`)) ? readFileSync(join(NOTES, `${code}.txt`), 'utf8').trim() : ''
  if (notes) {
    lines.push('='.repeat(72), 'STEDER OVERSETTEREN VAR USIKKER PÅ', 'Se spesielt på disse.', '='.repeat(72), '', notes, '')
  }
  files.set(code, { fileName: `${String(number).padStart(2, '0')}-${name}.txt`, text: lines.join('\n'), count })
}

// ---------------------------------------------------------------------------
// Promptene
// ---------------------------------------------------------------------------

const ABOUT = `OM APPEN OG NETTSIDEN
ELO Rankings er en mobilapp (iPhone og Android) for rangering blant venner, kolleger og klubber. En gruppe lager et scoreboard, registrerer hvem som vant hver kamp, og appen regner ut en ELO-rating for hver spiller. Scoreboardet ligger i skyen, så rangeringen oppdateres live hos alle på lista når noen registrerer en kamp. Vanlig bruk er bordtennis på jobben, dart, biljard og bordfotball, med 8 til 30 spillere.

Nettsiden elorankings.com skal forklare ting folk faktisk søker etter, og vise at appen finnes. Sidene er:
- forsiden
- ELO-siden: hva ELO-rating er, med figurer, K-faktor, en kalkulator, historien bak og spørsmål og svar
- rankinglista: et gratis verktøy i nettleseren som regner ELO for en liten gruppe
- fire idrettssider: bordtennis, bordfotball, dart og biljard`

const FRAMES = `RAMMER SOM IKKE SKAL ENDRES
- ELO skrives med store bokstaver, som i appen.
- Ordene under "Faste ord fra appen" øverst i hver fil. Idrettsnavnene står for seg: der kan nettsiden bruke navnet folk søker etter.
- Plassholdere i klammer, som {name} og {count}, og alle tall og formler.
- Ingen tankestrek i teksten, verken lang eller kort. Vi bruker punktum, komma, kolon eller parentes.
- Titler: høyst 50 tegn (forsiden 65). Beskrivelser: høyst 160 tegn. Det store ordet i overskriften (headline.big) må være kort. Tekstene under leaderboard.ui er knapper og ledetekster og må være korte.
- Ingen reklamespråk, og appen skal ikke gjøres større enn den er.
Hvis du mener en av rammene gjør teksten dårligere, så si det og forklar hvorfor. Jeg vil heller ha en begrunnet innvending enn at du følger regelen stille.`

const FORMAT = `FORMAT PÅ SVARET
- Lever HELE svaret i én ren kodeblokk (mellom \`\`\` og \`\`\`), også vurderinger og diskusjon. Da kan jeg kopiere hele svaret som ren tekst.
- Ikke bruk tankestrek i svaret ditt, verken lang eller kort. Bruk komma, punktum, kolon eller parentes. Vanlig bindestrek er greit.
- Skriv vurderingene på naturlig norsk, uten typiske AI-fraser som "Det er verdt å merke seg at" eller "Avslutningsvis".`

const PROMPT_A = `Du skal være kritisk redaktør for nettsiden til appen ELO Rankings. Jeg vil ha en ærlig gjennomgang, ikke ros.

${ABOUT}

VEDLEGGENE
01-norsk.txt og 02-engelsk.txt inneholder all teksten på sidene, én tekst per nøkkel. Norsk er originalen, og engelsk er skrevet etter den. Øverst i hver fil står det hva nøklene betyr og hvilke ord som er faste fordi de står i appen.

HVA JEG VIL HA
Les teksten slik en kritisk redaktør med språket som morsmål ville gjort. Fire ting:

1. Språket. Det skal ikke høres ut som en AI eller en oversetter har skrevet det. Pek på setninger som er stive, oppstyltede eller for lange, og på ord folk ikke bruker. Pek på typiske AI-trekk: oppramsinger på tre, tomme fyllsetninger, "ikke bare X, men også Y", overganger som ikke sier noe.
2. Innholdet. Teksten skal være informativ og lett å lese. Hvor lærer leseren for lite? Hvor står det samme to ganger? Hvor er noe uklart, upresist eller feil? Hva ville en som søker etter dette savnet?
3. Søk. Titler, beskrivelser, overskrifter og spørsmålene i spørsmål og svar bør bruke ordene folk faktisk skriver i Google. Si fra hvor et vanligere søkeord finnes, og hvor en tittel eller beskrivelse er lite fristende å trykke på. Du har ikke søketall. Skriv derfor tydelig når noe er en antakelse, og ikke finn på tall.
4. Rene feil: grammatikk, tegnsetting, ord som brukes ulikt fra side til side, og steder der norsk og engelsk sier forskjellige ting.

${FRAMES}

SLIK SVARER DU
Ta ett språk per svar. Begynn med norsk. Når jeg skriver "neste", tar du engelsk. Les hele fila for språket før du svarer, ikke bare utdrag.

HELHET
Fem til ti setninger om hvordan teksten leses: hva som er best, og hva som er svakest.

SØK
Gå gjennom tittel og beskrivelse for hver side (forsiden, ELO-siden, rankinglista og de fire idrettssidene). Si om du ville endret dem, og gi forslag som holder lengdene.

ENDRINGER
Stedene du ville endret, viktigst først. For hvert sted:
nøkkel: nøkkelen i klammer fra fila
nå: teksten slik den står
forslag: din tekst
hvorfor: hva som er galt i dag, hvorfor forslaget er bedre, og hva som eventuelt går tapt
Ta med alt du mener bør endres, men ikke foreslå endringer bare for å endre. Si heller fra når noe er godt nok.

INNHOLD SOM MANGLER ELLER BØR UT
Det du mener sidene burde hatt med, eller kunne klart seg uten. Bare det som betyr noe for leseren eller for søk.

SPØRSMÅL OG INNVENDINGER
Ting du er usikker på, steder du er uenig i rammene, og alternativer jeg bør vurdere.

${FORMAT}
`

const PROMPT_B = `Du skal være kritisk redaktør for nettsiden til appen ELO Rankings, på flere språk. Jeg vil ha en ærlig gjennomgang, ikke ros. Jeg leser ikke disse språkene selv, så jeg er avhengig av at du sier fra om alt som ikke holder.

${ABOUT}

VEDLEGGENE
02-engelsk.txt er referansen: den viser hva teksten skal si. De andre filene er den samme teksten på hvert sitt språk, én tekst per nøkkel. Øverst i hver fil står det hva nøklene betyr, hvilken variant av språket som er brukt, og hvilke ord som er faste fordi de står i appen. Nederst i noen av filene står det en liste over steder oversetteren var usikker på. Se spesielt på dem.

HVA JEG VIL HA
Les hvert språk slik en kritisk redaktør med det språket som morsmål ville gjort, en som bor i landet. Fire ting:

1. Språket. Det skal ikke merkes at teksten er oversatt, og den skal ikke høres ut som en AI har skrevet den. Pek på setninger som er stive, ordrette eller for lange, på ord folk ikke bruker, og på typiske AI-trekk: oppramsinger på tre, tomme fyllsetninger, "ikke bare X, men også Y".
2. Lesbarhet. Teksten skal være informativ og lett å lese for en vanlig person som spiller bordtennis på jobben. Hvor er noe uklart, tungt eller upresist?
3. Søk. Titler, beskrivelser, overskrifter og spørsmålene i spørsmål og svar bør bruke ordene folk i landet faktisk skriver i Google. Det gjelder særlig hva idrettene heter til daglig, og hva folk kaller en rangering, en rankingliste og en kalkulator. Si fra hvor et vanligere søkeord finnes. Du har ikke søketall. Skriv derfor tydelig når noe er en antakelse, og ikke finn på tall.
4. Rene feil: grammatikk, bøyning, tegnsetting, ord som brukes ulikt fra side til side, og steder der teksten sier noe annet enn den engelske referansen.

${FRAMES}

SLIK SVARER DU
Ta ett språk per svar, i den rekkefølgen filene er nummerert (hopp over 02-engelsk.txt, som bare er referanse). Når jeg skriver "neste", tar du neste språk. Les hele fila for språket før du svarer, ikke bare utdrag. Skriv vurderingene på norsk og forslagene på språket det gjelder.

SPRÅK
Hvilket språk svaret gjelder.

HELHET
Fem til ti setninger om hvordan teksten leses for en som har språket som morsmål: hva som er best, og hva som er svakest. Si rett ut om den virker oversatt.

SØK
Gå gjennom tittel og beskrivelse for hver side (forsiden, ELO-siden, rankinglista og de fire idrettssidene). Si om du ville endret dem, og gi forslag som holder lengdene.

ENDRINGER
Stedene du ville endret, viktigst først. For hvert sted:
nøkkel: nøkkelen i klammer fra fila
nå: teksten slik den står
forslag: din tekst, på språket det gjelder
betyr: forslaget oversatt til norsk
hvorfor: hva som er galt i dag, hvorfor forslaget er bedre, og hva som eventuelt går tapt
Ta med alt du mener bør endres, men ikke foreslå endringer bare for å endre. Si heller fra når noe er godt nok.

ORDVALG
De faste ordene og idrettsnavnene: er det noen av dem folk i landet ikke ville brukt? Hva sier de i stedet?

SPØRSMÅL OG INNVENDINGER
Ting du er usikker på, steder du er uenig i rammene, og alternativer jeg bør vurdere.

${FORMAT}
`

// ---------------------------------------------------------------------------
// Skriv filene: én mappe per samtale
// ---------------------------------------------------------------------------

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
writeFileSync(join(OUT, 'prompt-A-norsk-og-engelsk.txt'), PROMPT_A, 'utf8')
writeFileSync(join(OUT, 'prompt-B-andre-sprak.txt'), PROMPT_B, 'utf8')

const overview = []
TALKS.forEach((talk, i) => {
  const dir = join(OUT, `samtale-${i + 1}`)
  mkdirSync(dir, { recursive: true })
  // Engelsk er referansen i samtalene om de andre språkene
  const codes = talk.prompt === 'B' ? ['en', ...talk.langs] : talk.langs
  const written = []
  for (const code of codes) {
    const file = files.get(code)
    if (!file) continue
    writeFileSync(join(dir, file.fileName), file.text, 'utf8')
    written.push(file.fileName)
  }
  const kb = Math.round(written.reduce((sum, name) => sum + Buffer.byteLength(files.get(codes[written.indexOf(name)])?.text ?? '', 'utf8'), 0) / 1024)
  overview.push({ talk: i + 1, prompt: talk.prompt, files: written, kb })
  console.log(`samtale-${i + 1}: prompt ${talk.prompt}, ${written.length} filer, ${kb} kB: ${written.join(', ')}`)
})
writeFileSync(join(OUT, 'oversikt.json'), JSON.stringify(overview, null, 2), 'utf8')
for (const [code, file] of files) console.log(`${code}: ${file.count} tekster`)
