import Link from 'next/link'
import type { LangCode } from '@/app/i18n'
import LanguageSwitcher from '@/app/i18n/LanguageSwitcher'
import { AppIcon } from '@/app/site/components/Brand'
import { SITE_NAME, href, localeByLang } from '@/app/site/config'
import './invite.css'

/**
 * Rammen rundt invitasjonssidene (join og claim): scenen fra innholdssidene, appikonet
 * og navnet øverst (lenke til forsiden på samme språk) og språkvelgeren.
 * Rotoppsettet for sidene på roten har alltid lang="en", så språket settes her: da følger
 * blant annet store bokstaver i navnet reglene i språket (tyrkisk i blir İ).
 */
export function InviteShell({ lang, children }: { lang: LangCode; children: React.ReactNode }) {
  const locale = localeByLang(lang)
  return (
    <div className="invite min-h-screen flex flex-col" dir={locale.dir} lang={locale.htmlLang}>
      <header className="relative z-30 w-full px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 h-16 md:h-[4.5rem]">
          <Brand lang={lang} />
          <LanguageSwitcher current={lang} />
        </div>
      </header>
      {children}
    </div>
  )
}

/** Appikonet og navnet, som i toppen av innholdssidene. Lenker til forsiden. */
export function Brand({ lang }: { lang?: LangCode }) {
  return (
    <Link
      href={lang ? href(localeByLang(lang)) : '/'}
      prefetch={false}
      className="flex items-center gap-2.5 md:gap-3 shrink-0"
    >
      <AppIcon size={40} />
      <span className="text-lg md:text-[1.375rem] font-extrabold tracking-tight text-white">{SITE_NAME}</span>
    </Link>
  )
}
