import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  side?: ReactNode
  tone?: 'dark' | 'light'
  id?: string
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  side,
  tone = 'dark',
  id,
}: SectionHeadingProps) {
  return (
    <header className="section-header">
      <div className="section-header__main">
        <p className={`eyebrow${tone === 'light' ? ' eyebrow--yellow' : ''}`}>{eyebrow}</p>
        <h2 id={id} className={`section-title${tone === 'light' ? ' section-title--light' : ''}`}>
          {title}
        </h2>
        {lead ? <p className="section-lead">{lead}</p> : null}
      </div>
      {side ? <p className="section-header__side">{side}</p> : null}
    </header>
  )
}