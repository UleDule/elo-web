import type { CSSProperties } from 'react'
import type { LangCode } from '@/app/i18n'
import { localeByLang } from '@/app/site/config'
import { TITLE_FROM, TITLE_TO, titleFace, titleFit, titleParts } from './title'
import { titleCairo, titleOswald } from './title-fonts'

/**
 * Navnet på scoreboardet, som det store ordet i overskriftene på innholdssidene:
 * overskriftsskriften fra butikkbildene, og en overgang mellom to farger i fargeflyten.
 * Skriften velges etter tegnene i navnet (se title.ts), og lange navn krympes.
 */
export function InviteTitle({ name, lang }: { name: string; lang: LangCode }) {
  const face = titleFace(name)
  const font = face === 'oswald' ? titleOswald.variable : face === 'cairo' ? titleCairo.variable : ''
  const style = {
    '--title-fit': titleFit(name, face, localeByLang(lang).htmlLang),
    '--from': TITLE_FROM,
    '--to': TITLE_TO,
  } as CSSProperties
  return (
    // dir="auto": skriveretningen følger navnet, ikke språket siden vises på
    <h1 className={`inv-title ${font}`} data-face={face} dir="auto" style={style}>
      {titleParts(name).map((part, i) =>
        part.emoji ? (
          <span key={i} className="inv-title-emoji">
            {part.text}
          </span>
        ) : (
          part.text
        ),
      )}
    </h1>
  )
}
