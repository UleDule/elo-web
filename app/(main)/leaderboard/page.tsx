import type { Metadata } from 'next'
import { DEFAULT_LOCALE } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { LeaderboardPage } from '@/app/site/pages/LeaderboardPage'
import { pageMetadata, withBrand } from '@/app/site/seo'

const meta = contentFor(DEFAULT_LOCALE.lang)!.leaderboard.meta

export const metadata: Metadata = pageMetadata({
  locale: DEFAULT_LOCALE,
  page: 'leaderboard',
  title: withBrand(meta.title),
  description: meta.description,
})

export default function Page() {
  return <LeaderboardPage locale={DEFAULT_LOCALE} />
}
