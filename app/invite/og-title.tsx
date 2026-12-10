import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { LangCode } from '@/app/i18n/types'
import { startsRtl, visualOrder } from '@/app/og/bidi'
import { localeByLang } from '@/app/site/config'
import { TITLE_FROM, TITLE_TO, layoutTitle, titleFace, titleText, type DisplayFace } from './title'

// Navnet på scoreboardet i delingsbildene (join og claim), som på invitasjonssiden:
// overskriftsskriften fra butikkbildene og overgangen mellom to farger i fargeflyten.
// Resten av teksten i bildet står i samme skrift som før.

type OgFont = { name: string; data: Buffer; weight: 400 | 700; style: 'normal' }
type FontFile = { file: FontFileName; name: string; weight: 400 | 700 }

// Hver fil står med hele stien skrevet ut. Da ser byggingen hvilke filer bildene trenger
// og tar dem med til serveren. Med filnavnet i en variabel er det ikke sikkert at den gjør det.
const FILES = {
  'Geist-Regular.ttf': () => readFile(join(process.cwd(), 'public', 'fonts', 'Geist-Regular.ttf')),
  'BebasNeue-Regular.ttf': () => readFile(join(process.cwd(), 'public', 'fonts', 'BebasNeue-Regular.ttf')),
  'Oswald-Bold.ttf': () => readFile(join(process.cwd(), 'public', 'fonts', 'Oswald-Bold.ttf')),
  'Cairo-Bold.ttf': () => readFile(join(process.cwd(), 'public', 'fonts', 'Cairo-Bold.ttf')),
  'NotoSansJP-Bold.ttf': () => readFile(join(process.cwd(), 'public', 'fonts', 'NotoSansJP-Bold.ttf')),
  'NotoSansKR-Bold.ttf': () => readFile(join(process.cwd(), 'public', 'fonts', 'NotoSansKR-Bold.ttf')),
}
type FontFileName = keyof typeof FILES
const load = (file: FontFileName) => FILES[file]()

// Skriften til resten av teksten. Arabisk, japansk og koreansk trenger en skrift som har
// tegnene (Satori, som tegner bildet, har ingen systemskrifter). De andre språkene bruker
// Geist, skriften next/og selv tegner med. Den må oppgis her fordi next/og dropper sin
// egen skrift når bildet får andre skrifter, og da ville all tekst stått i overskriftsskriften.
// Statiske skriftfiler: Satori håndterer ikke variable skrifter pålitelig.
const BODY_FONTS: Partial<Record<LangCode, FontFile>> = {
  ar: { file: 'Cairo-Bold.ttf', name: 'Cairo', weight: 700 },
  ja: { file: 'NotoSansJP-Bold.ttf', name: 'NotoSansJP', weight: 700 },
  ko: { file: 'NotoSansKR-Bold.ttf', name: 'NotoSansKR', weight: 700 },
}
const DEFAULT_BODY: FontFile = { file: 'Geist-Regular.ttf', name: 'geist', weight: 400 }

// pad: hvor langt fargen må rekke over og under linjen (i deler av skriftstørrelsen) for at
// tegn over og under bokstavene skal bli med: Å og É, vietnamesiske aksenter, arabiske prikker
type Pad = readonly [top: number, bottom: number]
const TITLE_FONTS: Record<DisplayFace, FontFile & { lineHeight: number; pad: Pad }> = {
  bebas: { file: 'BebasNeue-Regular.ttf', name: 'Bebas Neue', weight: 400, lineHeight: 0.98, pad: [0.22, 0.12] },
  oswald: { file: 'Oswald-Bold.ttf', name: 'Oswald', weight: 700, lineHeight: 1.15, pad: [0.25, 0.2] },
  cairo: { file: 'Cairo-Bold.ttf', name: 'Cairo', weight: 700, lineHeight: 1.3, pad: [0.3, 0.5] },
}
const PLAIN_PAD: Pad = [0.15, 0.15]

export type OgTitle = {
  /** Skriftene bildet trenger, til ImageResponse. undefined: next/og bruker sin egen. */
  fonts: OgFont[] | undefined
  /** fontFamily for resten av teksten i bildet */
  bodyFamily: string
  lines: string[]
  /** Om linjene kan brytes videre (navn som ikke står i en overskriftsskrift) */
  wrap: boolean
  family: string | undefined
  size: number
  weight: number
  lineHeight: number
  pad: Pad
  /** Om siden leses fra høyre: da står linjene mot høyre i bildet */
  rtl: boolean
}

/**
 * Skriftene til delingsbildet og navnet lagt ut i boksen det har til rådighet.
 * plainSize er størrelsen for navn som ikke kan stå i en overskriftsskrift (japansk,
 * koreansk, blandet skrift). De tegnes som før, i skriften til resten av teksten.
 */
export async function ogTitle(
  name: string,
  lang: LangCode,
  box: { width: number; height: number; maxSize: number },
  plainSize: number,
): Promise<OgTitle> {
  const face = titleFace(name)
  const locale = localeByLang(lang)
  const text = titleText(name, face, locale.htmlLang)
  const rtl = locale.dir === 'rtl'
  // Satori legger ordene fra venstre mot høyre. Arabiske navn får ordene byttet om (se bidi.ts).
  const inOrder = (line: string) => visualOrder(line, startsRtl(name))
  const body = BODY_FONTS[lang]
  const bodyFamily = body ? `${body.name}, sans-serif` : 'sans-serif'

  if (face === 'plain') {
    return {
      fonts: body ? [{ ...fontOf(body), data: await load(body.file) }] : undefined,
      bodyFamily,
      lines: [inOrder(text)],
      wrap: true,
      family: undefined,
      size: plainSize,
      weight: 900,
      lineHeight: 1,
      pad: PLAIN_PAD,
      rtl,
    }
  }

  const title = TITLE_FONTS[face]
  // Skriften til resten av teksten står først: den brukes der ingen skrift er oppgitt
  const files = [body ?? DEFAULT_BODY, title].filter((font, i, all) => all.findIndex((f) => f.file === font.file) === i)
  const fonts = await Promise.all(files.map(async (font) => ({ ...fontOf(font), data: await load(font.file) })))
  const { lines, size } = layoutTitle(text, face, { ...box, lineHeight: title.lineHeight })
  return {
    fonts,
    bodyFamily,
    lines: lines.map(inOrder),
    wrap: false,
    family: `"${title.name}"`,
    size,
    weight: title.weight,
    lineHeight: title.lineHeight,
    pad: title.pad,
    rtl,
  }
}

function fontOf(font: FontFile): Omit<OgFont, 'data'> {
  return { name: font.name, weight: font.weight, style: 'normal' }
}

/** Navnet som element i bildet: én linje per rad, hver med fargeovergangen over sin egen bredde. */
export function ogTitleElement(title: OgTitle, marginBottom: number) {
  // Fargen fyller bare linjens egen flate. Flaten utvides (padding) og trekkes like langt
  // tilbake (margin), så tegn over og under bokstavene blir med uten at linjene flytter seg.
  const top = Math.round(title.size * title.pad[0])
  const bottom = Math.round(title.size * title.pad[1])
  const side = Math.round(title.size * 0.06)
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: title.rtl ? 'flex-end' : 'flex-start',
        marginBottom,
        // Uten egen skrift må feltet utelates helt: Satori tåler ikke fontFamily: undefined
        ...(title.family ? { fontFamily: title.family } : {}),
        fontSize: title.size,
        fontWeight: title.weight,
        lineHeight: title.lineHeight,
      }}
    >
      {title.lines.map((line, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            whiteSpace: title.wrap ? 'normal' : 'nowrap',
            padding: `${top}px ${side}px ${bottom}px`,
            margin: `${-top}px ${-side}px ${-bottom}px`,
            backgroundImage: `linear-gradient(90deg, ${TITLE_FROM} 0%, ${TITLE_TO} 100%)`,
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          {line}
        </div>
      ))}
    </div>
  )
}
