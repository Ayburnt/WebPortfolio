import PokedexDevice from '../components/PokedexDevice'
import {
  POKEDEX_PROFILE,
} from '../constants/portfolioData'

function PokedexHeroSection({ onBegin, isStarting }) {
  return (
    <section className="pokedex-stage">
      <PokedexDevice profile={POKEDEX_PROFILE} onBegin={onBegin} isStarting={isStarting} />
    </section>
  )
}

export default PokedexHeroSection
