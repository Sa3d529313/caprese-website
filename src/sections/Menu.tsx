import { memo } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { img, orderHref } from '../lib/brand'
import { clearFavs, toggleFav, useFavs } from '../lib/favourites'

type Item = { name: string; desc: string; src: string }
// Dishes and descriptions taken from Caprese's own posts and reels. Prices: TODO from the client.
const MENU: { title: string; items: Item[] }[] = [
  { title: 'Pizza', items: [
    { name: 'Margherita', desc: 'Tomato sauce, mozzarella and fresh basil.', src: 'basil-slice.webp' },
    { name: 'Pepperoni', desc: 'Tomato sauce, mozzarella and a full layer of pepperoni.', src: 'pepperoni-box.webp' },
    { name: 'Pesto', desc: 'Basil pesto, mozzarella and fresh rocket.', src: 'green-pizza.webp' },
    { name: 'Vegetable', desc: 'Mushrooms, cherry tomatoes, peppers and jalapeños.', src: 'veg-pizza.webp' },
  ] },
  { title: 'Pasta', items: [
    { name: 'Chicken Alfredo', desc: 'Penne in a creamy Alfredo sauce with chicken and mushrooms.', src: 'alfredo.webp' },
    { name: 'Fusilli Alforno', desc: 'Fusilli in Caprese’s pink sauce.', src: 'fusilli-pink.webp' },
    { name: 'Fettuccine Truffle', desc: 'Fettuccine in a creamy truffle sauce.', src: 'fettuccine-truffle.webp' },
    { name: 'Spaghetti Bolognese', desc: 'Spaghetti, rich meat sauce and a basil leaf.', src: 'bolognese.webp' },
    { name: 'Lasagna', desc: 'Layered, sauced and baked in the tray.', src: 'lasagna.webp' },
  ] },
  { title: 'On the side', items: [
    { name: 'Caprese Salad', desc: 'Lettuce, rocket, basil, cherry tomatoes, halloumi, roasted cashews, pomegranate and lemon dressing.', src: 'caprese-salad.webp' },
    { name: 'Mozzarella Sticks', desc: 'Golden outside, stretchy inside.', src: 'mozz-sticks.webp' },
  ] },
  { title: 'Sweet', items: [
    { name: 'Chocolate Pizza', desc: 'Warm chocolate spread with white and dark chocolate drops.', src: 'choc-pizza.webp' },
  ] },
]

function Heart({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"
        fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export const Menu = memo(function Menu() {
  const favs = useFavs()
  const still = useReducedMotion()
  const ease = [0.16, 1, 0.3, 1] as const
  // A little life: category names slide in, dishes rise one after another as each list scrolls in.
  const inView = { once: true, margin: '0px 0px -12% 0px' }

  return (
    <section className="menu" id="menu">
      <header className="menu__intro">
        <h2 className="menu__title">Your turn to choose.</h2>
        <p>Tap the heart on anything you would fight for. Your picks stay on this phone, ready for when you order.</p>
      </header>

      {MENU.map((cat) => (
        <div key={cat.title} className="menu__cat">
          <motion.h3 className="menu__cat-title"
            initial={still ? false : { opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={inView} transition={{ duration: 0.9, ease }}>{cat.title}</motion.h3>
          <ul className="menu__items">
            {cat.items.map((it, i) => {
              const on = favs.includes(it.name)
              return (
                <motion.li key={it.name} className={`dish ${on ? 'is-fav' : ''}`}
                  initial={still ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView} transition={{ duration: 0.8, ease, delay: (i % 2) * 0.12 + Math.floor(i / 2) * 0.08 }}>
                  <span className="dish__thumb"><img className="dish__img" src={img(it.src)} alt="" loading="lazy" /></span>
                  <div className="dish__text">
                    <h4 className="dish__name">{it.name}</h4>
                    <p className="dish__desc">{it.desc}</p>
                  </div>
                  <motion.button
                    className="dish__fav"
                    aria-pressed={on}
                    aria-label={on ? `Remove ${it.name} from your picks` : `Add ${it.name} to your picks`}
                    onClick={() => toggleFav(it.name)}
                    whileTap={{ scale: 0.82 }}
                    animate={on ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                    transition={{ duration: 0.35 }}
                  >
                    <Heart on={on} />
                  </motion.button>
                </motion.li>
              )
            })}
          </ul>
        </div>
      ))}

      <p className="menu__note">Prices and the full menu are on our ordering page.</p>

      <AnimatePresence>
        {favs.length > 0 && (
          <motion.div
            className="picks"
            initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            role="status"
          >
            <p className="picks__list"><b>Your picks:</b> {favs.join(', ')}</p>
            <div className="picks__actions">
              <button className="picks__clear" onClick={clearFavs}>Clear</button>
              <a className="picks__order" href={orderHref()} target="_blank" rel="noopener">Order these</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
})
