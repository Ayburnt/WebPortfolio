import './assets/styles/pokedex.css'
import FooterSection from './sections/FooterSection'
import PokedexHeroSection from './sections/PokedexHeroSection'
import PortfolioInfoSection from './sections/PortfolioInfoSection'

function App() {
  return (
    <main className="world">
      <PokedexHeroSection />
      <PortfolioInfoSection />
      <FooterSection />
    </main>
  )
}

export default App
