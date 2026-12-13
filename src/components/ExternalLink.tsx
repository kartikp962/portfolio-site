import type { ReactNode } from 'react'

/** A link that leaves the site: opens a new tab and tells screen readers so. */
export default function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
