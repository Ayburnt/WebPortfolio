import PokedexDevice from '../components/PokedexDevice'
import {
  POKEDEX_PROFILE,
} from '../constants/portfolioData'

function PokedexHeroSection({ onBegin, isStarting, onButtonClick }) {
  return (
    <section className="pokedex-stage">
      <PokedexDevice profile={POKEDEX_PROFILE} onBegin={onBegin} isStarting={isStarting} onButtonClick={onButtonClick} />
    </section>
  )
}

export default PokedexHeroSection
