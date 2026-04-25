import { useEffect, useRef, useState } from 'react'

const NAV_ITEMS = [
  { href: '#about', label: 'ABOUT' },
  { href: '#skills', label: 'SKILLS' },
  { href: '#experience', label: 'EXPERIENCE' },
  { href: '#certifications', label: 'CERTIFICATIONS' },
  { href: '#projects', label: 'PROJECTS' },
  { href: '#contact', label: 'CONTACT' },
]

const MOBILE_BREAKPOINT_PX = 640

function PokedexHeader({ onReset, isNightMode, onToggleNightMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isHeaderHidden, setIsHeaderHidden] = useState(false)
  const lastScrollYRef = useRef(0)
  const pendingScrollYRef = useRef(0)
  const rafIdRef = useRef(0)
  const isTickingRef = useRef(false)

  useEffect(() => {
    function handleEscapeKey(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    function handleResize() {
      if (window.innerWidth > MOBILE_BREAKPOINT_PX) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscapeKey)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('keydown', handleEscapeKey)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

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

  function toggleMenu() {
    const nextMenuOpen = !isMenuOpen

    if (nextMenuOpen) {
      setIsHeaderHidden(false)
    }

    setIsMenuOpen(nextMenuOpen)
  }

  function closeMenu() {
    setIsMenuOpen(false)
  }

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
          <span className="brand-light brand-light--red"></span>
          <span className="brand-light brand-light--amber"></span>
          <span className="brand-light brand-light--green"></span>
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
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav
        id="mobile-main-nav"
        className={`portfolio-nav ${isMenuOpen ? 'portfolio-nav--open' : ''}`}
        aria-label="Main sections"
      >
        {NAV_ITEMS.map((item) => (
          <a key={item.label} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default PokedexHeader
