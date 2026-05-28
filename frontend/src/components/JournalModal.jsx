import { useEffect, useRef } from 'react';
import usePokedexSound from '../hooks/usePokedexSound';
import '../assets/styles/journalModal.css';

function JournalModal({ journal, onClose }) {
  const { playClick } = usePokedexSound();
  const modalRef = useRef(null);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && journal) {
        playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [journal, onClose, playClick]);

  if (!journal) return null;

  return (
    <div className="jrnl-modal-overlay" onClick={onClose}>
      <div 
        className="jrnl-modal-device" 
        onClick={(e) => e.stopPropagation()}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="jrnl-modal-title"
      >
        <button 
          className="jrnl-modal-close" 
          onClick={() => { playClick(); onClose(); }}
          aria-label="Close Journal Entry"
        >
          X
        </button>

        <div className="jrnl-modal-screen">
          <header className="jrnl-modal-header">
            <span className="jrnl-modal-id">LOG: {journal.id}</span>
            <span className="jrnl-modal-date">{journal.date}</span>
          </header>

          <div className="jrnl-modal-scrollable">
            <h2 id="jrnl-modal-title" className="jrnl-modal-title">{journal.title}</h2>
            
            <div className="jrnl-meta-row">
              <span className="jrnl-platform-tag">PLATFORM: {journal.platform === 'Coming Soon' ? 'LOCAL LOG' : journal.platform}</span>
              <div className="jrnl-tags-grid">
                {journal.tags.map((tag) => (
                  <span key={tag} className="jrnl-tag-pill">#{tag}</span>
                ))}
              </div>
            </div>

            <div className="jrnl-divider"></div>

            <div className="jrnl-content-body">
              {journal.content && journal.content.map((sec, idx) => (
                <section key={idx} className="jrnl-section">
                  {sec.section && <h3 className="jrnl-section-title">{sec.section}</h3>}
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="jrnl-paragraph">{p}</p>
                  ))}
                </section>
              ))}
            </div>
          </div>

          <footer className="jrnl-modal-footer">
            <span className="jrnl-footer-hint">PRESS ESC OR CLICK X TO RETURN</span>
            <div className="jrnl-footer-decorations">
              <span className="jrnl-dot green"></span>
              <span className="jrnl-dot yellow"></span>
              <span className="jrnl-dot red"></span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default JournalModal;
