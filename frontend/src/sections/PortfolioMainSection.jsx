import profileAvatar from '../assets/Profile.png'

function PortfolioMainSection() {
  return (
    <div className="portfolio-layout">
      <section className="profile-shell" id="about" aria-label="Developer profile">
        <div className="profile-card-media" aria-hidden="true">
          <div className="profile-avatar">
            <img src={profileAvatar} alt="" className="profile-avatar-image" />
          </div>
          <p className="profile-id">ID: #001</p>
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

      <section className="info-block" id="skills">
        <h2>Skills</h2>
        <p>React, JavaScript, TypeScript, Tailwind, REST APIs, and UI engineering.</p>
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
