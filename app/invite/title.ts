// Navnet på scoreboardet på invitasjonssidene og i delingsbildene.
//
// Navnet er skrevet av brukeren, i hvilken som helst skrift. Det tegnes i overskriftsskriften
// fra butikkbildene når skriften har alle tegnene i navnet: Bebas Neue for latinske navn,
// Oswald for kyrilliske og vietnamesiske, Cairo for arabiske. Andre navn (japansk, koreansk,
// blandet skrift) står i brødskriften, så et navn aldri tegnes halvt i én skrift og halvt i
// en annen. Emoji og symboler teller ikke med: de kommer uansett fra en annen skrift.
import { FLOW_TEXT, TONE_INDEX } from '../site/colors.ts'
import { TITLE_WIDTHS, type WidthRows } from './title-widths.generated.ts'

export type TitleFace = 'bebas' | 'oswald' | 'cairo' | 'plain'
export type DisplayFace = Exclude<TitleFace, 'plain'>
export type TitlePart = { text: string; emoji: boolean }

/** Fargene navnet går mellom, fra fargeflyten i butikkbildene */
export const TITLE_FROM = FLOW_TEXT[TONE_INDEX.lilac]
export const TITLE_TO = FLOW_TEXT[TONE_INDEX.lilac + 1]

function toMap(rows: WidthRows): Map<number, number> {
  const map = new Map<number, number>()
  for (const [start, widths] of rows) widths.forEach((width, i) => map.set(start + i, width))
  return map
}

/** Tegnene hver skrift har, med bredden i tusendeler av skriftstørrelsen */
const WIDTHS: Record<DisplayFace, Map<number, number>> = {
  bebas: toMap(TITLE_WIDTHS.bebas),
  oswald: toMap(TITLE_WIDTHS.oswald),
  cairo: toMap(TITLE_WIDTHS.cairo),
}

/** Så mye mindre de andre skriftene settes enn Bebas Neue, som i overskriftene på innholdssidene */
export const FACE_SCALE: Record<DisplayFace, number> = { bebas: 1, oswald: 0.78, cairo: 0.72 }

// Bygget fra tekst, så TypeScript ikke krever et nyere mål for \p{...}
const EMOJI_PRESENTATION = new RegExp('\\p{Emoji_Presentation}', 'u')
const SYMBOL = new RegExp('^\\p{S}$', 'u')
// Tegnet som ber om emojiutgaven av et tegn (U+FE0F), og rammen rundt talltaster (U+20E3)
const EMOJI_MARKS = [String.fromCodePoint(0xfe0f), String.fromCodePoint(0x20e3)]

function isEmoji(grapheme: string): boolean {
  return EMOJI_PRESENTATION.test(grapheme) || EMOJI_MARKS.some((mark) => grapheme.includes(mark))
}

const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

/** Navnet delt i tekst og emoji, i rekkefølgen de står. */
export function titleParts(name: string): TitlePart[] {
  const parts: TitlePart[] = []
  for (const { segment } of graphemes.segment(name.normalize('NFC'))) {
    const emoji = isEmoji(segment)
    const last = parts[parts.length - 1]
    if (last && last.emoji === emoji) last.text += segment
    else parts.push({ text: segment, emoji })
  }
  return parts
}

/** Skriften navnet tegnes i: den første som har alle tegnene i navnet. */
export function titleFace(name: string): TitleFace {
  const points: number[] = []
  for (const part of titleParts(name)) {
    if (part.emoji) continue
    for (const ch of part.text) if (!SYMBOL.test(ch)) points.push(ch.codePointAt(0)!)
  }
  const has = (face: DisplayFace) => points.every((point) => WIDTHS[face].has(point))
  if (has('bebas')) return 'bebas'
  if (has('oswald')) return 'oswald'
  if (points.some((point) => point >= 0x600 && point <= 0x6ff) && has('cairo')) return 'cairo'
  return 'plain'
}

/** Navnet slik det tegnes: store bokstaver i overskriftsskriftene, som i butikkbildene. */
export function titleText(name: string, face: TitleFace, htmlLang: string): string {
  const text = name.normalize('NFC').trim()
  return face === 'plain' ? text : text.toLocaleUpperCase(htmlLang)
}

/** Bredden av teksten i skriften, i deler av skriftstørrelsen. Emoji og ukjente tegn regnes som brede. */
export function titleWidth(text: string, face: DisplayFace): number {
  let width = 0
  for (const part of titleParts(text)) {
    if (part.emoji) {
      width += Array.from(graphemes.segment(part.text)).length * 1000
      continue
    }
    for (const ch of part.text) width += WIDTHS[face].get(ch.codePointAt(0)!) ?? 1000
  }
  return width / 1000
}

/**
 * Hvor mye navnet forstørres eller krympes på siden. Korte navn står større, og lange
 * krympes så de ikke tar mer enn et par linjer. Tallet ganges med skriftstørrelsen i invite.css.
 */
export function titleFit(name: string, face: TitleFace, htmlLang: string): number {
  if (face === 'plain') {
    const length = Array.from(graphemes.segment(name.trim())).length
    return length <= 14 ? 1 : length <= 28 ? 0.88 : 0.76
  }
  // Bredden målt i skriftstørrelsen til Bebas Neue, så tersklene betyr det samme i alle skriftene.
  // På en telefon er det plass til FITS_ONE_LINE på én linje (se størrelsen i invite.css).
  const text = titleText(name, face, htmlLang)
  const width = titleWidth(text, face) * FACE_SCALE[face]
  const step = width <= 4.4 ? 1.2 : width <= FITS_ONE_LINE ? 1 : width <= 11 ? 0.85 : 0.72
  // Et langt ord uten mellomrom krympes til det får plass på én linje, ned til halv størrelse
  const longestWord = Math.max(...text.split(/\s+/).map((word) => titleWidth(word, face))) * FACE_SCALE[face]
  return Math.max(0.5, Math.min(step, round2(FITS_ONE_LINE / longestWord)))
}

const FITS_ONE_LINE = 6.6
const round2 = (n: number) => Math.round(n * 100) / 100

/**
 * Deler navnet på linjer til delingsbildet og finner skriftstørrelsen som får det til å passe
 * i boksen. Velger færrest mulig linjer: flere linjer brukes bare når det gir tydelig større skrift.
 */
export function layoutTitle(
  text: string,
  face: DisplayFace,
  box: { width: number; height: number; maxSize: number; lineHeight: number },
): { lines: string[]; size: number } {
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length === 0) return { lines: [text], size: box.maxSize }
  // Litt luft, siden bredden er regnet uten at bokstavparene er tilpasset hverandre
  const SLACK = 1.03
  let best = { lines: [words.join(' ')], size: 0 }
  for (let count = 1; count <= Math.min(3, words.length); count++) {
    const lines = splitLines(words, count, face)
    const widest = Math.max(...lines.map((line) => titleWidth(line, face)))
    const size = Math.min(box.maxSize, box.width / (widest * SLACK), box.height / (count * box.lineHeight))
    if (size > best.size * 1.08) best = { lines, size }
  }
  return { lines: best.lines, size: Math.floor(best.size) }
}

/** Ordene delt på et gitt antall linjer, slik at den bredeste linjen blir smalest mulig. */
function splitLines(words: string[], count: number, face: DisplayFace): string[] {
  if (count === 1) return [words.join(' ')]
  let best: string[] = []
  let bestWidth = Infinity
  const tryFrom = (start: number, left: number, lines: string[]) => {
    if (left === 1) {
      const all = [...lines, words.slice(start).join(' ')]
      const widest = Math.max(...all.map((line) => titleWidth(line, face)))
      if (widest < bestWidth) {
        bestWidth = widest
        best = all
      }
      return
    }
    for (let end = start + 1; end <= words.length - (left - 1); end++) {
      tryFrom(end, left - 1, [...lines, words.slice(start, end).join(' ')])
    }
  }
  tryFrom(0, count, [])
  return best
}
