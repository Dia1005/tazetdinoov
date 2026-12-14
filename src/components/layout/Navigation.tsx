import { nav } from '../../data/siteContent'

type Props = { active: string; onNavigate?: () => void; className?: string; itemClassName?: string }

export function Navigation({ active, onNavigate, className = '', itemClassName = '' }: Props) {
  return (
    <ul className={className}>
      {nav.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            onClick={onNavigate}
            aria-current={active === item.id ? 'true' : undefined}
            className={`group relative inline-flex items-center gap-2 ${itemClassName}`}
          >
            <span className="hidden text-[0.7em] text-accent group-aria-[current=true]:inline">
              0{i + 1}
            </span>
            <span className="link-underline">{item.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
