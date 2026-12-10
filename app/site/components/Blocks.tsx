import Link from 'next/link'
import { dictionaryFor } from '@/app/i18n'
import type { Locale } from '@/app/site/config'
import { contentFor } from '@/app/site/content'
import { HOME } from '@/app/site/content/home.generated'
import { AppIcon } from './Brand'
import { Headline, PlainHeadline } from './Headline'
import { Arrow } from './SportTiles'
import { DownloadQr, StoreButtons } from './StoreButtons'

/** Brødsmulesti øverst på ELO-siden og idrettssidene. Samme lenker som i JSON-LD. */
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-text/80">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                  <span aria-hidden="true" className="opacity-50">
                    /
                  </span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/** Spørsmål og svar som synlig tekst. Samme innhold som FAQPage i JSON-LD. */
export function FaqList({ heading, items }: { heading: string; items: { q: string; a: string }[] }) {
  return (
    <section>
      <PlainHeadline className="mb-6">{heading}</PlainHeadline>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.q} className="site-card p-6">
            <h3 className="text-white font-semibold text-lg">{item.q}</h3>
            <p className="mt-2 text-text/85 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/** Avsnitt med overskrift i brødteksten. */
export function TextSection({
  heading,
  body,
  id,
  children,
}: {
  heading: string
  body?: string[]
  id?: string
  children?: React.ReactNode
}) {
  return (
    <section id={id}>
      <PlainHeadline className="mb-5">{heading}</PlainHeadline>
      {body?.map((p) => (
        <p key={p} className="mt-4 first:mt-0 text-lg leading-relaxed text-text/90">
          {p}
        </p>
      ))}
      {children}
    </section>
  )
}

/**
 * Nedlastingsfeltet nederst på sidene: appikonet, en overskrift og butikkene.
 * children står mellom teksten og knappene (ELO-siden: slik regner appen).
 */
export function DownloadBand({
  locale,
  heading,
  body,
  children,
}: {
  locale: Locale
  heading?: string
  body?: string
  children?: React.ReactNode
}) {
  const content = contentFor(locale.lang)
  const t = dictionaryFor(locale.lang)
  const store = HOME[locale.lang]
  return (
    <section className="download-band px-6 py-12 sm:px-12 sm:py-14 flex flex-col items-center text-center">
      <AppIcon size={64} className="mb-6" />
      {heading ? (
        <PlainHeadline>{heading}</PlainHeadline>
      ) : (
        <Headline text={store.captions.rangering} tone="gold" />
      )}
      <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-text/90">
        {body ?? content?.common.download.body ?? store.worksFor}
      </p>
      {children}
      <div className="mt-8 flex items-center gap-8">
        <StoreButtons className="justify-center" />
        <DownloadQr label={content?.common.download.scan ?? t.download} />
      </div>
    </section>
  )
}

/** Kort som lenker videre til en annen side, med pil. */
export function LinkCard({ to, title, body }: { to: string; title: string; body: string }) {
  return (
    <Link href={to} className="site-card link-card flex items-center justify-between gap-5 p-6 sm:p-7">
      <span>
        <span className="link-card-title block text-xl font-bold text-white">{title}</span>
        <span className="mt-1.5 block text-text/85 leading-relaxed">{body}</span>
      </span>
      <span className="link-arrow" aria-hidden="true">
        <Arrow />
      </span>
    </Link>
  )
}
