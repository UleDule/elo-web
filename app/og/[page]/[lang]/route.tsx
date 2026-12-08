import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import {
  CONTENT_LOCALES_PATHS,
  ogHeadline,
  ogLocale,
} from './content'
import { LOCALES, SPORTS, type Locale } from '@/app/site/config'

// Open Graph-bildene til innholdssidene: /og/<side>/<språk>, der side er home,
// elo-rating eller en idrett, og språk er leddet i adressen (en for engelsk).
// Samme uttrykk som butikkbildene: liten hvit linje og ett stort farget ord.
// Bildene lages én gang når siden bygges.
//
// Satori (som tegner bildet) krever display: flex på alt med flere barn, støtter
// ikke fargeovergang i tekst, og trenger skriftene som TTF.

const SIZE = { width: 1200, height: 630 }

export const dynamicParams = false

export function generateStaticParams() {
  const params: { page: string; lang: string }[] = []
  for (const l of LOCALES) params.push({ page: 'home', lang: l.path === '' ? 'en' : l.path })
  for (const lang of CONTENT_LOCALES_PATHS) {
    params.push({ page: 'elo-rating', lang })
    for (const s of SPORTS) params.push({ page: s.slug, lang })
  }
  return params
}

// Skriften til overskriften, som i butikkbildene. Tallet er omtrent hvor bred en
// bokstav er i forhold til skriftstørrelsen, og brukes til å få lange ord til å passe.
const FONTS: Record<Locale['display'], { file: string; name: string; weight: 400 | 700; glyphWidth: number }> = {
  bebas: { file: 'BebasNeue-Regular.ttf', name: 'Bebas Neue', weight: 400, glyphWidth: 0.42 },
  oswald: { file: 'Oswald-Bold.ttf', name: 'Oswald', weight: 700, glyphWidth: 0.54 },
  cairo: { file: 'Cairo-Bold.ttf', name: 'Cairo', weight: 700, glyphWidth: 0.8 },
  jp: { file: 'NotoSansJP-Bold.ttf', name: 'NotoSansJP', weight: 700, glyphWidth: 1.02 },
  kr: { file: 'NotoSansKR-Bold.ttf', name: 'NotoSansKR', weight: 700, glyphWidth: 0.95 },
}

const TEXT_WIDTH = 690

function fit(text: string, max: number, glyphWidth: number): number {
  const longest = Math.max(...text.split(/\s+/).map((w) => w.length), 1)
  return Math.round(Math.min(max, TEXT_WIDTH / (longest * glyphWidth)))
}

export async function GET(_req: Request, { params }: { params: Promise<{ page: string; lang: string }> }) {
  const { page, lang } = await params
  const locale = ogLocale(lang)
  const headline = locale && ogHeadline(locale, page)
  if (!locale || !headline) return new Response('Not found', { status: 404 })

  const font = FONTS[locale.display]
  const [logo, fontData] = await Promise.all([
    readFile(join(process.cwd(), 'public', 'logo', 'trofe-512.png')),
    readFile(join(process.cwd(), 'public', 'fonts', font.file)),
  ])
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  const upper = (s: string) => s.toLocaleUpperCase(locale.htmlLang)
  const small = upper([headline.pre, headline.post].filter(Boolean).join(' '))
  const big = upper(headline.big)
  const rtl = locale.dir === 'rtl'
  const bigSize = fit(big, 210, font.glyphWidth)
  const smallSize = Math.min(fit(small, 84, font.glyphWidth * 0.5), Math.round(bigSize * 0.6), 84)
  // Den lille linjen står over det store ordet, bortsett fra når bildeoverskriften
  // har den etter (som "Chat with your crew").
  const smallFirst = headline.pre !== '' || headline.post === ''

  const smallLine = small ? (
    <div style={{ display: 'flex', fontSize: smallSize, color: '#ffffff', lineHeight: 1.1 }}>{small}</div>
  ) : null

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: rtl ? 'row-reverse' : 'row',
          alignItems: 'center',
          backgroundColor: '#1A0B33',
          backgroundImage: `radial-gradient(circle at ${rtl ? '75%' : '25%'} 45%, #4A1F8C 0%, #1A0B33 62%)`,
          color: '#ffffff',
          fontFamily: `"${font.name}"`,
          padding: '60px 70px',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" width={330} height={330} style={{ objectFit: 'contain', flexShrink: 0 }} />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: rtl ? 'flex-end' : 'flex-start',
            marginLeft: rtl ? 0 : 50,
            marginRight: rtl ? 50 : 0,
            flex: 1,
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 40,
              letterSpacing: 5,
              color: '#D9B3FF',
              marginBottom: 14,
            }}
          >
            ELO RANKINGS
          </div>
          {smallFirst && smallLine}
          <div
            style={{
              display: 'flex',
              fontSize: bigSize,
              lineHeight: locale.display === 'bebas' ? 0.98 : 1.15,
              color: '#C084FC',
              textAlign: rtl ? 'right' : 'left',
            }}
          >
            {big}
          </div>
          {!smallFirst && smallLine}
          <div
            style={{
              display: 'flex',
              marginTop: 28,
              padding: '14px 34px',
              borderRadius: 18,
              backgroundColor: '#B85AFF',
              color: '#ffffff',
              fontSize: 38,
              letterSpacing: 1,
            }}
          >
            elorankings.com
          </div>
        </div>
      </div>
    ),
    {
      ...SIZE,
      fonts: [{ name: font.name, data: fontData, weight: font.weight, style: 'normal' }],
    },
  )
}
