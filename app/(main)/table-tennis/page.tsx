import { DEFAULT_LOCALE } from '@/app/site/config'
import { SportPage } from '@/app/site/pages/SportPage'
import { sportMetadata } from '@/app/site/seo'

// Engelsk idrettsside. Egen mappe per idrett, fordi et dynamisk ledd her ville
// kollidert med språkleddet i app/(lang)/[lang]. Innholdet kommer fra samme mal.
export const metadata = sportMetadata(DEFAULT_LOCALE, 'table-tennis')

export default function Page() {
  return <SportPage locale={DEFAULT_LOCALE} sport="table-tennis" />
}
