import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import usePokedexSound from '../hooks/usePokedexSound';
import HTMLFlipBook from 'react-pageflip';
import Draggable from 'react-draggable';
import { JOURNAL_ENTRIES } from '../constants/portfolioData';
import '../assets/styles/journalModal.css';

const Page = React.forwardRef((props, ref) => {
  return (
    <div className={`jrnl-page ${props.className || ''}`} ref={ref}>
      <div className="jrnl-page-content">
        {props.children}
      </div>
    </div>
  );
});

// A wrapper component to isolate native touch events from react-pageflip
// and preserve scroll position across react-pageflip re-renders.
const ScrollableContent = ({ pageId, scrollPositions, children }) => {
  const scrollRef = useRef(null);
  const guardRef = useRef(null);
  const savedScrollRef = useRef(0); // mirror of scrollPositions for the rAF loop

  // Active scroll guardian: runs at 60fps and immediately restores
  // scroll position if the browser resets it unexpectedly.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const guard = () => {
      const saved = savedScrollRef.current;
      // If we have a meaningful saved position but the element is near 0, restore immediately
      if (saved > 30 && el.scrollTop < 5) {
        el.scrollTop = saved;
      }
      guardRef.current = requestAnimationFrame(guard);
    };

    guardRef.current = requestAnimationFrame(guard);

    // Stop events before react-pageflip's listeners catch them
    const stopBubble = (e) => e.stopPropagation();

    el.addEventListener('touchstart', stopBubble, { passive: true });
    el.addEventListener('touchmove', stopBubble, { passive: true });
    el.addEventListener('touchend', stopBubble, { passive: true });
    el.addEventListener('mousedown', stopBubble);
    el.addEventListener('mousemove', stopBubble);
    el.addEventListener('mouseup', stopBubble);
    el.addEventListener('pointerdown', stopBubble);
    el.addEventListener('pointermove', stopBubble);
    el.addEventListener('pointerup', stopBubble);
    el.addEventListener('wheel', stopBubble);

    return () => {
      cancelAnimationFrame(guardRef.current);
      el.removeEventListener('touchstart', stopBubble);
      el.removeEventListener('touchmove', stopBubble);
      el.removeEventListener('touchend', stopBubble);
      el.removeEventListener('mousedown', stopBubble);
      el.removeEventListener('mousemove', stopBubble);
      el.removeEventListener('mouseup', stopBubble);
      el.removeEventListener('pointerdown', stopBubble);
      el.removeEventListener('pointermove', stopBubble);
      el.removeEventListener('pointerup', stopBubble);
      el.removeEventListener('wheel', stopBubble);
    };
  }, []);

  const handleScroll = (e) => {
    const el = e.target;
    if (!el) return;

    const currentTop = el.scrollTop;
    const saved = savedScrollRef.current;

    // If scrollTop is near 0 but we had a saved position > 30, this is a layout reset — ignore it
    if (currentTop < 5 && saved > 30) {
      return;
    }

    // Save the genuine user scroll position to both the ref map and local mirror
    savedScrollRef.current = currentTop;
    scrollPositions.current[pageId] = currentTop;
  };

  return (
    <div className="jrnl-content-scrollable" ref={scrollRef} onScroll={handleScroll}>
      {children}
    </div>
  );
};

function JournalModal({ isOpen, onClose }) {
  const { playClick } = usePokedexSound();
  const bookRef = useRef(null);
  const draggableRef = useRef(null);
  const scrollPositions = useRef({});
  const [isUvMode, setIsUvMode] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        playClick();
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, playClick]);

  if (!isOpen) return null;

  const pages = [
    /* Cover Page */
    <Page key="cover-front" className="jrnl-page-cover jrnl-page-front">
      <div className="jrnl-cover-corner jrnl-cover-corner-tl"></div>
      <div className="jrnl-cover-corner jrnl-cover-corner-tr"></div>
      <div className="jrnl-cover-corner jrnl-cover-corner-bl"></div>
      <div className="jrnl-cover-corner jrnl-cover-corner-br"></div>
      <div className="jrnl-cover-border"></div>
      <div className="jrnl-cover-inner">
        <h1 className="jrnl-cover-title">TRAINER'S<br />JOURNAL</h1>
        <div className="jrnl-cover-emblem">
          <svg viewBox="0 0 100 100" className="book-emblem-svg">
            <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M 6 50 A 44 44 0 0 1 94 50" fill="none" stroke="currentColor" strokeWidth="4" />
            <line x1="6" y1="50" x2="94" y2="50" stroke="currentColor" strokeWidth="4" />
            <circle cx="50" cy="50" r="16" fill="#291a0c" stroke="currentColor" strokeWidth="4" />
            <circle cx="50" cy="50" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path d="M 25 25 A 35 35 0 0 1 75 25" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        </div>
        <p className="jrnl-cover-subtitle">KANTO ROUTE • EST.2004</p>
      </div>
    </Page>,

    /* Inside Cover */
    <Page key="cover-inside" className="jrnl-page-inside-cover">
      <div className="jrnl-spine-shadow-left"></div>
      <div className="jrnl-property-box">
        <p className="jrnl-property-text">Property of: Mark Ivanbern</p>
        <p className="jrnl-property-text">If found, please return to Littleroot Town.</p>
      </div>
    </Page>,

    /* Table of Contents */
    <Page key="toc" className="jrnl-page-toc">
      <div className="jrnl-spine-shadow-right"></div>
      <h2 className="jrnl-toc-title">Table of Contents</h2>
      <ul className="jrnl-toc-list">
        {JOURNAL_ENTRIES.map((entry, idx) => (
          <li key={entry.id}>
            <button
              onClick={() => {
                playClick();
                if (bookRef.current) {
                  bookRef.current.pageFlip().turnToPage(4 + (idx * 2));
                }
              }}
            >
              <span className="jrnl-toc-text">{entry.title}</span>
              <span className="jrnl-toc-dots"></span>
              <span className="jrnl-toc-page">{3 + (idx * 2)}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="jrnl-page-number" style={{ right: '30px' }}>1</div>
    </Page>,

    /* Blank Page opposite ToC */
    <Page key="notes">
      <div className="jrnl-spine-shadow-left"></div>
      <div className="jrnl-notes-area">
        <p className="jrnl-notes-hint">-- NOTES --</p>
      </div>
      <div className="jrnl-page-number" style={{ left: '30px' }}>2</div>
    </Page>,

    /* Journal Entries */
    ...JOURNAL_ENTRIES.flatMap((entry, idx) => [
      /* Left Page: Meta */
      <Page key={`${entry.id}-left`} className="jrnl-page-left jrnl-stain-left">
        <div className="jrnl-spine-shadow-right"></div>
        <header className="jrnl-page-header">
          <span className="jrnl-entry-id">LOG: {entry.id}</span>
          <span className="jrnl-entry-date">{entry.date}</span>
        </header>
        <h2 className="jrnl-entry-title">{entry.title}</h2>
        <div className="jrnl-meta-section">
          <p className="jrnl-platform-tag">PLATFORM: {entry.platform === 'Coming Soon' ? 'LOCAL LOG' : entry.platform}</p>
          <div className="jrnl-tags-grid">
            {entry.tags.map((tag) => (
              <span key={tag} className="jrnl-tag-pill">#{tag}</span>
            ))}
          </div>
        </div>
        <div className="jrnl-page-number" style={{ right: '30px' }}>{3 + (idx * 2)}</div>
      </Page>,

      /* Right Page: Content */
      <Page key={`${entry.id}-right`} className="jrnl-page-right jrnl-stain-right">
        <div className="jrnl-spine-shadow-left"></div>
        <ScrollableContent 
          pageId={entry.id} 
          scrollPositions={scrollPositions}
        >
          {entry.content ? (
            entry.content.map((sec, idx) => (
              <section key={idx} className="jrnl-section">
                {sec.section && <h3 className="jrnl-section-title">{sec.section}</h3>}
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="jrnl-paragraph">{p}</p>
                ))}
                {sec.media && (
                  <div className="jrnl-taped-media">
                    <div className="jrnl-tape"></div>
                    <img src={sec.media.src} alt={sec.media.alt} />
                    {sec.media.caption && <p className="jrnl-media-caption">{sec.media.caption}</p>}
                  </div>
                )}
                {sec.uvText && (
                  <p className="jrnl-uv-text">{sec.uvText}</p>
                )}
                {idx < entry.content.length - 1 && (
                  <div className="jrnl-thematic-divider">
                    <svg viewBox="0 0 100 100" width="30" height="30" opacity="0.3">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="6" />
                      <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="6" />
                      <circle cx="50" cy="50" r="12" fill="currentColor" />
                    </svg>
                  </div>
                )}
              </section>
            ))
          ) : (
            <div className="jrnl-section">
              <p className="jrnl-paragraph">{entry.summary}</p>
              {entry.url && (
                <a className="jrnl-link" href={entry.url} target="_blank" rel="noreferrer">
                  Read Full Article →
                </a>
              )}
              {!entry.url && <p className="jrnl-paragraph jrnl-soon">More details coming soon...</p>}
            </div>
          )}
        </ScrollableContent>
        <div className="jrnl-page-number" style={{ left: '30px' }}>{4 + (idx * 2)}</div>
      </Page>
    ]),

    /* Ending Page Left */
    <Page key="ending-left" className="jrnl-page-left">
      <div className="jrnl-spine-shadow-right"></div>
      <div className="jrnl-notes-area" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <h2 style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', color: '#6e5a45', textAlign: 'center', opacity: 0.7, lineHeight: '1.6' }}>
          -- END OF LOGS --
          <br /><br />
          To be continued...
        </h2>
      </div>
      <div className="jrnl-page-number" style={{ left: '30px' }}>{3 + (JOURNAL_ENTRIES.length * 2)}</div>
    </Page>,

    /* Ending Page Right */
    <Page key="ending-right" className="jrnl-page-right">
      <div className="jrnl-spine-shadow-left"></div>
      <div className="jrnl-page-number" style={{ right: '30px' }}>{4 + (JOURNAL_ENTRIES.length * 2)}</div>
    </Page>,

    /* Back Cover Inside */
    <Page key="back-inside" className="jrnl-page-inside-cover">
      <div className="jrnl-spine-shadow-right"></div>
    </Page>,

    /* Back Cover Outside */
    <Page key="back-outside" className="jrnl-page-cover jrnl-page-back">
      <div className="jrnl-cover-corner jrnl-cover-corner-tl"></div>
      <div className="jrnl-cover-corner jrnl-cover-corner-tr"></div>
      <div className="jrnl-cover-corner jrnl-cover-corner-bl"></div>
      <div className="jrnl-cover-corner jrnl-cover-corner-br"></div>
      <div className="jrnl-cover-border"></div>
      <div className="jrnl-cover-inner">
        <div className="jrnl-cover-back-logo">
          <svg viewBox="0 0 100 100" width="50" height="50" className="book-emblem-svg">
            <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M 6 50 A 44 44 0 0 1 94 50" fill="none" stroke="currentColor" strokeWidth="4" />
            <line x1="6" y1="50" x2="94" y2="50" stroke="currentColor" strokeWidth="4" />
            <circle cx="50" cy="50" r="16" fill="#291a0c" stroke="currentColor" strokeWidth="4" />
            <circle cx="50" cy="50" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </div>
      </div>
    </Page>
  ];

  const handlePointerUpdate = (clientX, clientY) => {
    if (isUvMode) {
      document.documentElement.style.setProperty('--mouse-x', `${clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${clientY}px`);
    }
  };

  const modalContent = (
    <div
      className={`jrnl-modal-overlay ${isUvMode ? 'jrnl-uv-active' : ''}`}
      onMouseMove={(e) => handlePointerUpdate(e.clientX, e.clientY)}
      onTouchMove={(e) => handlePointerUpdate(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchStart={(e) => handlePointerUpdate(e.touches[0].clientX, e.touches[0].clientY)}
    >
      {isUvMode && <div className="jrnl-uv-spotlight"></div>}
      <Draggable handle=".jrnl-drag-handle" nodeRef={draggableRef}>
        <div className="jrnl-book-wrapper" ref={draggableRef} style={{ position: 'relative', zIndex: 10 }}>
          <div className="jrnl-book-controls" style={{ position: 'relative', zIndex: 1000 }}>
            <div className="jrnl-drag-handle">☰ DRAG BOOK ☰</div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className={`jrnl-uv-btn ${isUvMode ? 'jrnl-uv-btn--on' : ''}`}
                onClick={() => { playClick(); setIsUvMode(!isUvMode); }}
                aria-label="Toggle UV Flashlight"
              >
                🔦 UV
              </button>
              <button
                className="jrnl-close-book"
                onClick={() => { playClick(); onClose(); }}
                aria-label="Close Journal Book"
              >
                CLOSE
              </button>
            </div>
          </div>

          <HTMLFlipBook
            width={400}
            height={600}
            size="fixed"
            minWidth={300}
            maxWidth={600}
            minHeight={400}
            maxHeight={800}
            maxShadowOpacity={0.5}
            showCover={true}
            mobileScrollSupport={false}
            useMouseEvents={false}
            flippingTime={600}
            className="jrnl-flipbook"
            ref={bookRef}
            usePortrait={true}
          >
            {pages}
          </HTMLFlipBook>
        </div>
      </Draggable>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}

export default JournalModal;
