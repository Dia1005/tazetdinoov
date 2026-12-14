import type { ElementType } from 'react'

type Props = {
  lines: string[]
  as?: ElementType
  className?: string
  lineClassName?: string
  delay?: number
  id?: string
  /** Extra classes per line, e.g. an indent for the second line. */
  lineClasses?: string[]
}

/** Heading whose lines slide up from a mask. Parent must toggle `is-in`. */
export function RevealText({
  lines,
  as: Tag = 'h2',
  className = '',
  lineClassName = '',
  delay = 0,
  id,
  lineClasses = [],
}: Props) {
  return (
    <Tag className={className} id={id}>
      <span className="sr-only">{lines.join(' ')}</span>
      {lines.map((line, i) => (
        <span
          key={i}
          aria-hidden
          className={`reveal-line ${lineClassName} ${lineClasses[i] ?? ''}`}
          style={{ '--i': i, '--d': `${delay}ms` } as React.CSSProperties}
        >
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  )
}
