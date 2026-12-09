import type { CSSProperties, ElementType } from 'react'
import { FLOW_TEXT, TONE_INDEX, type Tone } from '@/app/site/colors'
import type { Headline as HeadlineText } from '@/app/site/content/types'

export type { Tone }

/**
 * Overskrift som i butikkbildene: en liten hvit linje og ett stort farget ord.
 * Det store ordet går fra én farge i fargeflyten til den neste, som i butikkbildene.
 * Teksten er vanlig HTML-tekst, så den kan leses av søkemotorer og skjermlesere.
 */
export function Headline({
  text,
  tone = 'purple',
  as: Tag = 'h2',
  size = 'section',
  className = '',
  srPrefix,
}: {
  text: HeadlineText
  tone?: Tone
  as?: ElementType
  size?: 'hero' | 'section'
  className?: string
  /** Tekst bare for søkemotorer og skjermlesere, foran overskriften */
  srPrefix?: string
}) {
  const i = TONE_INDEX[tone]
  return (
    <Tag className={`headline headline-${size} ${className}`}>
      {srPrefix && <span className="sr-only">{srPrefix} </span>}
      {text.pre && <span className="headline-small">{text.pre} </span>}
      <span className="headline-big" style={{ '--from': FLOW_TEXT[i], '--to': FLOW_TEXT[i + 1] } as CSSProperties}>
        {text.big}
      </span>
      {text.post && <span className="headline-small"> {text.post}</span>}
    </Tag>
  )
}

/** Vanlig overskrift i overskriftsskriften, uten farget ord. */
export function PlainHeadline({
  children,
  as: Tag = 'h2',
  className = '',
}: {
  children: React.ReactNode
  as?: ElementType
  className?: string
}) {
  return <Tag className={`headline headline-plain ${className}`}>{children}</Tag>
}
