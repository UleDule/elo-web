import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import '../../globals.css'
import { fontClasses } from '@/app/fonts-intl'
import { SITE_NAME, SITE_URL, localeByPath } from '@/app/site/config'

// Rotoppsettet for innholdssidene på andre språk enn engelsk: /no, /de, /ar ...
// <html lang>, skriveretning og overskriftsskrift følger språket i adressen.
// Hver side under her sier selv hvilke språk den finnes på (generateStaticParams i
// page.tsx). Alt annet gir 404.
export const dynamicParams = false

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = localeByPath(lang)
  if (!locale) notFound()

  return (
    <html
      lang={locale.htmlLang}
      dir={locale.dir}
      data-display={locale.display}
      className={`${fontClasses(locale.display)} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
