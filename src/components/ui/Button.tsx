import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

type Variant = 'primary' | 'ghost'
type Common = { variant?: Variant; children: ReactNode; arrow?: boolean; className?: string }

type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', children, arrow = true, className = '', ...rest } = props
  const cls = `btn btn-${variant} ${className}`
  const external =
    'href' in rest && (rest as AnchorHTMLAttributes<HTMLAnchorElement>).target === '_blank'
  const Icon = external ? ArrowUpRight : ArrowRight
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Icon className="btn-arrow" size={16} strokeWidth={2} aria-hidden />}
      {external && <span className="sr-only">(откроется в новой вкладке)</span>}
    </>
  )
  if ('href' in rest && rest.href !== undefined) {
    const a = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a {...a} className={cls} rel={external ? 'noopener noreferrer' : a.rel}>
        {inner}
      </a>
    )
  }
  return (
    <button type="button" {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={cls}>
      {inner}
    </button>
  )
}
