// Ordrekkefølge for arabisk tekst i bildene Satori tegner (delingsbildene).
//
// Satori former bokstavene i hvert ord riktig, men legger alltid ordene fra venstre mot
// høyre. En arabisk setning blir da stående baklengs: det første ordet havner til venstre,
// der leseren slutter. Funksjonen her bytter om på ordene på forhånd, så de står riktig
// når Satori har lagt dem ut. Latinske ord og tall inne i teksten beholder sin egen
// rekkefølge, slik de gjør i vanlig arabisk tekst.

// Hebraisk og arabisk skrift, med presentasjonsformene
const RTL_RANGES: readonly (readonly [number, number])[] = [
  [0x0590, 0x08ff],
  [0xfb1d, 0xfdff],
  [0xfe70, 0xfefc],
]
// Bygget fra tekst, så TypeScript ikke krever et nyere mål for \p{...}
const LETTER_OR_DIGIT = new RegExp('[\\p{L}\\p{N}]', 'u')
const LETTER = new RegExp('\\p{L}', 'u')

function isRtlChar(ch: string): boolean {
  const point = ch.codePointAt(0)!
  return RTL_RANGES.some(([from, to]) => point >= from && point <= to)
}

type Direction = 'rtl' | 'ltr' | 'neutral'

function directionOf(word: string): Direction {
  let ltr = false
  for (const ch of word) {
    if (isRtlChar(ch)) return 'rtl'
    if (LETTER_OR_DIGIT.test(ch)) ltr = true
  }
  return ltr ? 'ltr' : 'neutral'
}

/** Om teksten leses fra høyre: avgjøres av den første bokstaven, som dir="auto" i nettleseren. */
export function startsRtl(text: string): boolean {
  for (const ch of text) {
    if (isRtlChar(ch)) return true
    if (LETTER.test(ch)) return false
  }
  return false
}

/**
 * Ordene i rekkefølgen de skal stå fra venstre mot høyre på én linje.
 * rtl sier hvilken vei avsnittet leses. Tekst uten arabiske ord kommer uendret tilbake.
 */
export function visualOrder(text: string, rtl: boolean): string {
  const words = text.split(/\s+/).filter(Boolean)
  const directions = words.map(directionOf)
  if (!directions.includes('rtl')) return text

  // Skilletegn og symboler følger ordene rundt seg når de står mellom to ord som leses
  // samme vei, ellers avsnittets retning
  const base: Direction = rtl ? 'rtl' : 'ltr'
  const strong = (from: number, step: number): Direction => {
    for (let i = from; i >= 0 && i < words.length; i += step) {
      if (directions[i] !== 'neutral') return directions[i]
    }
    return base
  }
  const resolved = directions.map((direction, i) => {
    if (direction !== 'neutral') return direction
    const before = strong(i - 1, -1)
    return before === strong(i + 1, 1) ? before : base
  })

  // Sammenhengende ord som leses samme vei er én gruppe. Gruppene står i avsnittets
  // retning, og ordene i en gruppe i gruppens egen retning.
  const runs: { direction: Direction; words: string[] }[] = []
  words.forEach((word, i) => {
    const last = runs[runs.length - 1]
    if (last && last.direction === resolved[i]) last.words.push(word)
    else runs.push({ direction: resolved[i], words: [word] })
  })
  const ordered = rtl ? [...runs].reverse() : runs
  return ordered
    .map((run) => (run.direction === 'rtl' ? [...run.words].reverse() : run.words).join(' '))
    .join(' ')
}
