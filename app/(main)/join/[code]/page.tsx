import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import QRCode from 'qrcode'
import { getScoreboard, getProfile, formatGameType } from './lib'
import { getDictionary } from '@/app/i18n'
import { InviteShell } from '@/app/invite/InviteShell'
import { InviteTitle } from '@/app/invite/InviteTitle'
import { StoreLinks } from '@/app/invite/StoreLinks'
import { AppLinkButton } from '@/app/invite/AppLinkButton'
import { RANK_COLORS } from '@/app/site/colors'

// --- metadata ---

type Props = {
  params: Promise<{ code: string }>
  searchParams: Promise<{ lang?: string }>
}

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { code } = await params
  const { lang: searchLang } = await searchParams
  const sb = await getScoreboard(code)
  if (!sb) return { title: 'ELO Rankings' }

  const { lang, t } = await getDictionary(searchLang)
  const title = t.join.joinHeadline(sb.name)
  const playerCount = sb.players.length
  const description = t.join.metaLine(formatGameType(sb.game_type, t.sports), playerCount)
  const url = `https://elorankings.com/join/${code}?lang=${lang}`
  // OG-bildet bruker språk i path (ikke query) fordi Next.js'
  // opengraph-image.tsx-spesialfil ikke videresender searchParams til
  // renderen — bildet ble alltid rendret på engelsk. Med språk i path-
  // segmentet kommer det inn via params og fungerer pålitelig.
  const ogImageUrl = `https://elorankings.com/join/${code}/og/${lang}`

  return {
    metadataBase: new URL('https://elorankings.com'),
    title,
    description,
    openGraph: {
      type: 'website',
      url,
      title,
      description,
      siteName: 'ELO Rankings',
      images: [{ url: ogImageUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  }
}

// --- constants ---

// Avatar-paletten — delt kontrakt med mobil-appen.
// Mobil-kilde: elo_rankings/lib/core/ui_components.dart (_avatarColors + _pickAvatarColor).
// Hvis du endrer denne listen eller rekkefølgen: oppdater mobil-filen ELLER brukere
// vil få forskjellig farge på mobil og web. Hash-funksjonen må også matche eksakt.
// 4D-suffiks = ~30% alpha (8-siffer hex). Lar kort-bakgrunnen skinne gjennom
// så fargene dempes og merges inn i det lilla interface-temaet. Samme alpha
// speiles i mobil-appen (Color(0x4DRRGGBB)).
//
// 8 farger jevnt fordelt rundt fargehjulet (~45° mellom hver) så hver slot
// er tydelig skillbar selv etter at kort-bakgrunnen skinner gjennom.
// Slot 0 er brand-lilla; resten er Tailwind-500 for konsistent metning.
const ACCENT_COLORS = [
  '#B85AFF4D', '#EC48994D', '#EF44444D', '#F973164D',
  '#EAB3084D', '#22C55E4D', '#06B6D44D', '#3B82F64D',
]

function pickColor(name: string) {
  let h = 0
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h)
  return ACCENT_COLORS[Math.abs(h) % ACCENT_COLORS.length]
}

// --- page ---

export default async function JoinPage({ params, searchParams }: Props) {
  const { code } = await params
  const { lang: searchLang } = await searchParams
  const sb = await getScoreboard(code)
  if (!sb) notFound()

  const { lang, t } = await getDictionary(searchLang)
  const joinUrl = `https://elorankings.com/join/${code}`

  const qrSvg = await QRCode.toString(joinUrl, {
    type: 'svg',
    width: 200,
    margin: 0,
    color: { dark: '#E3C8FF', light: '#00000000' },
  })

  return (
    <InviteShell lang={lang}>
      <main className="w-full flex-1 px-4 sm:px-6 pb-16">
        {/* Hva du er invitert til */}
        <div className="max-w-2xl mx-auto pt-5 sm:pt-9 text-center">
          <p className="inv-eyebrow">{t.join.youAreInvited}</p>
          <InviteTitle name={sb.name} lang={lang} />
          <p className="inv-meta mt-3">
            {t.join.metaLine(formatGameType(sb.game_type, t.sports), sb.players.length)}
          </p>

          {/* Telefon og nettbrett: knappen som åpner appen, over rankinglista */}
          <div className="lg:hidden max-w-md mx-auto mt-7">
            <AppLinkButton
              kind="join"
              code={code}
              label={t.join.joinButton}
              storeNote={t.dontHaveApp}
              browserHint={t.openInBrowserHint}
            />
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-8 lg:mt-10 flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Rankinglista, med radene slik de ser ut i appen */}
          <ol className="inv-list flex-1 min-w-0">
            {sb.players.map((player, i) => {
              const profile = getProfile(player)
              const name = profile?.display_name ?? player.guest_name ?? 'Guest'
              return (
                <li key={player.id} className="inv-row">
                  <RankNumber rank={i + 1} />
                  <span className="inv-name">{name}</span>
                  <span className="inv-elo">{player.elo}</span>
                  <AvatarSquare name={name} url={profile?.avatar_url} />
                </li>
              )
            })}
          </ol>

          {/* Brede skjermer: QR-koden er veien inn, butikkene ved siden av */}
          <aside className="hidden lg:flex w-80 shrink-0 sticky top-6 flex-col gap-5">
            <div className="inv-card p-6 flex flex-col items-center text-center">
              <h2 className="inv-card-title">{t.scanToJoin}</h2>
              <div
                className="inv-qr mt-4"
                role="img"
                aria-label={t.scanToJoin}
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
              <a
                href={`/join/${code}/poster`}
                className="inv-icon-button mt-4"
                title="Print QR poster"
                aria-label="Print QR poster"
              >
                <PrinterIcon />
              </a>
            </div>

            <div className="inv-card p-5 text-center">
              <p className="inv-meta">
                {t.join.downloadAppToJoin}{' '}
                <strong className="text-white">{sb.name}</strong>
              </p>
              <StoreLinks className="mt-4" />
            </div>
          </aside>
        </div>
      </main>
    </InviteShell>
  )
}

// --- sub-components ---

// Speiler mobilens _buildRankNumber (player_card.dart): stort, tungt tall med
// metallisk fyll istedenfor bakgrunnspille. Fargene er de samme som i telefonen på
// innholdssidene (RANK_COLORS): gull, sølv, bronse, og lilla fra fjerdeplass.
function RankNumber({ rank }: { rank: number }) {
  const [r1, r2, r3, r4] = RANK_COLORS[Math.min(rank, RANK_COLORS.length) - 1]
  return (
    <span
      className="inv-rank"
      style={{ '--r1': r1, '--r2': r2, '--r3': r3, '--r4': r4 } as React.CSSProperties}
    >
      {rank}
    </span>
  )
}

function AvatarSquare({ name, url }: { name: string; url?: string | null }) {
  if (url) {
    // eslint-disable-next-line @next/next/no-img-element -- brukerens eget bilde, fra lagringen
    return <img src={url} alt="" width={40} height={40} className="inv-avatar" />
  }
  return (
    <span className="inv-avatar" style={{ background: pickColor(name) }}>
      {name.charAt(0).toUpperCase()}
    </span>
  )
}

function PrinterIcon() {
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  )
}
