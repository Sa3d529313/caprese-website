import type { ReactNode, MouseEvent } from 'react'
import { scrollToTarget } from '../lib/scroll'

type Props = { children: ReactNode; href: string; variant?: 'solid' | 'line' | 'paper' | 'cream' | 'ghost'; external?: boolean }

/** Box-print button: condensed label that rolls over on hover. In-page links glide through Lenis. */
export function Button({ children, href, variant = 'solid', external }: Props) {
  const onClick = (e: MouseEvent) => {
    if (href.startsWith('#')) { e.preventDefault(); scrollToTarget(href) }
  }
  return (
    <a className={`btn btn--${variant}`} href={href} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
      <span className="btn__label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </a>
  )
}
