import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

export type GuideItem = { heading: string; text: ReactNode }
export type GuideLink = { href: string; label: string }

type GuideSectionProps = {
  id: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  items: GuideItem[]
  links?: GuideLink[]
  linksLabel?: string
}

export function GuideSection({ id, eyebrow, title, intro, items, links, linksLabel = 'Related reading' }: GuideSectionProps) {
  return (
    <section className="guide-section section" aria-labelledby={`${id}-title`}>
      <header className="guide-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        {intro && <p>{intro}</p>}
      </header>
      <div className="guide-grid">
        {items.map((item) => (
          <article key={item.heading}>
            <h3>{item.heading}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      {links && (
        <nav className="guide-links" aria-label={linksLabel}>
          <h3>{linksLabel}</h3>
          <ul>
            {links.map((link) => <li key={link.href}><a href={link.href}>{link.label} <ArrowRight size={16} aria-hidden="true" /></a></li>)}
          </ul>
        </nav>
      )}
    </section>
  )
}
