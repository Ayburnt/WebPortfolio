import { useEffect, useState, useRef } from 'react';
import usePokedexSound from '../hooks/usePokedexSound';
import '../assets/styles/projectModal.css'; // Let's use a new CSS file for this to keep it clean

function ProjectPokedexModal({ project, onClose }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTypewriterComplete, setIsTypewriterComplete] = useState(false);
  const { playClick, playCry } = usePokedexSound();
  const modalRef = useRef(null);

  // Play cry when project changes
  useEffect(() => {
    if (project) {
      playCry();
    }
  }, [project, playCry]);

  // Typewriter effect
  useEffect(() => {
    if (!project) return;

    setDisplayedText('');
    setIsTypewriterComplete(false);
    let currentIndex = 0;
    const fullText = project.description;

    const intervalId = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText((prev) => prev + fullText.charAt(currentIndex));
        currentIndex++;
      } else {
        clearInterval(intervalId);
        setIsTypewriterComplete(true);
      }
    }, 40); // 40ms per character

    return () => clearInterval(intervalId);
  }, [project]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && project) {
        playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, playClick]);

  if (!project) return null;

  return (
    <div className="pdex-modal-overlay" onClick={onClose}>
      <div 
        className="pdex-modal-device" 
        onClick={(e) => e.stopPropagation()}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdex-modal-title"
      >
        <button 
          className="pdex-modal-close" 
          onClick={() => { playClick(); onClose(); }}
          aria-label="Close Pokédex entry"
        >
          X
        </button>

        <div className="pdex-modal-hinge"></div>

        <div className="pdex-modal-content">
          {/* Top Panel (Image and ID) */}
          <div className="pdex-top-panel">
            <div className="pdex-image-screen-container">
              <div className="pdex-image-lights">
                <span className="pdex-light-red"></span>
                <span className="pdex-light-yellow"></span>
              </div>
              <div className="pdex-image-screen">
                {project.image ? (
                  <img src={project.image} alt={project.title} className="pdex-project-image" loading="lazy" />
                ) : (
                  <div className="pdex-no-image">No Image Data</div>
                )}
              </div>
              <div className="pdex-image-screen-controls">
                <div className="pdex-screen-button"></div>
                <div className="pdex-screen-speaker">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>

            <div className="pdex-basic-info">
              <h2 id="pdex-modal-title">{project.title}</h2>
              <div className="pdex-id-badge">No. {project.id}</div>
              <div className="pdex-category">Type: {project.category}</div>
              
              <div className="pdex-tech-grid">
                {project.stack.map(tech => (
                  <span key={tech} className="pdex-tech-pill">{tech}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Panel (Description and Action Buttons) */}
          <div className="pdex-bottom-panel">
            <div className="pdex-text-screen" style={{ maxHeight: '180px', overflowY: 'auto' }}>
              <p>{displayedText}<span className="pdex-cursor">▼</span></p>
              
              {isTypewriterComplete && project.contributions && (
                <div className="pdex-contributions-section" style={{ marginTop: '15px', borderTop: '1px dashed #1a3d24', paddingTop: '10px', animation: 'pdexFadeIn 0.5s ease forwards' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontFamily: "'Press Start 2P', cursive", fontSize: '11px', color: '#1a3d24', letterSpacing: '1px' }}>WHAT I DID:</h4>
                  <ul style={{ margin: 0, paddingLeft: '20px', listStyleType: 'square', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {project.contributions.map((c, i) => (
                      <li key={i} style={{ fontFamily: "'VT323', monospace", fontSize: '20px', color: '#111', textTransform: 'uppercase', lineHeight: '1.2' }}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pdex-actions">
              <div className="pdex-dpad">
                <div className="pdex-dpad-up"></div>
                <div className="pdex-dpad-right"></div>
                <div className="pdex-dpad-down"></div>
                <div className="pdex-dpad-left"></div>
                <div className="pdex-dpad-center"></div>
              </div>
              
              <div className="pdex-action-buttons">
                {project.liveUrl && project.liveUrl !== 'null' && (
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="pdex-btn pdex-btn-primary"
                    onClick={playClick}
                  >
                    LIVE
                  </a>
                )}
                {project.codeUrl && project.codeUrl !== 'null' && (
                  <a 
                    href={project.codeUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="pdex-btn pdex-btn-secondary"
                    onClick={playClick}
                  >
                    CODE
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectPokedexModal;
