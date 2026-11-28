import { useCallback, useEffect, useState } from 'react'
import { initSmoothScroll, ScrollTrigger } from './lib/scroll'
import { Loader } from './sections/Loader'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Menu } from './sections/Menu'
import { BoxPrint } from './sections/BoxPrint'
import { Reels } from './sections/Reels'
import { Visit } from './sections/Visit'
import { Footer } from './sections/Footer'

initSmoothScroll()

export default function App() {
  const [revealed, setRevealed] = useState(false)
  const [loading, setLoading] = useState(true)
  const onReveal = useCallback(() => setRevealed(true), [])
  const onDone = useCallback(() => setLoading(false), [])

  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      {loading && <Loader onReveal={onReveal} onDone={onDone} />}
      <Header />
      <main>
        <Hero revealed={revealed} />
        <Menu />
        <BoxPrint />
        <Reels />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
