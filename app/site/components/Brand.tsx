/* eslint-disable @next/next/no-img-element -- lite, ferdig pakket bilde */

/**
 * Appikonet slik det ser ut i butikkene: pokalen på lys flate, med avrundede hjørner
 * (.app-icon i globals.css). Brukes i toppen, bunnen og nedlastingsfeltet på
 * innholdssidene, og øverst på invitasjonssidene.
 */
export function AppIcon({ size, className = '' }: { size: number; className?: string }) {
  return <img src="/logo/app-icon-192.png" alt="" width={size} height={size} className={`app-icon ${className}`} />
}
