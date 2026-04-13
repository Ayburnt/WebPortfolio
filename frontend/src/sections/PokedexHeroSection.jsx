import PokedexDevice from '../components/PokedexDevice'
import {
  POKEDEX_ACTIONS,
  POKEDEX_PROFILE,
  POKEDEX_SKILLS,
} from '../constants/portfolioData'

function PokedexHeroSection() {
  return (
    <section className="pokedex-stage">
      <PokedexDevice
        profile={POKEDEX_PROFILE}
        skills={POKEDEX_SKILLS}
        actions={POKEDEX_ACTIONS}
      />
    </section>
  )
}

export default PokedexHeroSection
