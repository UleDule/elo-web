// Henter tekstene til de tegnede app-skjermene fra appens egne språkfiler, så knappene
// heter det samme på nettsiden som i appen, på alle språkene sidene finnes på.
//
// Skriver:  app/site/mock/strings.generated.ts
//
// Bruk:  node scripts/bygg-appstrenger.mjs <mappa lib/l10n i app-repoet>
//
// Språkene er dem som har innholdssider (filene i app/site/content). Navnene på
// eksempel-scoreboardene er ikke fra appen: de står i app/site/mock/data.ts.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const L10N = process.argv[2]
if (!L10N) {
  console.error('Bruk: node scripts/bygg-appstrenger.mjs <mappa lib/l10n i app-repoet>')
  process.exit(1)
}

// Feltet på nettsiden -> nøkkelen i appens språkfil
const KEYS = {
  newScoreboard: 'newOnlineScoreboard',
  scoreboardName: 'scoreboardName',
  sportType: 'sportTypeGame',
  singles: 'matchTypeSingles',
  doubles: 'matchTypeDoubles',
  on: 'on',
  create: 'createScoreboard',
  inviteTo: 'inviteTo',
  scanToJoin: 'scanToJoin',
  sendInvitation: 'sendInvitation',
  registerMatch: 'registerMatch',
  whoWon: 'whoWon',
}
// Idretten på nettsiden -> nøkkelen i appen og emojien appen viser etter navnet
const SPORTS = {
  'table-tennis': ['sportsTableTennis', 0x1f3d3],
  foosball: ['sportsFoosball', 0x26bd],
  darts: ['sportsDarts', 0x1f3af],
  pool: ['sportsBilliards', 0x1f3b1],
}

const contentDir = join(REPO, 'app', 'site', 'content')
const langs = readdirSync(contentDir)
  .filter((file) => /^[a-z]{2}\.ts$/.test(file))
  .map((file) => file.slice(0, 2))
  .sort((a, b) => (a === 'nb' ? -1 : b === 'nb' ? 1 : a === 'en' ? -1 : b === 'en' ? 1 : a.localeCompare(b)))

const quote = (text) => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
const out = [
  '// LAGET AV scripts/bygg-appstrenger.mjs. Ikke rediger for hånd.',
  '// Tekstene i de tegnede app-skjermene, hentet fra appens språkfiler (lib/l10n/app_<språk>.arb).',
  "import type { SportSlug } from '@/app/site/config'",
  '',
  'export type AppText = {',
  ...Object.keys(KEYS).map((field) => (field === 'inviteTo' ? '  /** {name} */\n  inviteTo: string' : `  ${field}: string`)),
  '  /** Idrettens navn i appen, med emojien appen bruker */',
  '  sport: Record<SportSlug, string>',
  '}',
  '',
  'export const APP_TEXT = {',
]

for (const lang of langs) {
  const arb = JSON.parse(readFileSync(join(L10N, `app_${lang}.arb`), 'utf8'))
  const content = (await import(pathToFileURL(join(contentDir, `${lang}.ts`)).href))[lang]
  const value = (key) => {
    if (typeof arb[key] !== 'string' || arb[key] === '') throw new Error(`${lang}: mangler ${key} i appens språkfil`)
    return arb[key]
  }
  out.push(`  ${lang}: {`)
  for (const [field, key] of Object.entries(KEYS)) {
    const text = field === 'inviteTo' ? value(key).replace('{listName}', '{name}') : value(key)
    if (field === 'inviteTo' && !text.includes('{name}')) throw new Error(`${lang}: inviteTo mangler {listName}`)
    out.push(`    ${field}: ${quote(text)},`)
  }
  const sports = Object.entries(SPORTS).map(([slug, [key, emoji]]) => {
    let name = value(key)
    // Appen har både biljard og pool. Skjermen viser den som heter det samme som siden.
    if (slug === 'pool') {
      const pageName = content.common.sportNames.pool.toLocaleLowerCase(lang)
      const pool = value('sportsPool')
      if (pool.toLocaleLowerCase(lang) === pageName) name = pool
    }
    return `${/^[a-z]+$/.test(slug) ? slug : quote(slug)}: ${quote(`${name} ${String.fromCodePoint(emoji)}`)}`
  })
  out.push(`    sport: { ${sports.join(', ')} },`)
  out.push('  },')
}
out.push('} satisfies Record<string, AppText>', '')

const target = join(REPO, 'app', 'site', 'mock', 'strings.generated.ts')
writeFileSync(target, out.join('\n'), 'utf8')
console.log(`${langs.length} språk: ${langs.join(', ')}`)
console.log('Skrev app/site/mock/strings.generated.ts')
