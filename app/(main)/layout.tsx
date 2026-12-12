import type { Metadata } from 'next'
import '../globals.css'
import { bebas, inter } from '@/app/fonts'
import { DEFAULT_LOCALE, SITE_NAME, SITE_URL } from '@/app/site/config'

// Rotoppsettet for alt som ligger på roten: de engelske innholdssidene og sidene
// som alltid har ligget her (join, claim, plakat, support, privacy, reset).
// Sidene på andre språk har sitt eget rotoppsett i app/(lang)/[lang]/layout.tsx,
// fordi <html lang> og skriveretning må følge språket.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description:
    'Create custom leaderboards for any game or competition with a fair ELO-based ranking system.',
  // Eierskap i Google Search Console (område https://elorankings.com/, HTML-tagg).
  // Må bli stående så lenge området skal være bekreftet.
  verification: {
    google: 'UEruBhKNI3q4Km037_w40Xq9S_F4Ba8nsGzGZDRYaMg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang={DEFAULT_LOCALE.htmlLang}
      data-display={DEFAULT_LOCALE.display}
      className={`${inter.variable} ${bebas.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
