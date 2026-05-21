import React, { useState, useEffect } from 'react';
import '../assets/styles/projectPCBox.css';
import usePokedexSound from '../hooks/usePokedexSound';

// Import Box Assets
import box1Bg from '../assets/mypc/Box1-Background.png';
import box1Header from '../assets/mypc/Box1-Header.png';
import box2Bg from '../assets/mypc/Box2-Background.png';
import box2Header from '../assets/mypc/Box2-Header.png';

const BOX_SIZE = 30; // 6x5 grid
const NUM_BOXES = 2;

function ProjectPCBox({ projects, onWithdraw }) {
  const [currentBox, setCurrentBox] = useState(0);
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem('pokedex-view-mode') || 'grid';
    } catch {
      return 'grid';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('pokedex-view-mode', viewMode);
    } catch {}
  }, [viewMode]);

  useEffect(() => {
    const handlePrefUpdate = (e) => {
      const { viewMode: nextViewMode } = e.detail || {};
      if (nextViewMode !== undefined && nextViewMode !== viewMode) {
        setViewMode(nextViewMode);
      }
    };
    window.addEventListener('pokedex-pref-update', handlePrefUpdate);
    return () => {
      window.removeEventListener('pokedex-pref-update', handlePrefUpdate);
    };
  }, [viewMode]);

  const [boxes, setBoxes] = useState(() => {
    const initialBoxes = Array.from({ length: NUM_BOXES }, () => Array(BOX_SIZE).fill(null));
    // Initial distribution of projects into boxes
    projects.forEach((p, i) => {
      const boxIdx = Math.floor(i / BOX_SIZE);
      const slotIdx = i % BOX_SIZE;
      if (boxIdx < NUM_BOXES) {
        initialBoxes[boxIdx][slotIdx] = p;
      }
    });
    return initialBoxes;
  });

  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [draggedInfo, setDraggedInfo] = useState(null); // { boxIndex, slotIndex }
  const [dropTargetIndex, setDropTargetIndex] = useState(null);
  const { playClick, playCry } = usePokedexSound();

  const [isSwitching, setIsSwitching] = useState(false);

  // Boot-up State
  const [isBooting, setIsBooting] = useState(false);
  const [hasBooted, setHasBooted] = useState(false);
  const [bootStep, setBootStep] = useState(0);
  const containerRef = React.useRef(null);
  const boxSwitchTimerRef = React.useRef(null);

  // Release State
  const [showReleasePrompt, setShowReleasePrompt] = useState(false);
  const [releaseMessage, setReleaseMessage] = useState('');
  const [releasingSlot, setReleasingSlot] = useState(null); // { boxIndex, slotIndex }

  // Touch Drag State
  const [touchDraggedInfo, setTouchDraggedInfo] = useState(null);
  const [touchPos, setTouchPos] = useState({ x: 0, y: 0 });
  const [isTouchMoving, setIsTouchMoving] = useState(false);

  // Assets Mapping
  const boxAssets = [
    { bg: box1Bg, header: box1Header, name: 'BOX 1' },
    { bg: box2Bg, header: box2Header, name: 'BOX 2' },
  ];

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
        // Select first project in first box if exists
        const firstProject = boxes[0].find(p => p !== null);
        if (firstProject) setSelectedProject(firstProject);
      }, 2400);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    }
  }, [isBooting, boxes]);

  // Release Handlers
  const handleReleaseClick = () => {
    setShowReleasePrompt(true);
  };

  const confirmRelease = () => {
    setShowReleasePrompt(false);
    if (!selectedProject) return;

    let targetBoxIdx = -1;
    let targetSlotIdx = -1;

    boxes.forEach((box, bIdx) => {
      const sIdx = box.findIndex(p => p && p.id === selectedProject.id);
      if (sIdx !== -1) {
        targetBoxIdx = bIdx;
        targetSlotIdx = sIdx;
      }
    });

    if (targetBoxIdx !== -1) {
      setReleasingSlot({ boxIndex: targetBoxIdx, slotIndex: targetSlotIdx });
      
      setTimeout(() => {
        setReleaseMessage(`Bye-bye ${selectedProject.title}!`);
        const newBoxes = [...boxes];
        newBoxes[targetBoxIdx] = [...newBoxes[targetBoxIdx]];
        newBoxes[targetBoxIdx][targetSlotIdx] = null;
        
        setBoxes(newBoxes);
        setSelectedProject(null);
        setReleasingSlot(null);
        
        setTimeout(() => setReleaseMessage(''), 3000);
      }, 1000);
    }
  };

  const cancelRelease = () => {
    setShowReleasePrompt(false);
  };

  // Box Navigation
  const handleNextBox = () => {
    try { if (playClick) playClick(); } catch (e) {}
    setIsSwitching(true);
    setTimeout(() => {
      setCurrentBox((prev) => (prev + 1) % boxes.length);
      setIsSwitching(false);
    }, 150);
  };

  const handlePrevBox = () => {
    try { if (playClick) playClick(); } catch (e) {}
    setIsSwitching(true);
    setTimeout(() => {
      setCurrentBox((prev) => (prev - 1 + boxes.length) % boxes.length);
      setIsSwitching(false);
    }, 150);
  };

  // Move Project to another Box
  const handleMoveToBox = (targetBoxIndex) => {
    if (!draggedInfo) return;
    
    const { boxIndex: sourceBoxIndex, slotIndex: sourceSlotIndex } = draggedInfo;
    if (sourceBoxIndex === targetBoxIndex) return;

    const newBoxes = [...boxes];
    newBoxes[sourceBoxIndex] = [...newBoxes[sourceBoxIndex]];
    newBoxes[targetBoxIndex] = [...newBoxes[targetBoxIndex]];

    const project = newBoxes[sourceBoxIndex][sourceSlotIndex];
    
    // Find first empty slot in target box
    const emptySlotIndex = newBoxes[targetBoxIndex].findIndex(slot => slot === null);
    
    if (emptySlotIndex !== -1) {
      newBoxes[sourceBoxIndex][sourceSlotIndex] = null;
      newBoxes[targetBoxIndex][emptySlotIndex] = project;
      setBoxes(newBoxes);
      try { if (playClick) playClick(); } catch (err) {}
      
      // Visual feedback: switch to the box the item was moved to
      setIsSwitching(true);
      setTimeout(() => {
        setCurrentBox(targetBoxIndex);
        setIsSwitching(false);
      }, 150);
    } else {
      // Box is full - maybe show a status message instead of alert for better UX
      console.log("Box is full!");
    }
    
    setDraggedInfo(null);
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
  const handleDragStart = (e, slotIndex) => {
    if (!boxes[currentBox][slotIndex]) {
      e.preventDefault();
      return;
    }
    setDraggedInfo({ boxIndex: currentBox, slotIndex });
    setTimeout(() => {
      e.target.classList.add('pc-slot-dragging');
    }, 0);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (!draggedInfo || (draggedInfo.boxIndex === currentBox && draggedInfo.slotIndex === index)) return;
    setDropTargetIndex(index);
  };

  const handleDragLeave = () => {
    setDropTargetIndex(null);
  };

  const handleDrop = (e, index) => {
    e.preventDefault();
    if (!draggedInfo) return;

    if (draggedInfo.boxIndex === currentBox && draggedInfo.slotIndex === index) {
      setDropTargetIndex(null);
      return;
    }

    try { if (playClick) playClick(); } catch (err) {}

    const newBoxes = [...boxes];
    newBoxes[draggedInfo.boxIndex] = [...newBoxes[draggedInfo.boxIndex]];
    newBoxes[currentBox] = [...newBoxes[currentBox]];

    // Swap items between boxes/slots
    const temp = newBoxes[draggedInfo.boxIndex][draggedInfo.slotIndex];
    newBoxes[draggedInfo.boxIndex][draggedInfo.slotIndex] = newBoxes[currentBox][index];
    newBoxes[currentBox][index] = temp;

    setBoxes(newBoxes);
    setDraggedInfo(null);
    setDropTargetIndex(null);
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove('pc-slot-dragging');
    setDraggedInfo(null);
    setDropTargetIndex(null);
  };

  // Touch Handlers for Mobile Drag and Drop
  const handleTouchStart = (e, slotIndex) => {
    const project = boxes[currentBox][slotIndex];
    if (!project) return;

    // Prevent default to stop scrolling while dragging
    // e.preventDefault(); // Might interfere with clicks, handled in touchMove

    setTouchDraggedInfo({ boxIndex: currentBox, slotIndex, project });
    setTouchPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    setIsTouchMoving(false);
  };

  const handleTouchMove = (e) => {
    if (!touchDraggedInfo) return;

    if (e.cancelable) e.preventDefault(); // Stop scrolling
    setIsTouchMoving(true);
    const x = e.touches[0].clientX;
    const y = e.touches[0].clientY;
    setTouchPos({ x, y });

    // Check if hovering over navigation buttons
    const element = document.elementFromPoint(x, y);
    if (element && element.classList.contains('pc-box-btn')) {
      if (!boxSwitchTimerRef.current) {
        const isNext = element.innerText === '>';
        boxSwitchTimerRef.current = setTimeout(() => {
          if (isNext) handleNextBox();
          else handlePrevBox();
        }, 800);
      }
    } else {
      if (boxSwitchTimerRef.current) {
        clearTimeout(boxSwitchTimerRef.current);
        boxSwitchTimerRef.current = null;
      }
    }

    // Update drop target highlight
    const slotElement = element?.closest('.pc-slot');
    if (slotElement) {
      const allSlots = Array.from(document.querySelectorAll('.pc-slot'));
      const targetIndex = allSlots.indexOf(slotElement);
      if (targetIndex !== -1 && targetIndex < BOX_SIZE) {
        setDropTargetIndex(targetIndex);
      }
    } else {
      setDropTargetIndex(null);
    }
  };

  const handleTouchEnd = (e) => {
    if (!touchDraggedInfo) return;

    if (boxSwitchTimerRef.current) {
      clearTimeout(boxSwitchTimerRef.current);
      boxSwitchTimerRef.current = null;
    }

    if (!isTouchMoving) {
      // Just a tap: select the project
      handleSelect(touchDraggedInfo.project);
      setTouchDraggedInfo(null);
      return;
    }

    const x = touchPos.x;
    const y = touchPos.y;
    const element = document.elementFromPoint(x, y);

    // Drop on slot
    const slotElement = element?.closest('.pc-slot');
    if (slotElement) {
      const allSlots = Array.from(document.querySelectorAll('.pc-slot'));
      const targetIndex = allSlots.indexOf(slotElement);
      if (targetIndex !== -1 && targetIndex < BOX_SIZE) {
        // Use the common draggedInfo logic
        setDraggedInfo({ boxIndex: touchDraggedInfo.boxIndex, slotIndex: touchDraggedInfo.slotIndex });
        handleDrop(e, targetIndex);
      }
    } 
    // Drop on navigation buttons
    else if (element && (element.classList.contains('pc-box-btn') || element.classList.contains('pc-box-name'))) {
      const isNext = element.innerText === '>' || element.classList.contains('pc-box-name');
      const targetBoxIndex = isNext 
        ? (currentBox + 1) % boxes.length 
        : (currentBox - 1 + boxes.length) % boxes.length;
      
      setDraggedInfo({ boxIndex: touchDraggedInfo.boxIndex, slotIndex: touchDraggedInfo.slotIndex });
      handleMoveToBox(targetBoxIndex);
    }

    setTouchDraggedInfo(null);
    setIsTouchMoving(false);
    setDropTargetIndex(null);
  };

  const currentSlots = boxes[currentBox];
  const activeBoxAsset = boxAssets[currentBox] || boxAssets[0];

  return (
    <div className="pc-storage-container" ref={containerRef}>
      <div className="pc-monitor">
        <div className={`pc-screen ${hasBooted ? 'pc-screen-on' : ''} ${viewMode === 'list' ? 'pc-screen--list' : ''}`}>
          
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
          <div 
            className="pc-header" 
            style={{ 
              backgroundImage: `url(${activeBoxAsset.header})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="pc-header-title-area" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <h2>PROJECTS</h2>
              {hasBooted && (
                <button 
                  type="button" 
                  className="pc-view-toggle-btn"
                  onClick={() => {
                    try { if (playClick) playClick(); } catch (e) {}
                    const nextMode = viewMode === 'grid' ? 'list' : 'grid';
                    setViewMode(nextMode);
                    window.dispatchEvent(new CustomEvent('pokedex-pref-update', {
                      detail: { viewMode: nextMode }
                    }));
                  }}
                >
                  {viewMode === 'grid' ? 'LIST VIEW' : 'GRID VIEW'}
                </button>
              )}
            </div>

            {viewMode === 'grid' && (
              <div className="pc-box-nav">
                <button 
                  className="pc-box-btn" 
                  onClick={handlePrevBox}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (!boxSwitchTimerRef.current && draggedInfo) {
                      boxSwitchTimerRef.current = setTimeout(handlePrevBox, 800);
                    }
                  }}
                  onDragLeave={() => {
                    if (boxSwitchTimerRef.current) {
                      clearTimeout(boxSwitchTimerRef.current);
                      boxSwitchTimerRef.current = null;
                    }
                  }}
                  onDrop={() => {
                    if (boxSwitchTimerRef.current) {
                      clearTimeout(boxSwitchTimerRef.current);
                      boxSwitchTimerRef.current = null;
                    }
                    handleMoveToBox((currentBox - 1 + boxes.length) % boxes.length);
                  }}
                >
                  {'<'}
                </button>
                <span 
                  className="pc-box-name"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleMoveToBox((currentBox + 1) % boxes.length)}
                  style={{ cursor: draggedInfo ? 'copy' : 'default' }}
                >
                  {activeBoxAsset.name}
                </span>
                <button 
                  className="pc-box-btn" 
                  onClick={handleNextBox}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (!boxSwitchTimerRef.current && draggedInfo) {
                      boxSwitchTimerRef.current = setTimeout(handleNextBox, 800);
                    }
                  }}
                  onDragLeave={() => {
                    if (boxSwitchTimerRef.current) {
                      clearTimeout(boxSwitchTimerRef.current);
                      boxSwitchTimerRef.current = null;
                    }
                  }}
                  onDrop={() => {
                    if (boxSwitchTimerRef.current) {
                      clearTimeout(boxSwitchTimerRef.current);
                      boxSwitchTimerRef.current = null;
                    }
                    handleMoveToBox((currentBox + 1) % boxes.length);
                  }}
                >
                  {'>'}
                </button>
              </div>
            )}
          </div>

          {viewMode === 'grid' ? (
            <>
              {/* Left Side: Storage Grid */}
              <div 
                className={`pc-storage-grid ${isSwitching ? 'box-switching' : ''}`}
                style={{ 
                  backgroundImage: `url(${activeBoxAsset.bg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {currentSlots.map((project, index) => (
                  <div
                    key={project ? project.id : `empty-${currentBox}-${index}`}
                    className={`pc-slot ${!project ? 'pc-slot--empty' : ''} ${selectedProject?.id === project?.id ? 'pc-slot--active' : ''} ${dropTargetIndex === index ? 'pc-slot--drop-target' : ''} ${releasingSlot?.boxIndex === currentBox && releasingSlot?.slotIndex === index ? 'pc-slot--releasing' : ''} ${touchDraggedInfo?.slotIndex === index && touchDraggedInfo?.boxIndex === currentBox ? 'pc-slot--touch-dragging' : ''}`}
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
                    onTouchStart={(e) => handleTouchStart(e, index)}
                  >
                    {project ? (
                      project.image ? (
                        <img src={project.image} alt={project.title} className="pc-project-icon" loading="lazy" />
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

              {/* Touch Drag Ghost Icon */}
              {touchDraggedInfo && isTouchMoving && (
                <div 
                  className="pc-touch-ghost"
                  style={{ 
                    position: 'fixed',
                    left: touchPos.x,
                    top: touchPos.y,
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'none',
                    zIndex: 1000,
                    width: '60px',
                    height: '60px',
                    background: 'rgba(255, 255, 255, 0.8)',
                    border: '2px solid var(--pc-blue)',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
                  }}
                >
                  {touchDraggedInfo.project.image ? (
                    <img src={touchDraggedInfo.project.image} alt="" style={{ width: '80%', height: '80%', objectFit: 'contain' }} />
                  ) : (
                    <span className="pc-project-initial">{touchDraggedInfo.project.title.charAt(0)}</span>
                  )}
                </div>
              )}

              {/* Right Side: Details Panel */}
              <div className={`pc-details-panel ${isSwitching ? 'pc-details-switching' : ''}`}>
                {selectedProject ? (
                  <>
                    <div className="pc-detail-image-container">
                      {selectedProject.image ? (
                        <img src={selectedProject.image} alt={selectedProject.title} className="pc-detail-image" loading="lazy" />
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

                      {selectedProject.contributions && (
                        <div className="pc-detail-contributions">
                          <h4>What I Did:</h4>
                          <ul>
                            {selectedProject.contributions.map((c, idx) => (
                              <li key={idx}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      )}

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
            </>
          ) : (
            <div className="pc-projects-list-container">
              {projects.map((project) => (
                <div 
                  key={project.id} 
                  className="pc-project-card"
                  onMouseEnter={() => setHoveredProject(project)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <div className="pc-card-header">
                    <span className="pc-card-id">NO. {project.id}</span>
                    <span className="pc-card-category">{project.category}</span>
                  </div>
                  <div className="pc-card-content-wrap">
                    <div className="pc-card-left">
                      <div className="pc-card-image-container">
                        {project.image ? (
                          <img src={project.image} alt={project.title} className="pc-card-image" loading="lazy" />
                        ) : (
                          <div className="pc-card-no-image">NO IMAGE</div>
                        )}
                      </div>
                      <div className="pc-card-actions">
                        <button 
                          className="pc-card-action-btn pc-card-btn-withdraw"
                          onClick={() => onWithdraw && onWithdraw(project)}
                        >
                          POKEDEX
                        </button>
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="pc-card-action-btn pc-card-btn-primary"
                          >
                            LIVE VIEW
                          </a>
                        ) : (
                          <span className="pc-card-action-btn pc-card-btn-disabled">LOCKED</span>
                        )}
                        {project.codeUrl ? (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="pc-card-action-btn pc-card-btn-secondary"
                          >
                            VIEW CODE
                          </a>
                        ) : (
                          <span className="pc-card-action-btn pc-card-btn-disabled">PRIVATE</span>
                        )}
                      </div>
                    </div>
                    <div className="pc-card-right">
                      <h3>{project.title}</h3>
                      <p className="pc-card-desc">{project.description}</p>
                      
                      {project.contributions && (
                        <div className="pc-card-contributions">
                          <h4>What I Did:</h4>
                          <ul>
                            {project.contributions.map((c, idx) => (
                              <li key={idx}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="pc-card-stack">
                        {project.stack.map(tech => (
                          <span key={tech} className="pc-tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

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
