import QRCode from 'qrcode'
import { APP_STORE_URL, PLAY_STORE_URL, SITE_URL } from '@/app/site/config'

const BUTTON =
  'flex flex-1 sm:flex-none items-center justify-center gap-2.5 rounded-xl py-3.5 px-6 text-base font-semibold text-white whitespace-nowrap transition hover:brightness-125'
const BUTTON_STYLE = {
  background: 'rgba(184,90,255,0.16)',
  border: '1px solid rgba(184,90,255,0.35)',
}

/** Knappene til App Store og Google Play. Navnene er like på alle språk. */
export function StoreButtons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={APP_STORE_URL} className={BUTTON} style={BUTTON_STYLE}>
        <AppleIcon /> App Store
      </a>
      <a href={PLAY_STORE_URL} className={BUTTON} style={BUTTON_STYLE}>
        <PlayIcon /> Google Play
      </a>
    </div>
  )
}

/**
 * QR-kode til /get, som sender telefonen til riktig butikk. Vises bare på brede
 * skjermer: på telefonen trykker man på knappene.
 */
export async function DownloadQr({ label, className = '' }: { label: string; className?: string }) {
  const svg = await QRCode.toString(`${SITE_URL}/get`, {
    type: 'svg',
    width: 112,
    margin: 0,
    color: { dark: '#E3C8FF', light: '#00000000' },
  })
  return (
    <div className={`hidden md:flex flex-col items-center gap-2 ${className}`}>
      <div
        className="rounded-xl p-3.5"
        style={{ background: 'rgba(184,90,255,0.07)', border: '1px solid rgba(184,90,255,0.18)' }}
        role="img"
        aria-label={label}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <p className="text-xs text-muted">{label}</p>
    </div>
  )
}

function AppleIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.25-.84-.76-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
    </svg>
  )
}
