import type { CSSProperties, ElementType } from 'react'
import type { Headline as HeadlineText } from '@/app/site/content/types'

// Fargene til det store ordet, i samme rekkefølge som butikkbildene.
export const TONES = {
  purple: ['#E3BBFF', '#A855F7'],
  lilac: ['#F5C2FF', '#C36BFF'],
  pink: ['#FFA3D1', '#F0509B'],
  coral: ['#FFB199', '#FF6B6B'],
  orange: ['#FFD08A', '#FF9F2E'],
  gold: ['#FFE98A', '#F5B800'],
} as const

export type Tone = keyof typeof TONES

/**
 * Overskrift som i butikkbildene: en liten hvit linje og ett stort farget ord.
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
  const [from, to] = TONES[tone]
  return (
    <Tag className={`headline headline-${size} ${className}`}>
      {srPrefix && <span className="sr-only">{srPrefix} </span>}
      {text.pre && <span className="headline-small">{text.pre} </span>}
      <span className="headline-big" style={{ '--from': from, '--to': to } as CSSProperties}>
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
