import type { Metadata } from 'next'

// Lenkene for å ta over en gjesteplass er personlige og skal ikke ligge i
// søkemotorer. Siden virker som før, den får bare beskjeden noindex.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function ClaimLayout({ children }: { children: React.ReactNode }) {
  return children
}
