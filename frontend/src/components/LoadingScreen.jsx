import { useEffect, useState } from 'react'

const LOADING_MESSAGES = [
  'Loading Pokédex data...',
  'Establishing connection...',
  'Syncing trainer profile...',
  'Ready!',
]

function LoadingScreen({ onComplete }) {
  const [messageIndex, setMessageIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isDismissing, setIsDismissing] = useState(false)

  useEffect(() => {
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 30)

    // Cycle through messages
    const messageTimers = LOADING_MESSAGES.map((_, i) => {
      if (i === 0) return null
      return setTimeout(() => {
        setMessageIndex(i)
      }, i * 500)
    })

    // Dismiss after loading completes
    const dismissTimer = setTimeout(() => {
      setIsDismissing(true)
      setTimeout(() => {
        onComplete()
      }, 500)
    }, 1800)

    return () => {
      clearInterval(progressInterval)
      messageTimers.forEach((t) => t && clearTimeout(t))
      clearTimeout(dismissTimer)
    }
  }, [onComplete])

  return (
    <div className={`loading-screen ${isDismissing ? 'loading-screen--dismiss' : ''}`}>
      <div className="loading-content">
        <div className="loading-pokeball" aria-hidden="true">
          <div className="loading-pokeball-top"></div>
          <div className="loading-pokeball-center">
            <div className="loading-pokeball-button"></div>
          </div>
          <div className="loading-pokeball-bottom"></div>
        </div>

        <p className="loading-message">{LOADING_MESSAGES[messageIndex]}</p>

        <div className="loading-progress-track">
          <div
            className="loading-progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="loading-hint">Please don't turn off the power!</p>
      </div>
    </div>
  )
}

export default LoadingScreen
