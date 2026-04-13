import InfoCard from '../components/InfoCard'
import { PORTFOLIO_SECTIONS } from '../constants/portfolioData'

function PortfolioInfoSection() {
  return (
    <section className="content-grid" id="projects">
      {PORTFOLIO_SECTIONS.map((section) => (
        <InfoCard
          key={section.title}
          id={section.id}
          title={section.title}
          body={section.body}
        />
      ))}
    </section>
  )
}

export default PortfolioInfoSection
