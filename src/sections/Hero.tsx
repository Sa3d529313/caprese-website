import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { Button } from '../components/Button'
import { img, orderHref } from '../lib/brand'
import { gsap, reducedMotion } from '../lib/scroll'

/**
 * The hero argues with itself, the way Caprese's own "this is my favourite… maybe this" reel does.
 * Behind it, one still picture: a hand holding the Caprese bag through the red curtain.
 */
const NAMES = ['Margherita.', 'Pepperoni.', 'Fettuccine Truffle.']
const SHOT = { src: 'hero-4.webp', phone: 'hero-phone.webp', alt: 'A hand holding a Caprese takeaway bag through a red curtain' }
const PHONE = '(max-width: 600px)' // phones get the tall 9:16 version of the same shot

const IMG_W = 3840, IMG_H = 1646
const HAND_X = 0.72 // where the hand and bag sit across the image
const DESK_POS = 0.72 // object-position x on wide screens: bag right, empty curtain left for the text

function Strike() {
  return (
    <svg className="argue__strike" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
      <path d="M1 7.5 C 18 4.5, 36 9.5, 55 6 S 86 4, 99 5.5" pathLength={1} />
    </svg>
  )
}

export function Hero({ revealed }: { revealed: boolean }) {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  // Wide screens: keep the bag right of the text; in-between widths: keep the bag in the crop.
  // Phones get their own tall picture (see <picture> below), positioned in CSS.
  useLayoutEffect(() => {
    const st = stage.current!
    const place = () => {
      const im = st.querySelector<HTMLImageElement>('.stage__layer')!
      if (window.matchMedia(PHONE).matches) { im.style.objectPosition = ''; return }
      const W = st.clientWidth, H = st.clientHeight
      const s = Math.max(W / IMG_W, H / IMG_H), Dw = IMG_W * s
      const narrow = window.matchMedia('(max-width: 860px)').matches
      const pos = narrow && Dw > W ? Math.min(1, Math.max(0, (HAND_X * Dw - W / 2) / (Dw - W))) : DESK_POS
      im.style.objectPosition = `${pos * 100}% 50%`
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(st)
    return () => ro.disconnect()
  }, [])

  const build = useCallback(() => {
    const q = gsap.utils.selector(root)
    const names = q('.argue__name') as HTMLElement[]
    const t = gsap.timeline({ defaults: { ease: 'expo.out' } })
    t.fromTo(q('.argue__lead > span'), { yPercent: 105 }, { yPercent: 0, duration: 0.9 }, 0.1)
    let at = 0.6
    names.forEach((n) => {
      const word = n.querySelector('.argue__word')!
      const path = n.querySelector('path')!
      t.fromTo(word, { yPercent: 105 }, { yPercent: 0, duration: 0.8 }, at)
        .fromTo(path, { strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 0.42, ease: 'power2.inOut', immediateRender: false }, at + 1.25)
        .fromTo(word, { opacity: 1 }, { opacity: 0.4, duration: 0.35, ease: 'none', immediateRender: false }, at + 1.4)
      at += 1.9
    })
    t.fromTo(q('.argue__final > span'), { yPercent: 105 }, { yPercent: 0, duration: 0.9 }, at)
      .fromTo(q('.hero__again'), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'none' }, at + 1)
    return t
  }, [])

  useEffect(() => {
    if (!revealed) return
    const ctx = gsap.context(() => {
      if (reducedMotion()) {
        gsap.set(root.current!.querySelectorAll('path'), { strokeDashoffset: 0, opacity: 1 })
        gsap.set(root.current!.querySelectorAll('.argue__word'), { opacity: 0.4 })
        return
      }
      tl.current = build()
    }, root)
    return () => ctx.revert()
  }, [revealed, build])

  const askAgain = () => { if (!reducedMotion()) tl.current?.restart() }

  return (
    <section className={`hero ${revealed ? 'is-in' : ''}`} id="top" ref={root}>
      <div className="stage" ref={stage}>
        <picture>
          <source media={PHONE} srcSet={img(SHOT.phone)} />
          <img className="stage__layer" src={img(SHOT.src)} alt={SHOT.alt} fetchPriority="high" />
        </picture>
        <div className="stage__shade" />
      </div>

      <div className="hero__copy">
        <h1 className="argue" aria-label="My favourite is the Margherita. No, the Pepperoni. No, the Fettuccine Truffle. Honestly, all of it.">
          <span className="argue__lead" aria-hidden="true"><span>My favourite is the</span></span>
          {NAMES.map((name) => (
            <span key={name} className="argue__name" aria-hidden="true">
              <span className="argue__word">{name}</span>
              <Strike />
            </span>
          ))}
          <span className="argue__final" aria-hidden="true"><span>Honestly, all of it.</span></span>
        </h1>

        <div className="hero__foot">
          <div className="hero__ctas">
            <Button href={orderHref()} variant="cream" external>Order now</Button>
            <Button href="#menu" variant="ghost">See the menu</Button>
          </div>
          <button className="hero__again" onClick={askAgain}>Ask again</button>
        </div>
      </div>
    </section>
  )
}
