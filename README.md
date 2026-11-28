# Caprese · Pizza & Pasta (Qatar): pitch website

A one-page site built as a pitch for Caprese (Instagram: @caprese.qa). It's a takeaway/delivery-first pizza & pasta kitchen in Doha.

## What the site is for
Showcase the brand and push people to order. The main button is **Order now**. Until we have their delivery-app link, it points to their Instagram.

## Real facts used (from their logo, posts and reels)
- Name / tagline: **Caprese, Pizza & Pasta** (real logo cut into leaf, wordmark and tagline masks in `public/brand/`)
- Instagram: @caprese.qa
- City: Doha, Qatar. One reel says they're "near the university library"; not used until confirmed.
- Dishes seen in their content: Margherita, Pepperoni, a pesto/rocket pizza, a vegetable pizza, Chicken Alfredo, Fusilli Alforno (pink sauce), Fettuccine Truffle, Spaghetti Bolognese, Lasagna, Caprese Salad (full ingredient list from their reel), Mozzarella Sticks, a chocolate pizza.
- The packaging words TASTY / CRISPY / DELICIOUS / YUMMY drive the box-print section.
- Their reel joke ("this is my favourite… maybe this") drives the hero.

## Design direction
v2, "Printed on the box". Full plan and reasoning in [DESIGN.md](DESIGN.md). Sections: logo intro, the arguing hero, printed menu with favourites, box-print packaging section, Instagram reels, order block, footer.

Generated images from Gemini are kept in `Downloads/Caprese/generated` (not currently used on the page).

## Still missing (TODO, all in `src/lib/brand.ts`)
- [ ] Order link (their page on Talabat / Snoonu / etc.)
- [ ] WhatsApp number and phone
- [ ] Exact address and their own Google Maps link
- [ ] Opening hours
- [ ] Menu prices, and confirmed names for: "Pesto" pizza, "Vegetable" pizza, "Chocolate Pizza"
- [x] Hero image 4 (Caprese bag through the curtain) is in as `public/img/hero-4.webp`
- [ ] Arabic version (Qatar audience): not built yet
- [ ] Client approval to use their photos/videos (all media is theirs, taken from their Instagram content)

## Run
```bash
npm install
npm run dev
```
Media prep scripts (frames from videos, logo cut-out) live outside the project in `../work/`.
