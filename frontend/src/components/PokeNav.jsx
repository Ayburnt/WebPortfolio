import React, { useState, useEffect } from 'react';
import usePokedexSound from '../hooks/usePokedexSound';
import usePokeRadio from '../hooks/usePokeRadio';
import '../assets/styles/pokeNav.css';
import {
  TrainerCardIcon,
  SkillDexIcon,
  JourneyIcon,
  BadgeIcon,
  PCBoxIcon,
  MapIcon,
  RadioIcon,
  PhoneIcon,
  SignalIcon,
} from './PokeNavIcons';

const NAV_ITEMS = [
  { href: '#about',          label: 'Trainer Card', Icon: TrainerCardIcon },
  { href: '#skills',         label: 'Skill Dex',    Icon: SkillDexIcon    },
  { href: '#experience',     label: 'Journey',       Icon: JourneyIcon     },
  { href: '#certifications', label: 'Badges',        Icon: BadgeIcon       },
  { href: '#projects',       label: 'PC Box',        Icon: PCBoxIcon       },
];

function PokeNav({ isOpen, onClose }) {
  const [activeApp, setActiveApp] = useState('map'); // 'map', 'radio', 'phone'
  const { playClick } = usePokedexSound();
  const radio = usePokeRadio();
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
            <div className="pokenav-signal">
              <SignalIcon size={14} color="#10b981" />
              <span>100%</span>
            </div>
          </div>

          <div className="pokenav-screen">
            {activeApp === 'map' && (
              <div className="pokenav-app pokenav-map">
                <h3>Hoenn Map</h3>
                <nav className="pokenav-menu">
                  {NAV_ITEMS.map(({ href, label, Icon }) => (
                    <a key={label} href={href} onClick={handleNavClick} className="pokenav-link">
                      <span className="pokenav-link-icon">
                        <Icon size={20} color="#1a4d69" />
                      </span>
                      {label}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {activeApp === 'radio' && (
              <div className="pokenav-app pokenav-radio">
                <h3>Poké-Radio</h3>

                {/* Track display */}
                <div className="radio-display">
                  <div className={`radio-wave ${radio.isPlaying ? 'active' : ''}`}></div>
                  <div className="radio-track-info">
                    <span className="radio-track-num">
                      {radio.trackIndex + 1} / {radio.totalTracks}
                    </span>
                    <span className={`radio-track-name ${radio.isPlaying ? 'playing' : ''}`}>{radio.trackName}</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="radio-controls">
                  <button
                    className="pokenav-btn radio-ctrl-btn"
                    onClick={() => { try{if(playClick)playClick()}catch(e){} radio.prevTrack(); }}
                    title="Previous track"
                  >◀◀</button>

                  <button
                    className={`pokenav-btn radio-play-btn ${radio.isPlaying ? 'playing' : ''}`}
                    onClick={() => { try{if(playClick)playClick()}catch(e){} radio.togglePlay(); }}
                    title={radio.isPlaying ? 'Pause' : 'Play'}
                  >
                    {radio.isPlaying ? '⏸' : '▶'}
                  </button>

                  <button
                    className="pokenav-btn radio-ctrl-btn"
                    onClick={() => { try{if(playClick)playClick()}catch(e){} radio.nextTrack(); }}
                    title="Next track"
                  >▶▶</button>
                </div>

                <p className="radio-hint">
                  {radio.isPlaying ? '♪ Now Playing' : 'Press ▶ to play'}
                </p>
              </div>
            )}

            {activeApp === 'phone' && (
              <div className="pokenav-app pokenav-phone">
                <h3>Match Call</h3>
                <div className="phone-contacts">
                  <a href="#contact" onClick={handleNavClick} className="pokenav-link call-btn">
                    <span className="pokenav-link-icon pokenav-contact-icon">
                      {/* Handset SVG */}
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 3C4 3 3 4 3 6C3 11 9 17 14 17C16 17 17 16 17 16L14.5 13.5C14.5 13.5 13.5 14 13 14C11 14 7 10 7 8C7 7.5 7.5 6.5 7.5 6.5L4 3Z" fill="white" stroke="white" strokeWidth="0.5" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    Call Developer
                  </a>
                  <a href="https://github.com" target="_blank" rel="noreferrer" onClick={handleNavClick} className="pokenav-link">
                    <span className="pokenav-link-icon pokenav-contact-icon">
                      {/* GitHub mark SVG */}
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" clipRule="evenodd" d="M10 2C5.58 2 2 5.69 2 10.22c0 3.63 2.29 6.71 5.47 7.8.4.07.55-.18.55-.39l-.01-1.37c-2.23.5-2.7-1.1-2.7-1.1-.36-.95-.89-1.2-.89-1.2-.73-.51.06-.5.06-.5.8.06 1.23.85 1.23.85.71 1.25 1.87.89 2.33.68.07-.53.28-.89.51-1.09-1.77-.21-3.63-.91-3.63-4.06 0-.9.31-1.63.82-2.21-.08-.2-.36-1.04.08-2.17 0 0 .67-.22 2.2.84A7.5 7.5 0 0110 6.84c.68 0 1.36.09 2 .28 1.52-1.06 2.19-.84 2.19-.84.44 1.13.16 1.97.08 2.17.51.58.82 1.31.82 2.21 0 3.16-1.87 3.85-3.65 4.05.29.25.54.75.54 1.51l-.01 2.24c0 .22.14.47.55.39A8.25 8.25 0 0018 10.22C18 5.69 14.42 2 10 2Z" fill="#1a4d69"/>
                      </svg>
                    </span>
                    GitHub
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" onClick={handleNavClick} className="pokenav-link">
                    <span className="pokenav-link-icon pokenav-contact-icon">
                      {/* LinkedIn "in" SVG */}
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="16" height="16" rx="3" fill="#1a4d69"/>
                        <rect x="5" y="8" width="2" height="7" fill="white"/>
                        <circle cx="6" cy="6" r="1.2" fill="white"/>
                        <path d="M9 8h2v1.2C11.4 8.5 12 8 13 8c1.7 0 2 1.1 2 2.5V15h-2v-4c0-.8-.2-1.5-1-1.5s-1 .7-1 1.5v4H9V8Z" fill="white"/>
                      </svg>
                    </span>
                    LinkedIn
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Device Buttons */}
        <div className="pokenav-controls">
          <button className={`pokenav-app-btn ${activeApp === 'map' ? 'active' : ''}`} onClick={() => handleAppClick('map')}>
            <MapIcon size={26} color={activeApp === 'map' ? '#fff' : '#374151'} />
            <span>MAP</span>
          </button>
          <button className={`pokenav-app-btn ${activeApp === 'radio' ? 'active' : ''}`} onClick={() => handleAppClick('radio')}>
            <RadioIcon size={26} color={activeApp === 'radio' ? '#fff' : '#374151'} />
            <span>RADIO</span>
          </button>
          <button className={`pokenav-app-btn ${activeApp === 'phone' ? 'active' : ''}`} onClick={() => handleAppClick('phone')}>
            <PhoneIcon size={26} color={activeApp === 'phone' ? '#fff' : '#374151'} />
            <span>PHONE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default PokeNav;
