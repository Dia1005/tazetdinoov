type Props = { index: string; children: string; className?: string }

/** Small editorial label: "(02) — FORMATS" */
export function SectionLabel({ index, children, className = '' }: Props) {
  return (
    <p className={`label flex items-center gap-3 ${className}`}>
      <span className="text-accent mix-blend-normal [.light_&]:text-obsidian">({index})</span>
      <span aria-hidden className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  )
}
