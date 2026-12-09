import { Poppins } from 'next/font/google'

// Appens skrift, til de tegnede app-skjermene. Forhåndslastes ikke: nettleseren
// henter den bare på sidene som har en slik skjerm.
export const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-app',
  display: 'swap',
  preload: false,
})
