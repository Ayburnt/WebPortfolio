import { useEffect, useState, useRef } from 'react'
import profileAvatar from '../assets/Profile.png'

export default function WildEncounterIntro({ onComplete }) {
  const [phase, setPhase] = useState('flash')
  const [typedText, setTypedText] = useState('')
  const fullText = 'Wild MARK appeared!'
  const textIndex = useRef(0)
  const typingIntervalRef = useRef(null)

  useEffect(() => {
    // Check if we've already shown the intro this session
    if (sessionStorage.getItem('pokemonIntroPlayed')) {
      onComplete()
      return
    }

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
        if (p === 'text') {
          startTyping()
        }
        if (p === 'done') {
          sessionStorage.setItem('pokemonIntroPlayed', 'true')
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
    sessionStorage.setItem('pokemonIntroPlayed', 'true')
    onComplete()
  }

  if (phase === 'done' || sessionStorage.getItem('pokemonIntroPlayed')) {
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
      <div className="encounter-battle-scene">
        {/* Arena floor */}
        <div className="encounter-arena">
          <div className="arena-base" />
        </div>

        {/* Enemy Sprite (Mark) */}
        <div className="encounter-sprite-wrapper">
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
