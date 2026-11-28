import { forwardRef } from 'react'

/** The real Caprese logo, cut from the client's logo file and rebuilt from three masks
 *  (leaf arc, wordmark, tagline) so each piece can take any colour and animate on its own. */
type Props = { className?: string; tagline?: boolean; label?: string }

export const Logo = forwardRef<HTMLSpanElement, Props>(function Logo({ className = '', tagline = true, label = 'Caprese Pizza & Pasta' }, ref) {
  return (
    <span ref={ref} className={`logo ${tagline ? '' : 'logo--short'} ${className}`} role="img" aria-label={label}>
      <span className="logo__leaf" data-piece="leaf" />
      <span className="logo__word" data-piece="word" />
      {tagline && <span className="logo__tag" data-piece="tag" />}
    </span>
  )
})
