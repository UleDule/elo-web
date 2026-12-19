import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import QRCode from 'qrcode'
import { getClaim, formatGameType } from './lib'
import { getDictionary } from '@/app/i18n'
import { InviteShell } from '@/app/invite/InviteShell'
import { InviteTitle } from '@/app/invite/InviteTitle'
import { StoreLinks } from '@/app/invite/StoreLinks'
import { AppLinkButton } from '@/app/invite/AppLinkButton'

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
  const claim = await getClaim(code)
  if (!claim) return { title: 'ELO Rankings' }

  const { lang, t } = await getDictionary(searchLang)
  const title = `${t.claim.takeSpot}: ${claim.guest_name} (${claim.list_name})`
  const description = `${claim.guest_elo} ELO · ${claim.guest_total_games} ${t.claim.matchesLabel(claim.guest_total_games)}`
  const url = `https://elorankings.com/claim/${code}?lang=${lang}`
  // OG-bildet bruker språk i path (ikke query) fordi Next.js'
  // opengraph-image.tsx-spesialfil ikke videresender searchParams til
  // renderen — bildet ble alltid rendret på engelsk. Med språk i path-
  // segmentet kommer det inn via params og fungerer pålitelig.
  const ogImageUrl = `https://elorankings.com/claim/${code}/og/${lang}`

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

// --- page ---

export default async function ClaimPage({ params, searchParams }: Props) {
  const { code } = await params
  const { lang: searchLang } = await searchParams
  const claim = await getClaim(code)
  if (!claim) notFound()

  const { lang, t } = await getDictionary(searchLang)
  const claimUrl = `https://elorankings.com/claim/${code}`

  const qrSvg = await QRCode.toString(claimUrl, {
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
          <p className="inv-eyebrow">{t.claim.youAreInvited}</p>
          <InviteTitle name={claim.list_name} lang={lang} />
          <p className="inv-meta mt-3">
            {t.claim.spotAs}{' '}
            <span className="text-white font-semibold">{claim.guest_name}</span>{' '}
            &middot; {formatGameType(claim.game_type, t.sports)}
          </p>
        </div>

        <div className="max-w-3xl mx-auto mt-8 flex flex-col gap-5">
          {/* Tallene som følger med plassen. flex-1 på hver halvdel gjør at de tar
              nøyaktig 50% hver og sentreres i sin egen halvdel, også når
              merkelappene er ulike lange (ELO ved siden av «Kamper spilt»). */}
          <div className="inv-card p-6 flex items-center gap-4">
            <div className="flex-1 flex justify-center">
              <Stat label={t.claim.eloLabel} value={claim.guest_elo.toString()} />
            </div>
            <div className="inv-divider" />
            <div className="flex-1 flex justify-center">
              <Stat
                label={t.claim.matchesPlayedLabel(claim.guest_total_games)}
                value={claim.guest_total_games.toString()}
              />
            </div>
          </div>

          {/* Forklaringen. Ingen avatar her, fordi gjestespillere alltid mangler
              bilde og initial-avataren bare ville dyttet knappen lenger ned. */}
          <div className="inv-card p-5 sm:p-6 text-center">
            <p className="text-base text-white/85 mb-2">
              {t.claim.takeSpot}:{' '}
              <strong className="text-white">{claim.guest_name}</strong>
            </p>
            <p className="inv-note max-w-md mx-auto">{t.claim.takeSpotExplainer}</p>
          </div>

          {/* Telefon og nettbrett: knappen som åpner appen */}
          <div className="lg:hidden">
            <AppLinkButton
              kind="claim"
              code={code}
              label={t.claim.claimButton}
              storeNote={t.dontHaveApp}
              browserHint={t.openInBrowserHint}
              noteClassName="text-center"
            />
          </div>

          {/* Brede skjermer: QR-koden og butikkene side om side */}
          <div className="hidden lg:flex gap-5">
            <div className="inv-card flex-1 p-6 flex flex-col items-center text-center">
              <h2 className="inv-card-title">{t.claim.scanToClaim}</h2>
              <div
                className="inv-qr mt-4"
                role="img"
                aria-label={t.claim.scanToClaim}
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
            </div>

            <div className="inv-card flex-1 p-6 flex flex-col justify-center text-center">
              <p className="inv-meta">
                {t.claim.downloadAppToClaim}{' '}
                <strong className="text-white">{claim.list_name}</strong>
              </p>
              <StoreLinks className="mt-5" />
            </div>
          </div>
        </div>
      </main>
    </InviteShell>
  )
}

// --- sub-components ---

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="inv-stat-value">{value}</span>
      <span className="inv-stat-label">{label}</span>
    </div>
  )
}
