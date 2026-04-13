import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { href: '#about', label: 'ABOUT' },
  { href: '#skills', label: 'SKILLS' },
  { href: '#experience', label: 'EXPERIENCE' },
  { href: '#projects', label: 'PROJECTS' },
  { href: '#contact', label: 'CONTACT' },
]

const MOBILE_BREAKPOINT_PX = 640

function PokedexHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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

  function toggleMenu() {
    setIsMenuOpen((current) => !current)
  }

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header
      className={`portfolio-header ${isMenuOpen ? 'portfolio-header--menu-open' : ''}`}
      aria-label="Portfolio navigation"
    >
      <div className="portfolio-header-brand">
        <div className="brand-lens-shell" aria-hidden="true">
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
