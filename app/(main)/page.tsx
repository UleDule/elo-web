import type { Metadata } from 'next'
import { DEFAULT_LOCALE } from '@/app/site/config'
import { HomePage } from '@/app/site/pages/HomePage'
import { homeMeta, pageMetadata } from '@/app/site/seo'

// Forsiden på engelsk. De andre språkene ligger i app/(lang)/[lang]/page.tsx og
// bruker samme komponent.
export const metadata: Metadata = pageMetadata({
  locale: DEFAULT_LOCALE,
  page: '',
  ...homeMeta(DEFAULT_LOCALE),
})

export default function Page() {
  return <HomePage locale={DEFAULT_LOCALE} />
}
