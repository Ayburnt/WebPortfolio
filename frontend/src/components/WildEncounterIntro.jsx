import { useEffect, useState, useRef } from 'react'
import profileAvatar from '../assets/Profile.png'
import encounterBgNight from '../assets/Encounter_Background.jpg'
import encounterBgDay from '../assets/Encounter_Background_Day.png'
import usePokedexSound from '../hooks/usePokedexSound'

export default function WildEncounterIntro({ onComplete, isNightMode }) {
  const [phase, setPhase] = useState('flash')
  const [typedText, setTypedText] = useState('')
  const fullText = 'Wild MARK appeared!'
  const textIndex = useRef(0)
  const typingIntervalRef = useRef(null)
  const { playCry } = usePokedexSound()

  useEffect(() => {

    const sequence = [
      { p: 'flash', t: 0 },
      { p: 'transition', t: 400 },
      { p: 'battle', t: 1200 },
      { p: 'text', t: 1800 },
      { p: 'hpbar', t: 2800 },
      { p: 'dismiss', t: 4200 },
      { p: 'done', t: 4800 },
    ]

    const timeouts = sequence.map(({ p, t }) =>
      setTimeout(() => {
        setPhase(p)
        if (p === 'battle') {
          // Add a slight delay for the cry to sync with sprite appearance
          setTimeout(() => playCry(), 300)
        }
        if (p === 'text') {
          startTyping()
        }
        if (p === 'done') {
          onComplete()
        }
      }, t)
    )

    return () => {
      timeouts.forEach(clearTimeout)
      if (typingIntervalRef.current) clearInterval(typingIntervalRef.current)
    }
  }, [onComplete])

  const startTyping = () => {
    typingIntervalRef.current = setInterval(() => {
      if (textIndex.current < fullText.length) {
        setTypedText(fullText.slice(0, textIndex.current + 1))
        textIndex.current += 1
      } else {
        clearInterval(typingIntervalRef.current)
      }
    }, 40)
  }

  const handleSkip = () => {
    onComplete()
  }

  if (phase === 'done') {
    return null
  }

  return (
    <div className={`wild-encounter-overlay phase-${phase}`}>
      {/* Skip button */}
      <button className="encounter-skip" onClick={handleSkip}>
        SKIP ►
      </button>

      {/* White Flash */}
      <div className="encounter-flash" />

      {/* Transition Strips */}
      <div className="encounter-strips">
        {[...Array(8)].map((_, i) => (
          <div key={i} className={`strip strip-${i % 2 === 0 ? 'left' : 'right'}`} />
        ))}
      </div>

      {/* Battle Scene */}
      <div 
        className={`encounter-battle-scene ${isNightMode ? 'is-night' : 'is-day'}`}
        style={{ 
          backgroundImage: `url(${isNightMode ? encounterBgNight : encounterBgDay})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Vignette for focus */}
        <div className="encounter-vignette" />

        {/* Ambient Particles */}
        <div className="encounter-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="particle" style={{ 
              '--p-x': `${Math.random() * 100}%`,
              '--p-y': `${Math.random() * 100}%`,
              '--p-delay': `${Math.random() * 5}s`,
              '--p-duration': `${3 + Math.random() * 4}s`
            }} />
          ))}
        </div>

        {/* Enemy Sprite (Mark) */}
        <div className="encounter-sprite-wrapper">
          <div className="encounter-sprite-shadow" />
          <img src={profileAvatar} alt="Wild Mark" className="encounter-sprite" />
        </div>

        {/* Enemy HP Panel */}
        <div className="encounter-hp-panel">
          <div className="hp-header">
            <span className="hp-name">MARK</span>
            <span className="hp-level">Lv22</span>
          </div>
          <div className="hp-bar-container">
            <span className="hp-label">HP</span>
            <div className="hp-bar-track">
              <div className="hp-bar-fill" />
            </div>
          </div>
        </div>
      </div>

      {/* Text Box */}
      <div className="encounter-textbox">
        <p>{typedText}</p>
        {phase === 'hpbar' || phase === 'dismiss' ? <span className="text-cursor">▼</span> : null}
      </div>
    </div>
  )
}
