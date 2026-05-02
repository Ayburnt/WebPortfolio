import React, { useState, useEffect } from 'react';
import '../assets/styles/projectPCBox.css';
import usePokedexSound from '../hooks/usePokedexSound';

const BOX_SIZE = 30; // 6x5 grid

function ProjectPCBox({ projects, onWithdraw }) {
  const [slots, setSlots] = useState(() => {
    return Array.from({ length: BOX_SIZE }, (_, i) => projects[i] || null);
  });
  const [selectedProject, setSelectedProject] = useState(slots[0] || null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dropTargetIndex, setDropTargetIndex] = useState(null);
  const { playClick, playCry } = usePokedexSound();

  const [isSwitching, setIsSwitching] = useState(false);

  // Boot-up State
  const [isBooting, setIsBooting] = useState(false);
  const [hasBooted, setHasBooted] = useState(false);
  const [bootStep, setBootStep] = useState(0);
  const containerRef = React.useRef(null);

  // Release State
  const [showReleasePrompt, setShowReleasePrompt] = useState(false);
  const [releaseMessage, setReleaseMessage] = useState('');
  const [releasingIndex, setReleasingIndex] = useState(null);

  // Boot-up Effect
  useEffect(() => {
    if (hasBooted || isBooting) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsBooting(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasBooted, isBooting]);

  useEffect(() => {
    if (isBooting) {
      const timer1 = setTimeout(() => setBootStep(1), 0);
      const timer2 = setTimeout(() => setBootStep(2), 800);
      const timer3 = setTimeout(() => setBootStep(3), 1600);
      const timer4 = setTimeout(() => {
        setIsBooting(false);
        setHasBooted(true);
      }, 2400);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    }
  }, [isBooting]);

  // Release Handlers
  const handleReleaseClick = () => {
    setShowReleasePrompt(true);
  };

  const confirmRelease = () => {
    setShowReleasePrompt(false);
    if (!selectedProject) return;

    const indexToRelease = slots.findIndex(p => p && p.id === selectedProject.id);
    if (indexToRelease !== -1) {
      setReleasingIndex(indexToRelease);
      // Play a sound if available, otherwise just rely on animation
      
      setTimeout(() => {
        setReleaseMessage(`Bye-bye ${selectedProject.title}!`);
        const newSlots = [...slots];
        newSlots[indexToRelease] = null;
        setSlots(newSlots);
        setSelectedProject(null);
        setReleasingIndex(null);
        
        setTimeout(() => setReleaseMessage(''), 3000);
      }, 1000);
    }
  };

  const cancelRelease = () => {
    setShowReleasePrompt(false);
  };


  // Handle selection
  const handleSelect = (project) => {
    if (!project) return;
    if (selectedProject?.id === project.id) return;

    try { if (playClick) playClick(); } catch (e) { }
    try { if (playCry) playCry(); } catch (e) { }

    setIsSwitching(true);
    setSelectedProject(project);

    setTimeout(() => {
      setIsSwitching(false);
    }, 300);
  };

  // Drag and Drop Handlers
  const handleDragStart = (e, index) => {
    if (!slots[index]) {
      e.preventDefault();
      return;
    }
    setDraggedIndex(index);
    // Use setTimeout so the dragged element itself doesn't become invisible immediately
    setTimeout(() => {
      e.target.classList.add('pc-slot-dragging');
    }, 0);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault(); // Necessary to allow dropping
    if (draggedIndex === null || draggedIndex === index) return;
    setDropTargetIndex(index);
  };

  const handleDragLeave = () => {
    setDropTargetIndex(null);
  };

  const handleDrop = (e, index) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) {
      setDropTargetIndex(null);
      return;
    }

    try { if (playClick) playClick(); } catch (err) {}

    const newSlots = [...slots];
    // Swap the items
    const temp = newSlots[draggedIndex];
    newSlots[draggedIndex] = newSlots[index];
    newSlots[index] = temp;

    setSlots(newSlots);
    setDraggedIndex(null);
    setDropTargetIndex(null);
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove('pc-slot-dragging');
    setDraggedIndex(null);
    setDropTargetIndex(null);
  };

  return (
    <div className="pc-storage-container" ref={containerRef}>
      <div className="pc-monitor">
        <div className={`pc-screen ${hasBooted ? 'pc-screen-on' : ''}`}>
          
          {/* Boot Screen Overlay */}
          {(!hasBooted) && (
            <div className={`pc-boot-screen ${isBooting ? 'booting' : ''}`}>
              {bootStep >= 1 && <p>Booting up Mark's PC...</p>}
              {bootStep >= 2 && <p>Accessing Storage System...</p>}
              {bootStep >= 3 && <p>Loading Box 1...</p>}
              <div className="boot-cursor">_</div>
            </div>
          )}

          {/* Release Prompt Overlay */}
          {showReleasePrompt && (
            <div className="pc-release-prompt">
              <div className="pc-release-box">
                <p>Are you sure you want to release {selectedProject?.title}?</p>
                <div className="pc-release-actions">
                  <button onClick={confirmRelease} className="pc-btn-primary">YES</button>
                  <button onClick={cancelRelease} className="pc-btn-secondary">NO</button>
                </div>
              </div>
            </div>
          )}

          {/* Header */}
          <div className="pc-header">
            <h2>MARK'S PC: PROJECTS</h2>
            <div className="pc-box-nav">
              <button className="pc-box-btn">{'<'}</button>
              <span>BOX 1</span>
              <button className="pc-box-btn">{'>'}</button>
            </div>
          </div>

          {/* Left Side: Storage Grid */}
          <div className="pc-storage-grid">
            {slots.map((project, index) => (
              <div
                key={project ? project.id : `empty-${index}`}
                className={`pc-slot ${!project ? 'pc-slot--empty' : ''} ${selectedProject?.id === project?.id ? 'pc-slot--active' : ''} ${dropTargetIndex === index ? 'pc-slot--drop-target' : ''} ${releasingIndex === index ? 'pc-slot--releasing' : ''}`}
                onClick={() => handleSelect(project)}
                onMouseEnter={() => project && setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                title={project?.title || ''}
                draggable={!!project}
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, index)}
                onDragEnd={handleDragEnd}
              >
                {project ? (
                  project.image ? (
                    <img src={project.image} alt={project.title} className="pc-project-icon" />
                  ) : (
                    <span className="pc-project-initial">
                      {project.title.charAt(0).toUpperCase()}
                    </span>
                  )
                ) : (
                  <span className="pc-slot-empty-mark">?</span>
                )}
              </div>
            ))}
          </div>

          {/* Right Side: Details Panel */}
          <div className={`pc-details-panel ${isSwitching ? 'pc-details-switching' : ''}`}>
            {selectedProject ? (
              <>
                <div className="pc-detail-image-container">
                  {selectedProject.image ? (
                    <img src={selectedProject.image} alt={selectedProject.title} className="pc-detail-image" />
                  ) : (
                    <div className="pc-no-image">NO IMAGE DATA</div>
                  )}
                </div>

                <div className="pc-detail-info">
                  <h3>{selectedProject.title}</h3>
                  <p className="pc-detail-type">{selectedProject.category}</p>
                  <div className="pc-detail-desc">
                    {selectedProject.description}
                  </div>

                  <div className="pc-detail-stack">
                    {selectedProject.stack.map(tech => (
                      <span key={tech} className="pc-tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="pc-detail-actions">
                  <button 
                    className="pc-action-btn pc-btn-withdraw"
                    onClick={() => onWithdraw && onWithdraw(selectedProject)}
                  >
                    WITHDRAW
                  </button>
                  <button 
                    className="pc-action-btn pc-btn-release"
                    onClick={handleReleaseClick}
                  >
                    RELEASE
                  </button>

                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pc-action-btn pc-btn-primary"
                    >
                      LIVE VIEW
                    </a>
                  ) : (
                    <span className="pc-action-btn pc-btn-disabled">LOCKED</span>
                  )}

                  {selectedProject.codeUrl ? (
                    <a
                      href={selectedProject.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pc-action-btn pc-btn-secondary"
                    >
                      VIEW CODE
                    </a>
                  ) : (
                    <span className="pc-action-btn pc-btn-disabled">PRIVATE</span>
                  )}
                </div>
              </>
            ) : (
              <div className="pc-empty-state">
                {releaseMessage ? (
                  <div className="pc-release-message">
                    {releaseMessage}
                  </div>
                ) : (
                  "SELECT A PROJECT TO VIEW DATA"
                )}
              </div>
            )}
          </div>

          {/* Status Bar */}
          <div className="pc-status-bar">
            {hoveredProject ? `CURSOR: ${hoveredProject.title}` : selectedProject ? `SELECTED: ${selectedProject.title}` : 'IDLE...'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectPCBox;
