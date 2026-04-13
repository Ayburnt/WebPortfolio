import { useEffect, useRef, useState } from 'react'
import './assets/styles/pokedex.css'
import PokedexHeader from './components/PokedexHeader'
import FooterSection from './sections/FooterSection'
import PokedexHeroSection from './sections/PokedexHeroSection'
import PortfolioMainSection from './sections/PortfolioMainSection'

const START_EFFECT_DURATION_MS = 760

function App() {
  const [hasStarted, setHasStarted] = useState(false)
  const [isStarting, setIsStarting] = useState(false)
  const beginTimeoutRef = useRef(null)

  useEffect(() => {
    if (window.location.hash === '#footer-note') {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    }

    return () => {
      if (beginTimeoutRef.current) {
        clearTimeout(beginTimeoutRef.current)
      }
    }
  }, [])

  function handleBegin() {
    if (isStarting || hasStarted) {
      return
    }

    setIsStarting(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })

    beginTimeoutRef.current = setTimeout(() => {
      setHasStarted(true)
      setIsStarting(false)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }, START_EFFECT_DURATION_MS)
  }

  return (
    <main className={`world ${hasStarted ? 'world--active' : ''}`}>
      {hasStarted ? (
        <>
          <PokedexHeader />
          <PortfolioMainSection />
        </>
      ) : (
        <div className={`intro-layout ${isStarting ? 'intro-layout--transitioning' : ''}`}>
          <PokedexHeroSection onBegin={handleBegin} isStarting={isStarting} />
          <FooterSection />

          {isStarting ? <div className="start-transition-overlay" aria-hidden="true"></div> : null}
        </div>
      )}
    </main>
  )
}

export default App
