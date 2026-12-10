import { AppleIcon, PlayIcon } from '@/app/site/components/StoreButtons'
import { APP_STORE_URL, PLAY_STORE_URL } from '@/app/site/config'

/**
 * De hvite butikknappene fra innholdssidene, under hverandre i full bredde.
 * Navnene er like på alle språk.
 */
export function StoreLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <a href={APP_STORE_URL} className="store-button">
        <AppleIcon /> App Store
      </a>
      <a href={PLAY_STORE_URL} className="store-button">
        <PlayIcon /> Google Play
      </a>
    </div>
  )
}
