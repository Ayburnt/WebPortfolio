const NAV_ITEMS = [
  { href: '#about', label: 'ABOUT' },
  { href: '#skills', label: 'SKILLS' },
  { href: '#projects', label: 'PROJECTS' },
  { href: '#contact', label: 'CONTACT' },
]

function PokedexHeader() {
  return (
    <header className="portfolio-header" aria-label="Portfolio navigation">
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
          POKEDEX PORTFOLIO
        </a>
      </div>

      <nav className="portfolio-nav" aria-label="Main sections">
        {NAV_ITEMS.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default PokedexHeader
