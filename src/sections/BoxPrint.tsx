import { memo, useMemo } from 'react'
import { img } from '../lib/brand'

/**
 * Caprese's packaging print, rebuilt in type: rows of TASTY / CRISPY / DELICIOUS / YUMMY in solid
 * burgundy, solid basil and hollow grey, at mixed sizes, set at an angle like the boxes. Their real
 * packaging photos sit on top of it.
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

export const BoxPrint = memo(function BoxPrint() {
  const print = useMemo(() => rows(16), [])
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
        <div className="box__wall">
          {PHOTOS.map((p) => (
            <figure key={p.k} className={`box__photo box__photo--${p.k}`}>
              <img src={img(p.src)} alt={p.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
})
