import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SPORTS, isSportSlug, localeByPath } from '@/app/site/config'
import { CONTENT_LOCALES, contentFor } from '@/app/site/content'
import { SportPage } from '@/app/site/pages/SportPage'
import { pageMetadata, withBrand } from '@/app/site/seo'

type Props = { params: Promise<{ lang: string; sport: string }> }

// Bare idrettene i SPORTS, og bare på språkene som har tekst. Alt annet gir 404.
export const dynamicParams = false

export function generateStaticParams() {
  return CONTENT_LOCALES.filter((l) => l.path !== '').flatMap((l) =>
    SPORTS.map((s) => ({ lang: l.path, sport: s.slug })),
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, sport } = await params
  const locale = localeByPath(lang)
  const content = locale && contentFor(locale.lang)
  if (!locale || !content || !isSportSlug(sport)) return {}
  const t = content.sports.pages[sport]
  return pageMetadata({ locale, page: sport, title: withBrand(t.meta.title), description: t.meta.description })
}

export default async function Page({ params }: Props) {
  const { lang, sport } = await params
  const locale = localeByPath(lang)
  if (!locale || !isSportSlug(sport)) notFound()
  return <SportPage locale={locale} sport={sport} />
}
