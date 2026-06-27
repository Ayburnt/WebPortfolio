import { useEffect, useRef, useState, lazy, Suspense, useCallback } from 'react'
import profileAvatar from '../assets/Profile.png'
import pokeballClosed from '../assets/pokeball-closed.png'
import pokeballOpen from '../assets/pokeball-open.png'
import pokeballShake01 from '../assets/pokeball-shake-01.png'
import pokeballShake02 from '../assets/pokeball-shake-02.png'
import pokeballShake03 from '../assets/pokeball-shake-03.png'
import vfxCaptureBurstRing from '../assets/vfx-capture-burst-ring.png'
import vfxImpactSmokePoof from '../assets/vfx-impact-smoke-poof.png'
import vfxThrowSpeedLines from '../assets/vfx-throw-speed-lines.png'
import ProjectPCBox from '../components/ProjectPCBox'
import ContactSection from './ContactSection'
import useRevealOnScroll from '../hooks/useRevealOnScroll'
import '../assets/styles/journalModal.css'
import JournalModal from '../components/JournalModal'

const ProjectPokedexModal = lazy(() => import('../components/ProjectPokedexModal'))
const SaveGameDialog = lazy(() => import('../components/SaveGameDialog'))
import usePokedexSound from '../hooks/usePokedexSound'
import {
  CERTIFICATION_ENTRIES,
  EDUCATION_ENTRIES,
  EMPTY_BADGE_SLOTS,
  EXPERIENCE_ENTRIES,
  JOURNAL_ENTRIES,
  PROJECT_ENTRIES,
  RESUME_URL,
  SKILL_CAROUSEL_ITEMS,
} from '../constants/portfolioData'

const CAPTURE_THROW_DURATION_MS = 920
const BALL_OPEN_DURATION_MS = 360
const BALL_SHAKE_DURATION_MS = 2000
const BALL_CAPTURE_CONFIRM_DURATION_MS = 520
const BALL_RETURN_DURATION_MS = 420
const BALL_RELEASE_DURATION_MS = 560

function PortfolioMainSection() {
  const [activeSkillIndex, setActiveSkillIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [isJournalOpen, setIsJournalOpen] = useState(false)
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false)
  const [selectedBadge, setSelectedBadge] = useState(null)
  const { playClick } = usePokedexSound()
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

  // Swipe State
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)
  const minSwipeDistance = 50

  const handleCloseJournal = useCallback(() => {
    setIsJournalOpen(false)
  }, [])

  const [profileRef, profileVisible] = useRevealOnScroll()
  const [skillsRef, skillsVisible] = useRevealOnScroll()
  const [experienceRef, experienceVisible] = useRevealOnScroll()
  const [educationRef, educationVisible] = useRevealOnScroll()
  const [certificationsRef, certificationsVisible] = useRevealOnScroll()
  const [journalRef, journalVisible] = useRevealOnScroll()
  const [projectsRef, projectsVisible] = useRevealOnScroll()
  const [contactRef, contactVisible] = useRevealOnScroll()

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

  const handleTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (touchStart === null || touchEnd === null) {
      setTouchStart(null)
      setTouchEnd(null)
      return
    }

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe) showNextSkill()
    if (isRightSwipe) showPreviousSkill()

    setTouchStart(null)
    setTouchEnd(null)
  }

  const handleMouseDown = (e) => {
    setTouchEnd(null)
    setTouchStart(e.clientX)
  }

  const handleMouseMove = (e) => {
    if (touchStart !== null) {
      setTouchEnd(e.clientX)
    }
  }

  const handleMouseUp = () => {
    handleTouchEnd()
    setTouchStart(null)
  }

  const handleMouseLeave = () => {
    if (touchStart !== null) {
      handleTouchEnd()
      setTouchStart(null)
    }
  }

  function getProjectLinkProps(url) {
    if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
      return {
        target: '_blank',
        rel: 'noreferrer',
      }
    }

    return {}
  }

  function renderProjectAction(url, label, isPrimary = false) {
    const isUnavailable = !url || url === 'null'
    if (isUnavailable) {
      return (
        <span
          className={`project-action project-action--locked ${isPrimary ? 'project-action--primary-locked' : ''}`}
          aria-label={`${label} not available`}
          title={`${label} not available`}
        >
          🔒 {label}
        </span>
      )
    }
    return (
      <a
        className={`project-action ${isPrimary ? 'project-action--primary' : ''}`}
        href={url}
        {...getProjectLinkProps(url)}
      >
        {label}
      </a>
    )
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
        setShakeFrameIndex(0)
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
      <section ref={profileRef} className={`profile-shell reveal-block ${profileVisible ? 'reveal-block--visible' : ''}`} id="about" aria-label="Developer profile">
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
            <div>
              <p className="profile-kicker">DEVELOPER PROFILE</p>
              <h1 style={{ marginTop: '8px' }}>Mark Ivanbern Loque</h1>
            </div>

            <div className="journal-layout-wrapper">
              <div className="journal-tooltip">Trainer's Journal</div>
              <div className="journal-book-container">
                <button 
                  type="button" 
                  className="closed-journal-book"
                  onClick={() => {
                    try { if (playClick) playClick(); } catch (e) {}
                    setIsJournalOpen(true);
                  }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    e.currentTarget.style.setProperty('--x', `${x}%`);
                    e.currentTarget.style.setProperty('--y', `${y}%`);
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.setProperty('--x', '50%');
                    e.currentTarget.style.setProperty('--y', '50%');
                  }}
                  aria-label="Open Trainer's Journal"
                >
                  <div className="book-spine"></div>
                  <div className="book-cover">
                    <span className="book-title">Trainer's<br/>Journal</span>
                    <div className="book-emblem">
                      <svg viewBox="0 0 100 100" className="book-emblem-svg">
                        <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="4" />
                        <path d="M 6 50 A 44 44 0 0 1 94 50" fill="none" stroke="currentColor" strokeWidth="4" />
                        <line x1="6" y1="50" x2="94" y2="50" stroke="currentColor" strokeWidth="4" />
                        <circle cx="50" cy="50" r="16" fill="#3a2c1f" stroke="currentColor" strokeWidth="4" />
                        <circle cx="50" cy="50" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
                        <path d="M 25 25 A 35 35 0 0 1 75 25" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                      </svg>
                    </div>
                  </div>
                  <div className="book-pages-edge"></div>
                </button>
              </div>
            </div>
          </div>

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
              <strong>1Y+</strong>
              <span>EXPERIENCE</span>
            </article>
          </div>

          <button
            type="button"
            className="resume-download-btn"
            aria-label="View Trainer Data"
            onClick={(e) => {
              e.preventDefault();
              setIsSaveDialogOpen(true);
            }}
          >
            ↓ TRAINER DATA
          </button>
        </div>
      </section>

      <section ref={skillsRef} className={`skills-shell reveal-block ${skillsVisible ? 'reveal-block--visible' : ''}`} id="skills" aria-labelledby="skills-title">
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

          <div
            className="skills-viewport"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
          >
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

      <section ref={experienceRef} className={`experience-shell reveal-block ${experienceVisible ? 'reveal-block--visible' : ''}`} id="experience" aria-labelledby="experience-title">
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

      <section ref={educationRef} className={`education-shell reveal-block ${educationVisible ? 'reveal-block--visible' : ''}`} id="education" aria-labelledby="education-title">
        <header className="education-intro">
          <h2 id="education-title">Trainer Academy</h2>
          <p>Education & Training Background</p>
        </header>

        <div className="education-list">
          {EDUCATION_ENTRIES.map((entry) => (
            <article
              className="education-card"
              key={`${entry.degree}-${entry.school}`}
              aria-label={`${entry.degree} at ${entry.school}`}
            >
              <div className="education-card-head">
                <div className="education-icon" aria-hidden="true">
                  EDU
                </div>

                <div className="education-meta">
                  <h3>{entry.degree}</h3>
                  <p className="education-school">{entry.school}</p>
                  <p className="education-details">{entry.period}</p>
                </div>

                <p className="education-badge">{entry.status}</p>
              </div>

              <div className="education-highlights">
                <h4>Key Highlights:</h4>
                <ul>
                  {entry.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section ref={certificationsRef} className={`certifications-shell reveal-block ${certificationsVisible ? 'reveal-block--visible' : ''}`} id="certifications" aria-labelledby="certifications-title">
        <header className="certifications-intro">
          <h2 id="certifications-title">Certification Badges</h2>
          <p>Verified Credentials</p>
        </header>

        <div className="badge-case-grid" aria-label="Gym Badges">
          {CERTIFICATION_ENTRIES.map((cert) => (
            <button
              key={cert.id}
              type="button"
              className="badge-slot earned"
              style={{ '--badge-glow': cert.badge?.glow, '--badge-color': cert.badge?.color }}
              onClick={() => {
                try { if (playClick) playClick(); } catch (e) {}
                setSelectedBadge(cert);
              }}
            >
              <div className="badge-icon">
                {cert.badge?.image ? (
                  <img src={cert.badge.image} alt={cert.badge.badgeName} className="badge-sprite" />
                ) : (
                  <div dangerouslySetInnerHTML={{ __html: cert.badge?.iconSvg }} />
                )}
              </div>
              <div className="badge-tooltip">
                <h4>{cert.name}</h4>
                <p>{cert.issuer} • {cert.issued}</p>
                <span className="verify-text">Click to Inspect</span>
              </div>
            </button>
          ))}
          {[...Array(EMPTY_BADGE_SLOTS)].map((_, i) => (
            <div key={`empty-${i}`} className="badge-slot empty">
              <span>?</span>
            </div>
          ))}
        </div>
      </section>



      <section ref={projectsRef} className={`projects-shell reveal-block ${projectsVisible ? 'reveal-block--visible' : ''}`} id="projects" aria-labelledby="projects-title">
        <header className="projects-intro">
          <h2 id="projects-title">Captured Projects</h2>
          <p>Projects (PC Storage System)</p>
        </header>

        <ProjectPCBox projects={PROJECT_ENTRIES} onWithdraw={setSelectedProject} />
      </section>

      <div ref={contactRef} className={`reveal-block ${contactVisible ? 'reveal-block--visible' : ''}`}>
        <ContactSection />
      </div>

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectPokedexModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

        {isSaveDialogOpen && (
          <SaveGameDialog
            isOpen={isSaveDialogOpen}
            onClose={() => setIsSaveDialogOpen(false)}
            fileUrl={RESUME_URL}
          />
        )}

        <JournalModal
          isOpen={isJournalOpen}
          onClose={handleCloseJournal}
        />
      </Suspense>

      {selectedBadge && (
        <div className="badge-modal-overlay" onClick={() => setSelectedBadge(null)}>
          <div className="badge-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="badge-modal-close"
              onClick={() => {
                try { if (playClick) playClick(); } catch (e) {}
                setSelectedBadge(null);
              }}
              aria-label="Close badge description"
            >
              X
            </button>
            <div className="badge-modal-header" style={{ background: selectedBadge.badge?.color, boxShadow: `0 0 20px ${selectedBadge.badge?.glow}` }}>
              <div className="badge-modal-icon">
                {selectedBadge.badge?.image ? (
                  <img src={selectedBadge.badge.image} alt="" className="badge-modal-sprite" />
                ) : (
                  <div dangerouslySetInnerHTML={{ __html: selectedBadge.badge?.iconSvg }} />
                )}
              </div>
            </div>
            <div className="badge-modal-content">
              <h3>{selectedBadge.badge?.badgeName || selectedBadge.name}</h3>
              <p className="badge-modal-name">{selectedBadge.name}</p>
              <p className="badge-modal-meta">ISSUED BY: {selectedBadge.issuer} ({selectedBadge.issued})</p>
              
              <div className="badge-modal-skills">
                <h4>VALIDATED SKILLS:</h4>
                <div className="badge-modal-skills-grid">
                  {selectedBadge.skills.map((skill) => (
                    <span key={skill} className="badge-modal-skill-pill">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="badge-modal-actions">
                <a
                  href={selectedBadge.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="badge-modal-btn badge-modal-btn--verify"
                  onClick={() => { try { if (playClick) playClick(); } catch (e) {} }}
                >
                  VERIFY CREDENTIAL
                </a>
                <button
                  type="button"
                  className="badge-modal-btn badge-modal-btn--close"
                  onClick={() => {
                    try { if (playClick) playClick(); } catch (e) {}
                    setSelectedBadge(null);
                  }}
                >
                  CLOSE CASE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PortfolioMainSection
