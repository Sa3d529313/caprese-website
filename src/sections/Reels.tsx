import { memo, useEffect, useRef } from 'react'
import { BRAND, asset, img } from '../lib/brand'

const REELS = [
  // post: the reel's own Instagram code (worked out from the media ID in the downloaded file name)
  { v: 'reel-favourite', post: 'DbszdGBNPii', title: 'The favourite debate', note: 'Still undecided.' },
  { v: 'reel-first-box', post: 'DZXVd1xt5FR', title: 'First box', note: 'Our youngest reviewer unboxes an order.' },
  { v: 'reel-salad', post: 'DcYX-eFNPmR', title: 'Caprese Salad', note: 'Mixed, sealed and handed over.' },
  { v: 'reel-dough', post: 'DYPAy5qtGp_', title: 'Making vs made', note: 'Flour, stretch, sauce, oven.' },
]

/** Their real reels, playing (muted) only while on screen. Tapping one opens that reel on Instagram. */
export const Reels = memo(function Reels() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const vids = Array.from(root.current!.querySelectorAll('video'))
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      })
    }, { threshold: 0.4 })
    vids.forEach((v) => io.observe(v))
    return () => io.disconnect()
  }, [])

  return (
    <section className="reels" id="reels" ref={root} aria-labelledby="reels-title">
      <div className="reels__head">
        <h2 id="reels-title">Straight from the feed.</h2>
        <a href={BRAND.instagram} target="_blank" rel="noopener">Follow {BRAND.instagramHandle} on Instagram</a>
      </div>
      <ul className="reels__row">
        {REELS.map((r) => (
          <li key={r.v} className="reel">
            <a className="reel__link" href={`https://www.instagram.com/reel/${r.post}/`} target="_blank" rel="noopener"
              aria-label={`Watch ${r.title} on Instagram`}>
              <span className="reel__frame">
                <video src={asset(`video/${r.v}.mp4`)} poster={img(`${r.v}-poster.jpg`)} muted loop playsInline preload="none" />
                <span className="reel__ig" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
                </span>
              </span>
              <h3>{r.title}</h3>
              <p>{r.note}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
})
