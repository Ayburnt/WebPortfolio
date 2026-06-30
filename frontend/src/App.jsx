import { useEffect, useRef, useState, useMemo } from 'react'
import './assets/styles/pokedex.css'
import PokedexHeader from './components/PokedexHeader'
import FooterSection from './sections/FooterSection'
import PokedexHeroSection from './sections/PokedexHeroSection'
import PortfolioMainSection from './sections/PortfolioMainSection'
import PokeNav from './components/PokeNav'
import WildEncounterIntro from './components/WildEncounterIntro'
import LoadingScreen from './components/LoadingScreen'
import usePokedexSound from './hooks/usePokedexSound'
import littlerootBgm from './assets/littleroot.webm'
import FloatingOakChat from './components/FloatingOakChat'

const START_EFFECT_DURATION_MS = 760

function App() {
  const [hasStarted, setHasStarted] = useState(false)
  const [isStarting, setIsStarting] = useState(false)
  const [showWildEncounter, setShowWildEncounter] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isNightMode, setIsNightMode] = useState(() => {
    try {
      return localStorage.getItem('pokedex-night-mode') === 'true'
    } catch {
      return false
    }
  })
  
  const beginTimeoutRef = useRef(null)
  const bgmRef = useRef(null)
  const { playClick, playBegin, isMuted, toggleMute } = usePokedexSound()

  useEffect(() => {
    try {
      localStorage.setItem('pokedex-night-mode', String(isNightMode))
    } catch {}
  }, [isNightMode])

  useEffect(() => {
    const handlePrefUpdate = (e) => {
      const { bgmVolume: nextVol, isNightMode: nextNight, isMuted: nextMuted } = e.detail || {}
      if (nextVol !== undefined && bgmRef.current) {
        bgmRef.current.volume = (nextVol / 100) * 0.3
      }
      if (nextNight !== undefined) {
        setIsNightMode(nextNight)
      }
      if (nextMuted !== undefined && bgmRef.current) {
        bgmRef.current.muted = nextMuted
      }
    }
    window.addEventListener('pokedex-pref-update', handlePrefUpdate)
    return () => {
      window.removeEventListener('pokedex-pref-update', handlePrefUpdate)
    }
  }, [])

  const fireflies = useMemo(() => Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    dur: `${10 + Math.random() * 15}s`
  })), [])

  const leaves = useMemo(() => Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 120 - 20}%`, // Start randomly across the top edge
    delay: `${Math.random() * 15}s`, 
    dur: `${12 + Math.random() * 10}s`, // Drift duration
    type: Math.random() > 0.4 ? 'leaf-green' : 'leaf-pink' 
  })), [])

  useEffect(() => {
    bgmRef.current = new Audio(littlerootBgm)
    bgmRef.current.loop = true
    bgmRef.current.preload = 'none'
    
    let savedVol = 50
    try {
      const vol = localStorage.getItem('pokedex-bgm-volume')
      if (vol !== null) savedVol = Number(vol)
    } catch {}
    bgmRef.current.volume = (savedVol / 100) * 0.3

    if (window.location.hash === '#footer-note') {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    }

    return () => {
      if (beginTimeoutRef.current) {
        clearTimeout(beginTimeoutRef.current)
      }
      if (bgmRef.current) {
        bgmRef.current.pause()
      }
    }
  }, [])

  useEffect(() => {
    if (bgmRef.current) {
      bgmRef.current.muted = isMuted
    }
  }, [isMuted])

  const appStateRef = useRef({ hasStarted: false, isStarting: false });
  appStateRef.current = { hasStarted, isStarting };

  useEffect(() => {
    if (bgmRef.current) {
      if (!hasStarted && !isStarting) {
        const playPromise = bgmRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(e => {
            if (e.name !== 'AbortError') console.warn('BGM autoplay blocked', e);
          });
        }
      } else {
        bgmRef.current.pause()
      }
    }
  }, [hasStarted, isStarting])

  useEffect(() => {
    const handleInteraction = () => {
      const { hasStarted, isStarting } = appStateRef.current;
      if (bgmRef.current && bgmRef.current.paused && !hasStarted && !isStarting) {
        const playPromise = bgmRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      }
    }
    window.addEventListener('click', handleInteraction)
    window.addEventListener('keydown', handleInteraction)
    return () => {
      window.removeEventListener('click', handleInteraction)
      window.removeEventListener('keydown', handleInteraction)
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
    window.dispatchEvent(new CustomEvent('pokedex-reset'))
  }

  function handleToggleNightMode() {
    playClick()
    const nextNight = !isNightMode
    setIsNightMode(nextNight)
    window.dispatchEvent(new CustomEvent('pokedex-pref-update', {
      detail: { isNightMode: nextNight }
    }))
  }

  const isIntroOrEncounter = !hasStarted || showWildEncounter;

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <main className={`world ${hasStarted ? 'world--active' : ''} ${isNightMode ? 'world--night' : ''}`}>
      
      {isIntroOrEncounter && (
        <>
          <div className="world-stars"></div>
          
          <div className="world-particles" aria-hidden="true">
            {isNightMode && fireflies.map(ff => (
              <div 
                key={`ff-${ff.id}`} 
                className="firefly" 
                style={{ 
                  top: ff.top, 
                  left: ff.left, 
                  animationDelay: ff.delay, 
                  '--drift-duration': ff.dur 
                }} 
              />
            ))}
            {!isNightMode && leaves.map(leaf => (
              <div
                key={`leaf-${leaf.id}`}
                className={`leaf ${leaf.type}`}
                style={{
                  left: leaf.left,
                  animationDelay: leaf.delay,
                  '--fall-duration': leaf.dur
                }}
              />
            ))}
          </div>
        </>
      )}

      {hasStarted ? (
        showWildEncounter ? (
          <WildEncounterIntro onComplete={() => setShowWildEncounter(false)} isNightMode={isNightMode} />
        ) : (
          <>
            <PokedexHeader 
              onReset={handleReset} 
              isMenuOpen={isMenuOpen} 
              toggleMenu={() => setIsMenuOpen(!isMenuOpen)} 
            />
            <PokeNav isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
            <PortfolioMainSection />
          </>
        )
      ) : (
        <div className={`intro-layout ${isStarting ? 'intro-layout--transitioning' : ''}`}>
          <div className="dancing-pokemon-container" aria-hidden="true">
            {isNightMode ? (
              <>
                <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/35.gif" alt="Clefairy" className="dancer dancer-left" />
                <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/302.gif" alt="Sableye" className="dancer dancer-right" />
              </>
            ) : (
              <>
                <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/272.gif" alt="Ludicolo" className="dancer dancer-left" />
                <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/182.gif" alt="Bellossom" className="dancer dancer-right" />
              </>
            )}
          </div>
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

          <button
            type="button"
            className={`theme-toggle theme-toggle--intro ${isNightMode ? 'theme-toggle--night' : 'theme-toggle--day'}`}
            onClick={handleToggleNightMode}
            aria-label="Toggle Day/Night Mode"
            title={isNightMode ? "Switch to Day Route" : "Switch to Night Route"}
          >
            <div className="theme-toggle-slider">
              <div className="theme-toggle-icon"></div>
            </div>
          </button>

          {isStarting ? <div className="start-transition-overlay" aria-hidden="true"></div> : null}
        </div>
      )}
    </main>
    {hasStarted && !showWildEncounter && <FloatingOakChat />}
    </>
  )
}

export default App
