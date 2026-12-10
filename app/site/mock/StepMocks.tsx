/* eslint-disable @next/next/no-img-element -- små, ferdig pakkede bilder */
import QRCode from 'qrcode'
import { SITE_URL, type SportSlug } from '@/app/site/config'
import { doubles, formatChange, singles } from '@/app/site/elo'
import { SPORT_CAST, appStrings, type AppStrings, type DemoPlayer } from './data'
import { poppins } from './fonts'
import { CheckIcon, CloudIcon, ShareIcon } from './icons'

// De tre stegene på en idrettsside, tegnet som appens egne dialoger: nytt scoreboard,
// invitasjon med QR-kode og registrering av en kamp. Navn, idrett og spillere er
// idrettens egne (data.ts), og endringen i kampen regnes ut med elo.ts.

const K = 32

/** Idretten der eksempelet er doubles: bordfotball spilles helst to mot to */
const DOUBLES_SPORT: SportSlug = 'foosball'

export type Step = 'create' | 'invite' | 'match'

export function StepMock({ step, sport, lang }: { step: Step; sport: SportSlug; lang: string }) {
  const t = appStrings(lang)
  return (
    <div className={`mock ${poppins.variable}`} aria-hidden="true">
      <div className="mock-ui">
        {step === 'create' && <CreateDialog t={t} sport={sport} />}
        {step === 'invite' && <InviteSheet t={t} sport={sport} />}
        {step === 'match' && <MatchCard t={t} sport={sport} />}
      </div>
    </div>
  )
}

function CreateDialog({ t, sport }: { t: AppStrings; sport: SportSlug }) {
  return (
    <div className="app-panel app-dialog">
      <div className="app-dialog-head">
        <CloudIcon />
        <span className="app-dialog-title">{t.newScoreboard}</span>
      </div>
      <div className="app-field" data-focus="true">
        <span className="app-field-label">
          <span>{t.scoreboardName}</span>
        </span>
        <span className="app-field-value">
          {t.listName[sport]}
          <span className="app-caret" />
        </span>
      </div>
      <div className="app-field">
        <span className="app-field-label">
          <span>{t.sportType}</span>
        </span>
        <span className="app-field-value">{t.sport[sport]}</span>
        <svg className="app-field-arrow" viewBox="0 0 24 24">
          <path d="M7 10l5 5 5-5z" />
        </svg>
      </div>
      <div className="app-toggle">
        <span className="app-toggle-label">{t.doubles}</span>
        <span className="app-toggle-state">{t.on}</span>
        <span className="app-switch" />
      </div>
      <div className="app-button">
        <span>{t.create}</span>
      </div>
    </div>
  )
}

async function InviteSheet({ t, sport }: { t: AppStrings; sport: SportSlug }) {
  // En ekte QR-kode. Den går til /get, som sender telefonen til riktig butikk.
  const qr = await QRCode.toString(`${SITE_URL}/get`, {
    type: 'svg',
    margin: 0,
    color: { dark: '#181622', light: '#ffffff' },
  })
  return (
    <div className="app-panel app-sheet">
      <span className="app-sheet-handle" />
      <div className="app-sheet-title-box">
        <span className="app-sheet-title">{t.inviteTo.replace('{name}', t.listName[sport])}</span>
      </div>
      <div className="app-qr" dangerouslySetInnerHTML={{ __html: qr }} />
      <div className="app-sheet-note">
        <span>{t.scanToJoin}</span>
      </div>
      <div className="app-button">
        <ShareIcon />
        <span>{t.sendInvitation}</span>
      </div>
    </div>
  )
}

function MatchCard({ t, sport }: { t: AppStrings; sport: SportSlug }) {
  const cast = SPORT_CAST[sport]
  const two = sport === DOUBLES_SPORT
  // Utfordrerne vinner: nummer 2 slår nummer 1, eller i doubles 2 og 4 mot 1 og 3
  const winners = two ? [cast[1], cast[3]] : [cast[1]]
  const losers = two ? [cast[0], cast[2]] : [cast[0]]
  const change = two
    ? doubles(winners[0].elo, winners[1].elo, losers[0].elo, losers[1].elo, K, 'a')
    : singles(winners[0].elo, losers[0].elo, K, 'a')

  return (
    <div className="app-panel app-match">
      <div className="app-match-bar">
        <span className="app-match-title">{t.registerMatch}</span>
      </div>
      <div className="app-seg">
        <span data-on={!two}>
          <b>{t.singles}</b>
        </span>
        <span data-on={two}>
          <b>{t.doubles}</b>
        </span>
      </div>
      <div className="app-match-q">
        <span>{t.whoWon}</span>
      </div>
      <div className="app-duel">
        <Side players={winners} change={change.changeA} winner />
        <img className="app-duel-vs" src="/demo/vs.webp" alt="" loading="lazy" />
        <Side players={losers} change={change.changeB} />
      </div>
    </div>
  )
}

function Side({ players, change, winner = false }: { players: DemoPlayer[]; change: number; winner?: boolean }) {
  const two = players.length > 1
  const delta = (
    <span className="app-delta" data-up={change >= 0}>
      <b dir="ltr">{formatChange(change)}</b>
    </span>
  )
  return (
    <div className={`app-side ${winner ? 'app-side-win' : ''}`}>
      {winner && (
        <>
          <span className="app-tap" />
          <span className="app-side-ring" />
          <span className="app-side-check">
            <CheckIcon />
          </span>
        </>
      )}
      <div className="app-faces" data-two={two}>
        {players.map((p) => (
          <img key={p.name} src={p.photo} alt="" loading="lazy" />
        ))}
      </div>
      {two ? (
        // Begge på laget får samme endring, på hver sin rating
        players.map((p) => (
          <div key={p.name} className="app-side-line">
            <span className="app-side-name">{p.name}</span>
            {delta}
          </div>
        ))
      ) : (
        <>
          <div className="app-side-line">
            <span className="app-side-name">{players[0].name}</span>
          </div>
          <div className="app-side-line">
            <span className="app-side-elo">{players[0].elo}</span>
            {delta}
          </div>
        </>
      )}
    </div>
  )
}
