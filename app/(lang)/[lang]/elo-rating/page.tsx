import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { localeByPath } from '@/app/site/config'
import { CONTENT_LOCALES, contentFor } from '@/app/site/content'
import { EloPage } from '@/app/site/pages/EloPage'
import { pageMetadata, withBrand } from '@/app/site/seo'

type Props = { params: Promise<{ lang: string }> }

// Finnes bare på språkene som har tekst i app/site/content. Andre språk gir 404.
export const dynamicParams = false

export function generateStaticParams() {
  return CONTENT_LOCALES.filter((l) => l.path !== '').map((l) => ({ lang: l.path }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = localeByPath((await params).lang)
  const content = locale && contentFor(locale.lang)
  if (!locale || !content) return {}
  return pageMetadata({
    locale,
    page: 'elo-rating',
    title: withBrand(content.elo.meta.title),
    description: content.elo.meta.description,
  })
}

export default async function Page({ params }: Props) {
  const locale = localeByPath((await params).lang)
  if (!locale) notFound()
  return <EloPage locale={locale} />
}
