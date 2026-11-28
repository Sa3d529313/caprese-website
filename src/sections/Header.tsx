import { useEffect, useState, type MouseEvent } from 'react'
import { Logo } from '../components/Logo'
import { orderHref } from '../lib/brand'
import { getLenis, scrollToTarget } from '../lib/scroll'

const LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#box', label: 'Packaging' },
  { href: '#reels', label: 'Reels' },
  { href: '#visit', label: 'Find us' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      let cur = ''
      for (const l of LINKS) {
        const s = document.querySelector(l.href)
        if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) cur = l.href
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const l = getLenis()
    if (open) l?.stop()
    else if (document.documentElement.classList.contains('is-loaded')) l?.start()
  }, [open])

  const go = (href: string | number) => (e: MouseEvent) => { e.preventDefault(); setOpen(false); scrollToTarget(href) }

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header__inner">
        <a href="#top" className="header__logo" onClick={go(0)} aria-label="Caprese, back to top">
          <Logo tagline={false} />
        </a>
        <nav className="header__nav" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={go(l.href)} className={active === l.href ? 'is-active' : ''}>{l.label}</a>
          ))}
        </nav>
        <a className="header__order" href={orderHref()} target="_blank" rel="noopener">Order now</a>
        <button className="header__burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <div className="header__sheet" aria-hidden={!open}>
        {LINKS.map((l, i) => (
          <a key={l.href} href={l.href} onClick={go(l.href)} style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : '0s' }} tabIndex={open ? 0 : -1}>
            {l.label}
          </a>
        ))}
        <a className="header__sheet-order" href={orderHref()} target="_blank" rel="noopener" tabIndex={open ? 0 : -1}>Order now</a>
      </div>
    </header>
  )
}
