import type { ReactNode } from 'react'

type SectionHeaderProps = {
  index: string
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  actions?: ReactNode
  className?: string
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  lede,
  actions,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`section-head ${className}`} data-number={index}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display-lg">{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
      {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
    </div>
  )
}
