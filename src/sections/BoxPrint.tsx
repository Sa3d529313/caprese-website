import { memo, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { img } from '../lib/brand'

/**
 * Caprese's packaging print, rebuilt in type: rows of TASTY / CRISPY / DELICIOUS / YUMMY in solid
 * burgundy, solid basil and hollow grey, at mixed sizes, set at an angle like the boxes. Their real
 * packaging photos are pinned on top of it like a wall, with string running pin to pin.
 */
const WORDS = ['Tasty', 'Crispy', 'Delicious', 'Yummy']
const STYLES = ['ink', 'basil', 'hollow', 'ink', 'hollow', 'basil']
const SIZES = ['s', 'l', 'm', 's', 'xl', 'm', 's', 'l']

const PHOTOS = [
  { k: 'a', src: 'pack-bag.webp', alt: 'A Caprese paper bag' },
  { k: 'b', src: 'pack-sticker.webp', alt: 'Pasta bowls sealed with the round Caprese sticker' },
  { k: 'c', src: 'pack-car.webp', alt: 'A Caprese bag handed through a car window' },
]

function rows(count: number) {
  // Deterministic "random" so the print is the same on every visit and every render.
  let seed = 7
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
  return Array.from({ length: count }, (_, r) =>
    Array.from({ length: 30 }, (_, i) => ({
      w: WORDS[(r * 3 + i + Math.floor(rnd() * 3)) % 4],
      st: STYLES[Math.floor(rnd() * STYLES.length)],
      sz: SIZES[Math.floor(rnd() * SIZES.length)],
    })),
  )
}

type Pt = { x: number; y: number }

export const BoxPrint = memo(function BoxPrint() {
  const print = useMemo(() => rows(16), [])
  const wall = useRef<HTMLDivElement>(null)
  const [pins, setPins] = useState<Pt[]>([])

  // Measure where each pin actually sits (photos are rotated) and run the string between them.
  useLayoutEffect(() => {
    const el = wall.current!
    const measure = () => {
      const box = el.getBoundingClientRect()
      setPins(Array.from(el.querySelectorAll('.box__photo > .pin')).map((p) => {
        const r = p.getBoundingClientRect()
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top }
      }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    el.querySelectorAll('img').forEach((i) => i.addEventListener('load', measure))
    return () => ro.disconnect()
  }, [])

  // A string between two pins, sagging a little under its own weight.
  const string = (a: Pt, b: Pt) => {
    const sag = Math.min(26, Math.hypot(b.x - a.x, b.y - a.y) * 0.08)
    return `M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + sag} ${b.x} ${b.y}`
  }

  return (
    <section className="box" id="box" aria-labelledby="box-title">
      <div className="box__print" aria-hidden="true">
        {print.map((row, r) => (
          <div key={r} className="box__row">
            {row.map((t, i) => <span key={i} className={`pw pw--${t.st} pw--${t.sz}`}>{t.w}</span>)}
          </div>
        ))}
      </div>

      <div className="box__content">
        <div className="box__label">
          <h2 id="box-title">Dressed for the ride home.</h2>
          <p>Boxes, bowls, bags and cups, all printed like this. Pick-up from the counter, delivery to your door, or straight to the car window.</p>
        </div>
        <div className="box__wall" ref={wall}>
          {PHOTOS.map((p) => (
            <figure key={p.k} className={`box__photo box__photo--${p.k}`}>
              <img src={img(p.src)} alt={p.alt} loading="lazy" />
              <span className="pin" aria-hidden="true" />
            </figure>
          ))}
          {pins.length === 3 && (
            <svg className="box__strings" aria-hidden="true">
              <path d={string(pins[0], pins[1])} />
              <path d={string(pins[1], pins[2])} />
              <path d={string(pins[2], pins[0])} />
            </svg>
          )}
          {pins.map((p, i) => <span key={i} className="pin pin--head" style={{ left: p.x, top: p.y }} aria-hidden="true" />)}
        </div>
      </div>
    </section>
  )
})
