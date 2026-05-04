import React, { useState, useEffect } from 'react';
import usePokedexSound from '../hooks/usePokedexSound';
import '../assets/styles/pokeNav.css';

const NAV_ITEMS = [
  { href: '#about', label: 'Trainer Card', icon: '👤' },
  { href: '#skills', label: 'Skill Dex', icon: '📊' },
  { href: '#experience', label: 'Journey', icon: '⭐' },
  { href: '#certifications', label: 'Badges', icon: '🏅' },
  { href: '#projects', label: 'PC Box', icon: '💻' },
];

function PokeNav({ isOpen, onClose }) {
  const [activeApp, setActiveApp] = useState('map'); // 'map', 'radio', 'phone'
  const { isMuted, toggleMute, playClick } = usePokedexSound();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  const handleAppClick = (app) => {
    try { if (playClick) playClick(); } catch(e){}
    setActiveApp(app);
  };

  const handleNavClick = () => {
    try { if (playClick) playClick(); } catch(e){}
    onClose();
  };

  return (
    <div className={`pokenav-container ${isOpen ? 'pokenav-open' : ''}`}>
      <div className="pokenav-overlay" onClick={onClose}></div>
      <div className="pokenav-device">
        {/* Device Shell */}
        <div className="pokenav-screen-bezel">
          <div className="pokenav-header">
            <div className="pokenav-brand">PokéNav</div>
            <div className="pokenav-time">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="pokenav-signal">📶 100%</div>
          </div>
          
          <div className="pokenav-screen">
            {activeApp === 'map' && (
              <div className="pokenav-app pokenav-map">
                <h3>Hoenn Map</h3>
                <nav className="pokenav-menu">
                  {NAV_ITEMS.map(item => (
                    <a key={item.label} href={item.href} onClick={handleNavClick} className="pokenav-link">
                      <span className="pokenav-link-icon">{item.icon}</span> {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {activeApp === 'radio' && (
              <div className="pokenav-app pokenav-radio">
                <h3>Poké-Radio</h3>
                <div className="radio-display">
                  <div className={`radio-wave ${!isMuted ? 'active' : ''}`}></div>
                  <p>{!isMuted ? '▶ Playing: Littleroot Town' : '⏸ Radio is OFF'}</p>
                </div>
                <button className="pokenav-btn" onClick={() => { try{if(playClick)playClick()}catch(e){} toggleMute(); }}>
                  {isMuted ? 'TURN ON' : 'TURN OFF'}
                </button>
              </div>
            )}

            {activeApp === 'phone' && (
              <div className="pokenav-app pokenav-phone">
                <h3>Match Call</h3>
                <div className="phone-contacts">
                  <a href="#contact" onClick={handleNavClick} className="pokenav-link call-btn">
                    📞 Call Developer
                  </a>
                  <a href="https://github.com" target="_blank" rel="noreferrer" onClick={handleNavClick} className="pokenav-link">
                    🐙 GitHub
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" onClick={handleNavClick} className="pokenav-link">
                    💼 LinkedIn
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Device Buttons */}
        <div className="pokenav-controls">
          <button className={`pokenav-app-btn ${activeApp === 'map' ? 'active' : ''}`} onClick={() => handleAppClick('map')}>
            <span style={{ fontSize: '1.5rem', marginBottom: '4px' }}>🗺️</span>
            <span>MAP</span>
          </button>
          <button className={`pokenav-app-btn ${activeApp === 'radio' ? 'active' : ''}`} onClick={() => handleAppClick('radio')}>
            <span style={{ fontSize: '1.5rem', marginBottom: '4px' }}>📻</span>
            <span>RADIO</span>
          </button>
          <button className={`pokenav-app-btn ${activeApp === 'phone' ? 'active' : ''}`} onClick={() => handleAppClick('phone')}>
            <span style={{ fontSize: '1.5rem', marginBottom: '4px' }}>📱</span>
            <span>PHONE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default PokeNav;
