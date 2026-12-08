import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LOCALES, localeByPath } from '@/app/site/config'
import { HomePage } from '@/app/site/pages/HomePage'
import { homeMeta, pageMetadata } from '@/app/site/seo'

type Props = { params: Promise<{ lang: string }> }

// Forsiden finnes på alle språkene. Engelsk ligger på roten, i app/(main)/page.tsx.
export const dynamicParams = false

export function generateStaticParams() {
  return LOCALES.filter((l) => l.path !== '').map((l) => ({ lang: l.path }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = localeByPath((await params).lang)
  if (!locale) return {}
  return pageMetadata({ locale, page: '', ...homeMeta(locale) })
}

export default async function Page({ params }: Props) {
  const locale = localeByPath((await params).lang)
  if (!locale) notFound()
  return <HomePage locale={locale} />
}
