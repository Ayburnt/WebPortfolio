import { useEffect, useRef, useState } from 'react'
import profileAvatar from '../assets/Profile.png'
import { EXPERIENCE_ENTRIES, SKILL_CAROUSEL_ITEMS } from '../constants/portfolioData'

const CAPTURE_THROW_DURATION_MS = 920
const BALL_RETURN_DURATION_MS = 420

function PortfolioMainSection() {
  const [activeSkillIndex, setActiveSkillIndex] = useState(0)
  const [isThrowingBall, setIsThrowingBall] = useState(false)
  const [isReturningBall, setIsReturningBall] = useState(false)
  const [isAvatarCaught, setIsAvatarCaught] = useState(false)
  const captureTimeoutRef = useRef(null)
  const ballReturnTimeoutRef = useRef(null)
  const skillsCount = SKILL_CAROUSEL_ITEMS.length

  useEffect(() => {
    const autoSlideInterval = setInterval(() => {
      setActiveSkillIndex((current) => (current + 1) % skillsCount)
    }, 5000)

    return () => {
      clearInterval(autoSlideInterval)
    }
  }, [skillsCount])

  useEffect(() => {
    return () => {
      if (captureTimeoutRef.current) {
        clearTimeout(captureTimeoutRef.current)
      }
      if (ballReturnTimeoutRef.current) {
        clearTimeout(ballReturnTimeoutRef.current)
      }
    }
  }, [])

  function showPreviousSkill() {
    setActiveSkillIndex((current) => (current - 1 + skillsCount) % skillsCount)
  }

  function showNextSkill() {
    setActiveSkillIndex((current) => (current + 1) % skillsCount)
  }

  function showSkillAtIndex(index) {
    setActiveSkillIndex(index)
  }

  function handlePokeballAction() {
    if (isThrowingBall || isReturningBall) {
      return
    }

    if (isAvatarCaught) {
      setIsAvatarCaught(false)
      return
    }

    setIsThrowingBall(true)
    setIsReturningBall(false)

    captureTimeoutRef.current = setTimeout(() => {
      setIsAvatarCaught(true)
      setIsThrowingBall(false)
      setIsReturningBall(true)

      ballReturnTimeoutRef.current = setTimeout(() => {
        setIsReturningBall(false)
      }, BALL_RETURN_DURATION_MS)
    }, CAPTURE_THROW_DURATION_MS)
  }

  return (
    <div className="portfolio-layout">
      <section className="profile-shell" id="about" aria-label="Developer profile">
        <div className={`profile-card-media ${isAvatarCaught ? 'profile-card-media--captured' : ''}`}>
          <div className={`profile-avatar ${isAvatarCaught ? 'profile-avatar--caught' : ''}`}>
            <img src={profileAvatar} alt="" className="profile-avatar-image" />
          </div>

          <div className="profile-capture-ui">
            <button
              type="button"
              className={`pokeball-throw ${isThrowingBall ? 'pokeball-throw--active' : ''} ${isReturningBall ? 'pokeball-throw--returning' : ''}`}
              aria-label={isAvatarCaught ? 'Release captured avatar' : 'Throw Pokeball to capture avatar'}
              onClick={handlePokeballAction}
              disabled={isThrowingBall || isReturningBall}
            >
              <span className="pokeball-throw-core" aria-hidden="true"></span>
            </button>

            <p className="capture-status" aria-live="polite">
              {isThrowingBall
                ? 'Throwing...'
                : isReturningBall
                  ? 'Returning...'
                  : isAvatarCaught
                    ? 'Click Pokeball to release'
                    : 'Throw Pokeball'}
            </p>
          </div>

          <p className="profile-id">{isAvatarCaught ? 'STATUS: CAUGHT' : 'ID: #001'}</p>
        </div>

        <div className="profile-card-content">
          <p className="profile-kicker">DEVELOPER PROFILE</p>
          <h1>Mark Ivanbern Loque</h1>

          <div className="profile-tags">
            <span>WEB</span>
            <span>DEVELOPER</span>
          </div>

          <p>
            Full-stack developer passionate about creating elegant solutions and
            bringing ideas to life through code.
          </p>
          <p>
            Specialized in modern web technologies and always eager to learn new
            skills and frameworks.
          </p>

          <div className="profile-stats" aria-label="Project and skills statistics">
            <article>
              <strong>7+</strong>
              <span>PROJECTS</span>
            </article>
            <article>
              <strong>15+</strong>
              <span>SKILLS</span>
            </article>
            <article>
              <strong>1Y</strong>
              <span>EXPERIENCE</span>
            </article>
          </div>
        </div>
      </section>

      <section className="skills-shell" id="skills" aria-labelledby="skills-title">
        <header className="skills-intro">
          <h2 id="skills-title">Skills</h2>
          <p>Tech stack and core capabilities</p>
        </header>

        <div className="skills-carousel" aria-label="Skills carousel" aria-roledescription="carousel">
          <button
            type="button"
            className="skills-control skills-control--prev"
            onClick={showPreviousSkill}
            aria-label="Show previous skill"
          >
            {'<'}
          </button>

          <div className="skills-viewport">
            <div
              className="skills-track"
              style={{ transform: `translateX(-${activeSkillIndex * 100}%)` }}
            >
              {SKILL_CAROUSEL_ITEMS.map((skill, index) => (
                <article
                  className="skills-slide"
                  key={`${skill.title}-${skill.level}`}
                  aria-hidden={index !== activeSkillIndex}
                >
                  <div className="skills-slide-head">
                    <h3>{skill.title}</h3>
                    <p className="skills-slide-level">{skill.level}</p>
                  </div>

                  <p className="skills-slide-summary">{skill.summary}</p>

                  <ul className="skills-stack" aria-label={`${skill.title} technologies`}>
                    {skill.stack.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="skills-control skills-control--next"
            onClick={showNextSkill}
            aria-label="Show next skill"
          >
            {'>'}
          </button>
        </div>

        <div className="skills-dots" aria-label="Skills carousel position">
          {SKILL_CAROUSEL_ITEMS.map((skill, index) => (
            <button
              key={`dot-${skill.title}`}
              type="button"
              className={`skills-dot ${index === activeSkillIndex ? 'skills-dot--active' : ''}`}
              onClick={() => showSkillAtIndex(index)}
              aria-label={`Go to ${skill.title}`}
            ></button>
          ))}
        </div>
      </section>

      <section className="experience-shell" id="experience" aria-labelledby="experience-title">
        <header className="experience-intro">
          <h2 id="experience-title">Experience</h2>
          <p>Work History and Achievements</p>
        </header>

        <div className="experience-list">
          {EXPERIENCE_ENTRIES.map((entry) => (
            <article
              className="experience-card"
              key={`${entry.role}-${entry.company}-${entry.period}`}
              aria-label={`${entry.role} at ${entry.company}`}
            >
              <div className="experience-card-head">
                <div className="experience-icon" aria-hidden="true">
                  XP
                </div>

                <div className="experience-meta">
                  <h3>{entry.role}</h3>
                  <p className="experience-company">{entry.company}</p>
                  <p className="experience-details">
                    {entry.period}
                    <span aria-hidden="true"> | </span>
                    {entry.location}
                  </p>
                </div>

                <p className="experience-level">{entry.level}</p>
              </div>

              <p className="experience-summary">{entry.summary}</p>

              <div className="experience-achievements">
                <h4>Key Achievements:</h4>
                <ul>
                  {entry.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="info-block" id="projects">
        <h2>Projects</h2>
        <p>Portfolio experiences, web apps, and interactive tools built for speed.</p>
      </section>

      <section className="info-block" id="contact">
        <h2>Contact</h2>
        <p>Email: mark@example.com</p>
      </section>
    </div>
  )
}

export default PortfolioMainSection
