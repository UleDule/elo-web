import type { Metadata } from 'next'
import { DEFAULT_LOCALE } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { EloPage } from '@/app/site/pages/EloPage'
import { pageMetadata, withBrand } from '@/app/site/seo'

const meta = contentFor(DEFAULT_LOCALE.lang)!.elo.meta

export const metadata: Metadata = pageMetadata({
  locale: DEFAULT_LOCALE,
  page: 'elo-rating',
  title: withBrand(meta.title),
  description: meta.description,
})

export default function Page() {
  return <EloPage locale={DEFAULT_LOCALE} />
}
