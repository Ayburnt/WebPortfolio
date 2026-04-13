function PokedexDevice({ profile, skills, actions }) {
  return (
    <article className="pokedex" aria-label="Pokedex themed portfolio panel">
      <div className="pokedex-lid" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="pokedex-dial-shell" aria-hidden="true">
        <div className="pokedex-dial"></div>
        <div className="pokedex-indicator"></div>
      </div>

      <div className="pokedex-screen">
        <p className="screen-label">{profile.label}</p>
        <h1>{profile.title}</h1>
        <p className="screen-copy">{profile.description}</p>

        <ul className="screen-badges" aria-label="Core skills">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <div className="screen-actions">
          {actions.map((action) => (
            <a key={action.href} href={action.href}>
              {action.text}
            </a>
          ))}
        </div>
      </div>

      <div className="pokedex-buttons" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </article>
  )
}

export default PokedexDevice
