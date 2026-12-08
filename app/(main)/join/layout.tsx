import type { Metadata } from 'next'

// Invitasjonssidene (join og plakat) skal ikke ligge i søkemotorer: de viser navn
// og bilder av spillerne, og lenken er selve invitasjonen. Sidene virker som før,
// de får bare beskjeden noindex i tillegg til sin egen metadata.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function JoinLayout({ children }: { children: React.ReactNode }) {
  return children
}
