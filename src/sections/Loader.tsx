import { useEffect, useRef } from 'react'
import { Logo } from '../components/Logo'
import { gsap, getLenis, reducedMotion, ScrollTrigger } from '../lib/scroll'

/**
 * A short logo intro on plain box-white paper: the basil leaf draws its arc, the wordmark rises,
 * then the logo itself flies up into the header and the paper lifts away to show the page.
 */
type Props = { onReveal: () => void; onDone: () => void }

export function Loader({ onReveal, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const logo = useRef<HTMLSpanElement>(null)
  const tag = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = root.current!
    const lenis = getLenis()
    lenis?.stop()
    window.scrollTo(0, 0)
    let started = false
    let cancelled = false
    let tl: gsap.core.Timeline | null = null

    const finish = () => {
      document.documentElement.classList.add('is-loaded')
      lenis?.start()
      ScrollTrigger.refresh()
      onDone()
    }

    const run = () => {
      if (started || cancelled) return
      started = true
      const q = gsap.utils.selector(el)
      const target = document.querySelector('.header .logo') as HTMLElement | null

      if (reducedMotion()) {
        onReveal()
        gsap.to(el, { opacity: 0, duration: 0.4, onComplete: finish })
        return
      }

      tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.set(q('.loader__mark'), { visibility: 'visible' })
        .from(q('.logo__leaf'), { scaleX: 0, transformOrigin: '0% 100%', duration: 0.9, ease: 'expo.inOut' }, 0.1)
        .from(q('.logo__word'), { yPercent: 18, opacity: 0, duration: 1 }, 0.3)
        .from(tag.current, { opacity: 0, y: 8, duration: 0.8 }, 0.6)
        .to(tag.current, { opacity: 0, duration: 0.3, ease: 'power2.in' }, 1.35)
        .addLabel('fly', 1.45)

      if (target && logo.current) {
        const a = logo.current.getBoundingClientRect()
        const b = target.getBoundingClientRect()
        tl.to(logo.current, {
          x: b.left + b.width / 2 - (a.left + a.width / 2),
          y: b.top + b.height / 2 - (a.top + a.height / 2),
          scale: b.width / a.width,
          duration: 1.1, ease: 'expo.inOut',
        }, 'fly')
          .to(logo.current, { '--leaf': '#a9d3ae', '--ink-logo': '#fdfcfa', duration: 0.7, ease: 'power2.inOut' }, 'fly+=0.35')
          .set(target, { opacity: 1 })
          .set(logo.current, { opacity: 0 })
      }
      tl.call(onReveal, [], 'fly+=0.55')
        .to(q('.loader__paper'), { opacity: 0, duration: 0.6, ease: 'power2.out' }, 'fly+=0.55')
        .call(finish)
    }

    const failsafe = window.setTimeout(run, 2500)
    document.fonts.ready.then(() => { window.clearTimeout(failsafe); run() })
    return () => { cancelled = true; window.clearTimeout(failsafe); tl?.kill() }
  }, [onReveal, onDone])

  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="loader__paper" />
      <div className="loader__mark">
        <Logo ref={logo} tagline={false} className="loader__logo" />
        <span ref={tag} className="loader__tag" />
      </div>
    </div>
  )
}
