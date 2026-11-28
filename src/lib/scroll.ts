import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.clearScrollMemory('manual')
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

let lenis: Lenis | null = null
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initSmoothScroll() {
  if (lenis) return lenis
  const reduce = reducedMotion()
  lenis = new Lenis({ lerp: reduce ? 1 : 0.085, smoothWheel: !reduce, anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}
export const getLenis = () => lenis
export function scrollToTarget(target: string | number) {
  if (lenis) lenis.scrollTo(target, { duration: 1.6, offset: typeof target === 'string' ? -10 : 0 })
  else if (typeof target === 'string') document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}
export { gsap, ScrollTrigger }
// Dev-only handle for checking timelines from the browser console.
if (import.meta.env.DEV) (window as unknown as { __gsap: typeof gsap }).__gsap = gsap
