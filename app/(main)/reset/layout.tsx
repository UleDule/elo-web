import type { Metadata } from 'next'

// Siden for nytt passord skal ikke ligge i søkemotorer.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function ResetLayout({ children }: { children: React.ReactNode }) {
  return children
}
