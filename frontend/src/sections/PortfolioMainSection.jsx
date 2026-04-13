import { useEffect, useRef, useState } from 'react'
import profileAvatar from '../assets/Profile.png'
import pokeballClosed from '../assets/pokeball-closed.png'
import pokeballOpen from '../assets/pokeball-open.png'
import pokeballShake01 from '../assets/pokeball-shake-01.png'
import pokeballShake02 from '../assets/pokeball-shake-02.png'
import pokeballShake03 from '../assets/pokeball-shake-03.png'
import vfxCaptureBurstRing from '../assets/vfx-capture-burst-ring.png'
import vfxImpactSmokePoof from '../assets/vfx-impact-smoke-poof.png'
import vfxThrowSpeedLines from '../assets/vfx-throw-speed-lines.png'
import { EXPERIENCE_ENTRIES, SKILL_CAROUSEL_ITEMS } from '../constants/portfolioData'

const CAPTURE_THROW_DURATION_MS = 920
const BALL_OPEN_DURATION_MS = 360
const BALL_SHAKE_DURATION_MS = 2000
const BALL_CAPTURE_CONFIRM_DURATION_MS = 520
const BALL_RETURN_DURATION_MS = 420
const BALL_RELEASE_DURATION_MS = 560

function PortfolioMainSection() {
  const [activeSkillIndex, setActiveSkillIndex] = useState(0)
  const [isThrowingBall, setIsThrowingBall] = useState(false)
  const [isOpeningBall, setIsOpeningBall] = useState(false)
  const [isShakingBall, setIsShakingBall] = useState(false)
  const [isCaptureConfirmed, setIsCaptureConfirmed] = useState(false)
  const [isReleasingBall, setIsReleasingBall] = useState(false)
  const [isReturningBall, setIsReturningBall] = useState(false)
  const [isAvatarCaught, setIsAvatarCaught] = useState(false)
  const [shakeFrameIndex, setShakeFrameIndex] = useState(0)
  const captureTimeoutRef = useRef(null)
  const openTimeoutRef = useRef(null)
  const shakeTimeoutRef = useRef(null)
  const confirmTimeoutRef = useRef(null)
  const releaseTimeoutRef = useRef(null)
  const ballReturnTimeoutRef = useRef(null)
  const skillsCount = SKILL_CAROUSEL_ITEMS.length
  const shakeSprites = [pokeballShake01, pokeballShake02, pokeballShake03]

  useEffect(() => {
    const autoSlideInterval = setInterval(() => {
      setActiveSkillIndex((current) => (current + 1) % skillsCount)
    }, 5000)

    return () => {
      clearInterval(autoSlideInterval)
    }
  }, [skillsCount])

  useEffect(() => {
    if (!isShakingBall) {
      setShakeFrameIndex(0)
      return
    }

    const shakeSpriteInterval = setInterval(() => {
      setShakeFrameIndex((current) => (current + 1) % shakeSprites.length)
    }, 110)

    return () => {
      clearInterval(shakeSpriteInterval)
    }
  }, [isShakingBall, shakeSprites.length])

  useEffect(() => {
    return () => {
      if (captureTimeoutRef.current) {
        clearTimeout(captureTimeoutRef.current)
      }
      if (openTimeoutRef.current) {
        clearTimeout(openTimeoutRef.current)
      }
      if (shakeTimeoutRef.current) {
        clearTimeout(shakeTimeoutRef.current)
      }
      if (confirmTimeoutRef.current) {
        clearTimeout(confirmTimeoutRef.current)
      }
      if (releaseTimeoutRef.current) {
        clearTimeout(releaseTimeoutRef.current)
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
    if (isThrowingBall || isOpeningBall || isShakingBall || isCaptureConfirmed || isReleasingBall || isReturningBall) {
      return
    }

    if (isAvatarCaught) {
      setIsReleasingBall(true)

      releaseTimeoutRef.current = setTimeout(() => {
        setIsReleasingBall(false)
      }, BALL_RELEASE_DURATION_MS)

      setIsAvatarCaught(false)
      return
    }

    setIsThrowingBall(true)
    setIsCaptureConfirmed(false)
    setIsReturningBall(false)

    captureTimeoutRef.current = setTimeout(() => {
      setIsThrowingBall(false)
      setIsAvatarCaught(true)
      setIsOpeningBall(true)

      openTimeoutRef.current = setTimeout(() => {
        setIsOpeningBall(false)
        setIsShakingBall(true)

        shakeTimeoutRef.current = setTimeout(() => {
          setIsShakingBall(false)
          setIsCaptureConfirmed(true)

          confirmTimeoutRef.current = setTimeout(() => {
            setIsCaptureConfirmed(false)
            setIsReturningBall(true)

            ballReturnTimeoutRef.current = setTimeout(() => {
              setIsReturningBall(false)
            }, BALL_RETURN_DURATION_MS)
          }, BALL_CAPTURE_CONFIRM_DURATION_MS)
        }, BALL_SHAKE_DURATION_MS)
      }, BALL_OPEN_DURATION_MS)
    }, CAPTURE_THROW_DURATION_MS)
  }

  const shouldShowThrowVfx = isThrowingBall
  const shouldShowImpactVfx = isOpeningBall
  const shouldShowCaptureRingVfx = isOpeningBall || isShakingBall
  const shouldShowCaptureConfirmVfx = isCaptureConfirmed
  const shouldShowReleaseVfx = isReleasingBall
  const currentPokeballSprite = isOpeningBall || isReleasingBall
    ? pokeballOpen
    : isShakingBall
      ? shakeSprites[shakeFrameIndex]
      : pokeballClosed

  return (
    <div className="portfolio-layout">
      <section className="profile-shell" id="about" aria-label="Developer profile">
        <div className={`profile-card-media ${isAvatarCaught ? 'profile-card-media--captured' : ''}`}>
          <div className={`profile-avatar ${isAvatarCaught ? 'profile-avatar--caught' : ''}`}>
            <img src={profileAvatar} alt="" className="profile-avatar-image" />
          </div>

          <div className="profile-capture-ui">
            <img
              src={vfxThrowSpeedLines}
              alt=""
              aria-hidden="true"
              draggable="false"
              className={`pokeball-vfx pokeball-vfx--speed ${shouldShowThrowVfx ? 'pokeball-vfx--visible' : ''}`}
            />
            <img
              src={vfxImpactSmokePoof}
              alt=""
              aria-hidden="true"
              draggable="false"
              className={`pokeball-vfx pokeball-vfx--impact ${shouldShowImpactVfx ? 'pokeball-vfx--visible' : ''}`}
            />
            <img
              src={vfxCaptureBurstRing}
              alt=""
              aria-hidden="true"
              draggable="false"
              className={`pokeball-vfx pokeball-vfx--burst ${shouldShowCaptureRingVfx ? 'pokeball-vfx--visible' : ''}`}
            />
            <img
              src={vfxCaptureBurstRing}
              alt=""
              aria-hidden="true"
              draggable="false"
              className={`pokeball-vfx pokeball-vfx--confirm ${shouldShowCaptureConfirmVfx ? 'pokeball-vfx--visible' : ''}`}
            />
            <img
              src={vfxCaptureBurstRing}
              alt=""
              aria-hidden="true"
              draggable="false"
              className={`pokeball-vfx pokeball-vfx--release ${shouldShowReleaseVfx ? 'pokeball-vfx--visible' : ''}`}
            />

            <button
              type="button"
              className={`pokeball-throw pokeball-throw--with-art ${isThrowingBall ? 'pokeball-throw--active' : ''} ${isOpeningBall || isShakingBall || isCaptureConfirmed ? 'pokeball-throw--caught-position' : ''} ${isOpeningBall ? 'pokeball-throw--opening' : ''} ${isShakingBall ? 'pokeball-throw--shaking' : ''} ${isCaptureConfirmed ? 'pokeball-throw--capture-confirmed' : ''} ${isReleasingBall ? 'pokeball-throw--releasing' : ''} ${isReturningBall ? 'pokeball-throw--returning' : ''}`}
              aria-label={isAvatarCaught ? 'Release captured avatar' : 'Throw Pokeball to capture avatar'}
              onClick={handlePokeballAction}
              disabled={isThrowingBall || isOpeningBall || isShakingBall || isCaptureConfirmed || isReleasingBall || isReturningBall}
            >
              <img
                src={currentPokeballSprite}
                alt=""
                className="pokeball-throw-sprite"
                aria-hidden="true"
                draggable="false"
              />
              <span className="pokeball-throw-core" aria-hidden="true"></span>
            </button>

            <p className="capture-status" aria-live="polite">
              {isThrowingBall
                ? 'Throwing...'
                : isOpeningBall
                  ? 'Opened!'
                  : isShakingBall
                    ? 'Shake... Shake...'
                : isCaptureConfirmed
                  ? 'Gotcha! Captured!'
                : isReleasingBall
                  ? 'Released!'
                : isReturningBall
                  ? 'Captured! Returning...'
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
