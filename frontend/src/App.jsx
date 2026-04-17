import { useEffect, useRef, useState } from 'react'
import './assets/styles/pokedex.css'
import PokedexHeader from './components/PokedexHeader'
import FooterSection from './sections/FooterSection'
import PokedexHeroSection from './sections/PokedexHeroSection'
import PortfolioMainSection from './sections/PortfolioMainSection'
import WildEncounterIntro from './components/WildEncounterIntro'
import usePokedexSound from './hooks/usePokedexSound'

const START_EFFECT_DURATION_MS = 760

function App() {
  const [hasStarted, setHasStarted] = useState(false)
  const [isStarting, setIsStarting] = useState(false)
  const [showWildEncounter, setShowWildEncounter] = useState(false)
  const beginTimeoutRef = useRef(null)
  const { playClick, playBegin, isMuted, toggleMute } = usePokedexSound()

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

    playBegin()
    setIsStarting(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })

    beginTimeoutRef.current = setTimeout(() => {
      setHasStarted(true)
      setIsStarting(false)
      window.scrollTo({ top: 0, behavior: 'auto' })
      setShowWildEncounter(true)
    }, START_EFFECT_DURATION_MS)
  }

  function handleReset() {
    setHasStarted(false)
    setShowWildEncounter(false)
    setIsStarting(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className={`world ${hasStarted ? 'world--active' : ''}`}>
      {hasStarted ? (
        showWildEncounter ? (
          <WildEncounterIntro onComplete={() => setShowWildEncounter(false)} />
        ) : (
          <>
            <PokedexHeader onReset={handleReset} />
            <PortfolioMainSection />
          </>
        )
      ) : (
        <div className={`intro-layout ${isStarting ? 'intro-layout--transitioning' : ''}`}>
          <PokedexHeroSection onBegin={handleBegin} isStarting={isStarting} onButtonClick={playClick} />
          <FooterSection />

          <button
            type="button"
            className="sound-toggle"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute Pokédex sounds' : 'Mute Pokédex sounds'}
            title={isMuted ? 'Sounds off' : 'Sounds on'}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>

          {isStarting ? <div className="start-transition-overlay" aria-hidden="true"></div> : null}
        </div>
      )}
    </main>
  )
}

export default App
