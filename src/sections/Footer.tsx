import { memo, type MouseEvent } from 'react'
import { BRAND, orderHref } from '../lib/brand'
import { scrollToTarget } from '../lib/scroll'

export const Footer = memo(function Footer() {
  const go = (t: string | number) => (e: MouseEvent) => { e.preventDefault(); scrollToTarget(t) }
  return (
    <footer className="footer">
      <div className="footer__inner section">
        <div className="footer__cols">
          <div className="footer__col">
            <h4>Visit</h4>
            <p>{BRAND.address || BRAND.city}</p>
          </div>
          <div className="footer__col">
            <h4>Explore</h4>
            <a href="#menu" onClick={go('#menu')}>Menu</a>
            <a href="#box" onClick={go('#box')}>Packaging</a>
            <a href="#reels" onClick={go('#reels')}>Reels</a>
          </div>
          <div className="footer__col">
            <h4>Order</h4>
            <a href={orderHref()} target="_blank" rel="noopener">Order now</a>
            <a href={BRAND.instagram} target="_blank" rel="noopener">Instagram</a>
          </div>
          <div className="footer__col footer__col--top">
            <a href="#top" onClick={go(0)} className="footer__top">Back to top</a>
          </div>
        </div>

        <a href="#top" onClick={go(0)} className="footer__mark" aria-label="Caprese, back to top">
          <span className="footer__leaf" />
          <span className="footer__word" />
        </a>

        <div className="obz-bar" dir="ltr" lang="en">
          <p className="obz-legal">© {new Date().getFullYear()} Caprese Pizza &amp; Pasta, Qatar</p>
          <a className="obz-credit" href="https://obzervo.github.io/" target="_blank" rel="noopener" dir="ltr">
            <span>Designed &amp; built by</span>
            <svg className="obz-mark" viewBox="676 525 580 526" aria-hidden="true">
              <g fill="none" stroke="currentColor" strokeWidth="177" strokeLinecap="round">
                <path d="M873.5 613.5H1059.5" />
                <path d="M764 801L858 963" />
                <path d="M1168 801L1074 963" />
              </g>
            </svg>
            <b>Obzervo</b>
          </a>
          <p className="obz-legal">Buon appetito</p>
        </div>
      </div>
    </footer>
  )
})
