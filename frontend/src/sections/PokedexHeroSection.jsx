import PokedexDevice from '../components/PokedexDevice'
import {
  POKEDEX_PROFILE,
} from '../constants/portfolioData'

function PokedexHeroSection() {
  return (
    <section className="pokedex-stage">
      <PokedexDevice profile={POKEDEX_PROFILE} />
    </section>
  )
}

export default PokedexHeroSection
