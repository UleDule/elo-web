import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { getClaim, formatGameType } from '../../lib'
import { en } from '@/app/i18n/dictionaries/en'
import { nb } from '@/app/i18n/dictionaries/nb'
import { de } from '@/app/i18n/dictionaries/de'
import { ru } from '@/app/i18n/dictionaries/ru'
import { pl } from '@/app/i18n/dictionaries/pl'
import { ar } from '@/app/i18n/dictionaries/ar'
import { fr } from '@/app/i18n/dictionaries/fr'
import { es } from '@/app/i18n/dictionaries/es'
import { tr } from '@/app/i18n/dictionaries/tr'
import { ja } from '@/app/i18n/dictionaries/ja'
import { ko } from '@/app/i18n/dictionaries/ko'
import { vi } from '@/app/i18n/dictionaries/vi'
import { uk } from '@/app/i18n/dictionaries/uk'
import { it } from '@/app/i18n/dictionaries/it'
import { pt } from '@/app/i18n/dictionaries/pt'
import { id } from '@/app/i18n/dictionaries/id'
import { sq } from '@/app/i18n/dictionaries/sq'
import { isSupportedLang } from '@/app/i18n/types'
import type { Dictionary, LangCode } from '@/app/i18n/types'
import { ogTitle, ogTitleElement } from '@/app/invite/og-title'
import { visualOrder } from '@/app/og/bidi'

const dicts: Record<LangCode, Dictionary> = { en, nb, de, ru, pl, ar, fr, es, tr, ja, ko, vi, uk, it, pt, id, sq }

const SIZE = { width: 1200, height: 630 }
const ICON_SIZE = 340

// Path-basert språk: /claim/[code]/og/[lang]. Se kommentar i join-versjonen
// for hvorfor vi bruker Route Handler i stedet for opengraph-image.tsx.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ code: string; lang: string }> },
) {
  const { code, lang: rawLang } = await params
  const lang: LangCode = isSupportedLang(rawLang) ? rawLang : 'en'
  const t = dicts[lang]

  const claim = await getClaim(code)
  const guestName = claim?.guest_name ?? 'Player'
  const listName = claim?.list_name ?? 'ELO Rankings'
  const elo = claim?.guest_elo ?? 1000
  const games = claim?.guest_total_games ?? 0
  const gameType = claim ? formatGameType(claim.game_type, t.sports) : ''

  const logoBuffer = await readFile(
    join(process.cwd(), 'public', 'logo', 'app-icon-512.png'),
  )
  const logoSrc = `data:image/png;base64,${logoBuffer.toString('base64')}`

  // Skriftene til bildet og navnet lagt ut i plassen det har (se og-title.tsx).
  const title = await ogTitle(listName, lang, { width: 640, height: 150, maxSize: 132 }, 88)
  // Arabisk leses fra høyre: bildet speilvendes, og ordene settes i riktig rekkefølge
  // (Satori legger dem alltid fra venstre mot høyre, se app/og/bidi.ts).
  const rtl = title.rtl

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: rtl ? 'row-reverse' : 'row',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1A0B33',
          backgroundImage: `radial-gradient(circle at ${rtl ? '70%' : '30%'} 50%, #4A1F8C 0%, #1A0B33 60%)`,
          color: 'white',
          fontFamily: title.bodyFamily,
          padding: '60px 80px',
        }}
      >
        {/* Appikonet som flis med avrundede hjørner, som i butikkene */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          alt="ELO Rankings"
          width={ICON_SIZE}
          height={ICON_SIZE}
          style={{
            borderRadius: Math.round(ICON_SIZE * 0.23),
            flexShrink: 0,
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            marginLeft: rtl ? 0 : 60,
            marginRight: rtl ? 60 : 0,
            ...(rtl ? { alignItems: 'flex-end' as const } : {}),
            flex: 1,
            minWidth: 0,
          }}
        >
          <div
            style={{
              fontSize: 38,
              fontWeight: 700,
              color: '#E5C8FF',
              letterSpacing: rtl ? 0 : 4,
              textTransform: 'uppercase',
              marginBottom: 18,
              display: 'flex',
            }}
          >
            {visualOrder(t.claim.youAreInvited, rtl)}
          </div>
          {ogTitleElement(title, 16)}
          <div
            style={{
              fontSize: 38,
              fontWeight: 500,
              color: '#C9BFDB',
              marginBottom: 30,
              display: 'flex',
            }}
          >
            {visualOrder(`${t.claim.spotAs} ${guestName}${gameType ? ` · ${gameType}` : ''}`, rtl)}
          </div>

          {claim && (
            <div
              style={{
                display: 'flex',
                flexDirection: rtl ? 'row-reverse' : 'row',
                gap: 24,
                marginBottom: 30,
              }}
            >
              <div
                style={{
                  padding: '14px 28px',
                  borderRadius: 16,
                  background: 'rgba(184,90,255,0.18)',
                  border: '1px solid rgba(184,90,255,0.45)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 44, fontWeight: 900, color: '#fff', display: 'flex' }}>
                  {elo}
                </span>
                <span
                  style={{
                    fontSize: 18,
                    color: '#C9BFDB',
                    letterSpacing: rtl ? 0 : 2,
                    textTransform: 'uppercase',
                    display: 'flex',
                    marginTop: 4,
                  }}
                >
                  {visualOrder(t.claim.eloLabel, rtl)}
                </span>
              </div>
              <div
                style={{
                  padding: '14px 28px',
                  borderRadius: 16,
                  background: 'rgba(184,90,255,0.18)',
                  border: '1px solid rgba(184,90,255,0.45)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 44, fontWeight: 900, color: '#fff', display: 'flex' }}>
                  {games}
                </span>
                <span
                  style={{
                    fontSize: 18,
                    color: '#C9BFDB',
                    letterSpacing: rtl ? 0 : 2,
                    textTransform: 'uppercase',
                    display: 'flex',
                    marginTop: 4,
                  }}
                >
                  {visualOrder(t.claim.matchesLabel(games), rtl)}
                </span>
              </div>
            </div>
          )}

          <div
            style={{
              padding: '20px 44px',
              borderRadius: 22,
              backgroundColor: '#B85AFF',
              color: '#ffffff',
              fontSize: 38,
              fontWeight: 800,
              display: 'flex',
              alignSelf: rtl ? 'flex-end' : 'flex-start',
            }}
          >
            ELO Rankings
          </div>
        </div>
      </div>
    ),
    {
      ...SIZE,
      fonts: title.fonts,
    },
  )
}
