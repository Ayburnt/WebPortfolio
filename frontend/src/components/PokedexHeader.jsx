import { useEffect, useRef, useState } from 'react'
import useBatteryStatus from '../hooks/useBatteryStatus'

const NAV_ITEMS = [
  { href: '#about', label: 'ABOUT' },
  { href: '#skills', label: 'SKILLS' },
  { href: '#experience', label: 'EXPERIENCE' },
  { href: '#certifications', label: 'CERTIFICATIONS' },
  { href: '#projects', label: 'PROJECTS' },
  { href: '#contact', label: 'CONTACT' },
]

const MOBILE_BREAKPOINT_PX = 640

function PokedexHeader({ onReset, isMenuOpen, toggleMenu }) {
  const [isHeaderHidden, setIsHeaderHidden] = useState(false)
  const lastScrollYRef = useRef(0)
  const pendingScrollYRef = useRef(0)
  const rafIdRef = useRef(0)
  const isTickingRef = useRef(false)
  const { charging, level } = useBatteryStatus()

  let batteryStatus = 'high'
  if (charging) {
    batteryStatus = 'charging'
  } else if (level <= 0.20) {
    batteryStatus = 'low'
  } else if (level <= 0.50) {
    batteryStatus = 'medium'
  }

  useEffect(() => {
    function handleEscapeKey(event) {
      if (event.key === 'Escape' && isMenuOpen) {
        toggleMenu()
      }
    }

    function handleResize() {
      if (window.innerWidth > 640 && isMenuOpen) {
        toggleMenu()
      }
    }

    window.addEventListener('keydown', handleEscapeKey)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('keydown', handleEscapeKey)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMenuOpen, toggleMenu])

  useEffect(() => {
    lastScrollYRef.current = Math.max(window.scrollY, 0)

    function applyScrollState(currentScrollY) {
      const previousScrollY = lastScrollYRef.current

      if (currentScrollY <= 24) {
        setIsHeaderHidden(false)
        lastScrollYRef.current = currentScrollY
        return
      }

      if (!isMenuOpen && currentScrollY > previousScrollY + 4) {
        setIsHeaderHidden(true)
      } else if (currentScrollY < previousScrollY - 4) {
        setIsHeaderHidden(false)
      }

      lastScrollYRef.current = currentScrollY
    }

    function handleScroll() {
      pendingScrollYRef.current = Math.max(window.scrollY, 0)

      if (isTickingRef.current) {
        return
      }

      isTickingRef.current = true
      rafIdRef.current = window.requestAnimationFrame(() => {
        applyScrollState(pendingScrollYRef.current)
        isTickingRef.current = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current)
      }
      isTickingRef.current = false
    }
  }, [isMenuOpen])



  return (
    <header
      className={`portfolio-header ${isMenuOpen ? 'portfolio-header--menu-open' : ''} ${isHeaderHidden ? 'portfolio-header--hidden' : ''}`}
      aria-label="Portfolio navigation"
    >
      <div className="portfolio-header-brand">
        <div 
          className="brand-lens-shell" 
          role="button" 
          tabIndex={0} 
          onClick={onReset} 
          onKeyDown={(e) => e.key === 'Enter' && onReset?.()}
          aria-label="Restart Portfolio"
          style={{ cursor: 'pointer' }}
        >
          <div className="brand-lens"></div>
        </div>

        <div className="brand-lights" aria-hidden="true">
          <span 
            className={`brand-light brand-light--red ${batteryStatus === 'low' ? 'brand-light--flash-red' : 'brand-light--dim'}`}
            title={batteryStatus === 'low' ? `Battery Warning: Low (${Math.round(level * 100)}%)` : 'System OK'}
          ></span>
          <span 
            className={`brand-light brand-light--amber ${batteryStatus === 'medium' ? 'brand-light--active brand-light--amber' : 'brand-light--dim'}`}
            title={`Battery: Medium (${Math.round(level * 100)}%)`}
          ></span>
          <span 
            className={`brand-light brand-light--green ${batteryStatus === 'charging' ? 'brand-light--pulse-green' : batteryStatus === 'high' ? 'brand-light--active brand-light--green' : 'brand-light--dim'}`}
            title={batteryStatus === 'charging' ? `Charging (${Math.round(level * 100)}%)` : `Battery: High (${Math.round(level * 100)}%)`}
          ></span>
        </div>

        <a className="portfolio-title" href="#about">
          MY PORTFOLIO
        </a>
      </div>

      <button
        type="button"
        className={`menu-toggle ${isMenuOpen ? 'menu-toggle--open' : ''}`}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-main-nav"
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => {
          setIsHeaderHidden(false)
          toggleMenu()
        }}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  )
}

export default PokedexHeader
