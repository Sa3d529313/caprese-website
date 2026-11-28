import { memo, useEffect, useRef } from 'react'
import { BRAND, asset, img } from '../lib/brand'

const REELS = [
  { v: 'reel-favourite', title: 'The favourite debate', note: 'Still undecided.' },
  { v: 'reel-first-box', title: 'First box', note: 'Our youngest reviewer unboxes an order.' },
  { v: 'reel-salad', title: 'Caprese Salad', note: 'Mixed, sealed and handed over.' },
  { v: 'reel-dough', title: 'Making vs made', note: 'Flour, stretch, sauce, oven.' },
]

/** Their real reels, playing (muted) only while on screen. Tap a reel to pause it. */
export const Reels = memo(function Reels() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const vids = Array.from(root.current!.querySelectorAll('video'))
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement
        if (e.isIntersecting && !v.dataset.paused) v.play().catch(() => {})
        else v.pause()
      })
    }, { threshold: 0.4 })
    vids.forEach((v) => io.observe(v))
    return () => io.disconnect()
  }, [])

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const v = e.currentTarget.querySelector('video')!
    if (v.paused) { delete v.dataset.paused; v.play().catch(() => {}) } else { v.dataset.paused = '1'; v.pause() }
  }

  return (
    <section className="reels" id="reels" ref={root} aria-labelledby="reels-title">
      <div className="reels__head">
        <h2 id="reels-title">Straight from the feed.</h2>
        <a href={BRAND.instagram} target="_blank" rel="noopener">Follow {BRAND.instagramHandle} on Instagram</a>
      </div>
      <ul className="reels__row">
        {REELS.map((r) => (
          <li key={r.v} className="reel">
            <button className="reel__frame" onClick={toggle} aria-label={`Play or pause: ${r.title}`}>
              <video src={asset(`video/${r.v}.mp4`)} poster={img(`${r.v}-poster.jpg`)} muted loop playsInline preload="none" />
            </button>
            <h3>{r.title}</h3>
            <p>{r.note}</p>
          </li>
        ))}
      </ul>
    </section>
  )
})
