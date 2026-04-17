function PokedexDevice({ profile, onBegin, isStarting, onButtonClick }) {
  function handleBegin() {
    if (isStarting) {
      return
    }

    if (typeof onButtonClick === 'function') {
      onButtonClick()
    }

    if (typeof onBegin === 'function') {
      onBegin()
    }
  }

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

        <div className="screen-start" aria-label="Tap to start prompt">
          <button
            type="button"
            className={`screen-start-button ${isStarting ? 'screen-start-button--engaged' : ''}`}
            onClick={handleBegin}
            disabled={isStarting}
          >
            {isStarting ? 'Loading Dex...' : 'Tap to Begin!'}
          </button>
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
