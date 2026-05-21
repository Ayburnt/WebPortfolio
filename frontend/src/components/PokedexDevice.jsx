import { useState, useRef } from 'react'
import hoohSpritesheet from '../animation/Hooh.png'
import useBatteryStatus from '../hooks/useBatteryStatus'

function PokedexDevice({ profile, onBegin, isStarting, onButtonClick }) {
  const [feathers, setFeathers] = useState([])
  const featherIdRef = useRef(0)
  const { charging, level } = useBatteryStatus()

  let batteryStatus = 'high'
  if (charging) {
    batteryStatus = 'charging'
  } else if (level <= 0.20) {
    batteryStatus = 'low'
  }

  function handleHoohClick(e) {
    e.stopPropagation()
    const sparkleCount = 3 + Math.floor(Math.random() * 3) // 3-5 sparkles
    const sparkles = Array.from({ length: sparkleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 40 - 20,
      y: Math.random() * 10,
      delay: Math.random() * 0.3,
      size: 3 + Math.random() * 4,
    }))
    const newFeather = {
      id: featherIdRef.current++,
      left: Math.random() * 30 - 15,
      rotation: Math.random() * 30 - 15,
      sparkles,
    }
    setFeathers((prev) => [...prev, newFeather])

    // Remove feather after animation completes
    setTimeout(() => {
      setFeathers((prev) => prev.filter(f => f.id !== newFeather.id))
    }, 2500)
  }

  function handleBegin() {
    if (isStarting) {
      return
    }

    if (typeof onButtonClick === 'function') {
      onButtonClick()
    }

    if (typeof onBegin === 'function') {
      onBegin()
    }
  }

  return (
    <article className="pokedex" aria-label="Pokedex themed portfolio panel">
      <div className="pokedex-lid" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="pokedex-battery-indicator" aria-hidden="true">
        <span className="pokedex-battery-label">PWR</span>
        <div 
          className={`pokedex-battery-led pokedex-battery-led--${batteryStatus}`} 
          title={`Battery: ${Math.round(level * 100)}%${charging ? ' (Charging)' : ''}`}
        />
      </div>

      <div className="pokedex-dial-shell" aria-hidden="true">
        <div className="pokedex-dial"></div>
        <div className="pokedex-indicator"></div>
      </div>

      <div className="pokedex-screen">
        {/* Flying Ho-oh inside the screen */}
        <div className="hooh-flight-path" aria-hidden="true">
          <div
            className="hooh-sprite"
            style={{ backgroundImage: `url(${hoohSpritesheet})` }}
            onClick={handleHoohClick}
          />
          {feathers.map(feather => (
            <div
              key={feather.id}
              className="hooh-feather-group"
              style={{ '--offset': `${feather.left}px`, '--rot': `${feather.rotation}deg` }}
            >
              <div className="hooh-feather">
                <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
                  <defs>
                    <linearGradient id={`featherGold-${feather.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF7A0" />
                      <stop offset="30%" stopColor="#FFD700" />
                      <stop offset="60%" stopColor="#FFA500" />
                      <stop offset="100%" stopColor="#FF6B00" />
                    </linearGradient>
                  </defs>
                  <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" fill={`url(#featherGold-${feather.id})`} stroke="#CC7700" />
                  <line x1="16" y1="8" x2="2" y2="22" stroke="#CC7700" />
                  <line x1="17.5" y1="15" x2="9" y2="15" stroke="#CC7700" />
                </svg>
              </div>
              {feather.sparkles.map(sp => (
                <div
                  key={sp.id}
                  className="hooh-sparkle"
                  style={{
                    '--sp-x': `${sp.x}px`,
                    '--sp-y': `${sp.y}px`,
                    '--sp-delay': `${sp.delay}s`,
                    '--sp-size': `${sp.size}px`,
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        <p className="screen-label">{profile.label}</p>
        <h1>{profile.title}</h1>
        <p className="screen-copy">{profile.description}</p>

        <div className="screen-start" aria-label="Tap to start prompt">
          <button
            type="button"
            className={`screen-start-button ${isStarting ? 'screen-start-button--engaged' : ''}`}
            onClick={handleBegin}
            disabled={isStarting}
          >
            {isStarting ? 'Loading Dex...' : 'Tap to Begin!'}
          </button>
        </div>
      </div>

      <div className="pokedex-buttons" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </article>
  )
}

export default PokedexDevice
