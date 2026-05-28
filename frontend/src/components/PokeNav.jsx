import React, { useState, useEffect, useRef } from 'react';
import usePokedexSound from '../hooks/usePokedexSound';
import usePokeRadio from '../hooks/usePokeRadio';
import useBatteryStatus from '../hooks/useBatteryStatus';
import useNetworkStatus from '../hooks/useNetworkStatus';
import '../assets/styles/pokeNav.css';
import HoennMapImg from '../assets/HoennMap.png';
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
  BatteryIcon,
  SettingsIcon,
} from './PokeNavIcons';

const NAV_ITEMS = [
  { href: '#about',          label: 'Trainer Card', locationName: 'Littleroot Town', Icon: TrainerCardIcon, top: '75%', left: '20%' },
  { href: '#skills',         label: 'Skill Dex',    locationName: 'Rustboro City',   Icon: SkillDexIcon,    top: '40%', left: '15%' },
  { href: '#experience',     label: 'Journey',      locationName: 'Route 110',       Icon: JourneyIcon,     top: '50%', left: '50%' },
  { href: '#education',      label: 'Academy',      locationName: 'Trainer School',  Icon: JourneyIcon,     top: '60%', left: '35%' },
  { href: '#certifications', label: 'Badges',       locationName: 'Lilycove City',   Icon: BadgeIcon,       top: '35%', left: '75%' },
  { href: '#journal',        label: 'Journal',      locationName: 'Slateport City',  Icon: PCBoxIcon,       top: '55%', left: '65%' },
  { href: '#projects',       label: 'PC Box',       locationName: 'Mossdeep City',   Icon: PCBoxIcon,       top: '40%', left: '85%' },
];

const RadioVisualizer = ({ analyser, isPlaying }) => {
  const [data, setData] = useState(new Uint8Array(16).fill(0));
  const requestRef = useRef();

  useEffect(() => {
    if (!analyser || !isPlaying) {
      setData(new Uint8Array(16).fill(0));
      return;
    }

    const buffer = new Uint8Array(analyser.frequencyBinCount);
    const update = () => {
      analyser.getByteFrequencyData(buffer);
      // Take first 16 bins for visual
      setData(new Uint8Array(buffer.slice(0, 16)));
      requestRef.current = requestAnimationFrame(update);
    };

    requestRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(requestRef.current);
  }, [analyser, isPlaying]);

  return (
    <div className="radio-visualizer">
      {Array.from(data).map((v, i) => (
        <div 
          key={i} 
          className="vis-bar" 
          style={{ height: `${Math.max(10, (v / 255) * 100)}%` }}
        />
      ))}
    </div>
  );
};

function PokeNav({ isOpen, onClose }) {
  const [activeApp, setActiveApp] = useState('map'); // 'map', 'radio', 'phone', 'settings'
  const { playClick } = usePokedexSound();
  const radio = usePokeRadio();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentLocation, setCurrentLocation] = useState('Hoenn Region');
  const { charging, level } = useBatteryStatus();
  const network = useNetworkStatus();

  let batteryColor = '#10b981'; // Green
  if (level <= 0.20) {
    batteryColor = '#ef4444'; // Red
  } else if (level <= 0.50) {
    batteryColor = '#f59e0b'; // Amber
  }

  let networkColor = '#10b981'; // Green
  if (!network.online) {
    networkColor = '#ef4444'; // Red
  } else if (network.bars <= 2) {
    networkColor = '#f59e0b'; // Amber
  }

  const [bgmVolume, setBgmVolume] = useState(() => {
    try {
      const stored = localStorage.getItem('pokedex-bgm-volume');
      return stored !== null ? Number(stored) : 50;
    } catch {
      return 50;
    }
  });

  const [sfxVolume, setSfxVolume] = useState(() => {
    try {
      const stored = localStorage.getItem('pokedex-sfx-volume');
      return stored !== null ? Number(stored) : 50;
    } catch {
      return 50;
    }
  });

  const [isNightMode, setIsNightMode] = useState(() => {
    try {
      return localStorage.getItem('pokedex-night-mode') === 'true';
    } catch {
      return false;
    }
  });

  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem('pokedex-view-mode') || 'grid';
    } catch {
      return 'grid';
    }
  });

  useEffect(() => {
    const handlePrefUpdate = (e) => {
      const { 
        bgmVolume: nextBgmVolume, 
        sfxVolume: nextSfxVolume, 
        isNightMode: nextNightMode, 
        viewMode: nextViewMode 
      } = e.detail || {};
      
      if (nextBgmVolume !== undefined) setBgmVolume(nextBgmVolume);
      if (nextSfxVolume !== undefined) setSfxVolume(nextSfxVolume);
      if (nextNightMode !== undefined) setIsNightMode(nextNightMode);
      if (nextViewMode !== undefined) setViewMode(nextViewMode);
    };
    window.addEventListener('pokedex-pref-update', handlePrefUpdate);
    return () => {
      window.removeEventListener('pokedex-pref-update', handlePrefUpdate);
    };
  }, []);

  const handleBgmVolumeChange = (newVal) => {
    setBgmVolume(newVal);
    try {
      localStorage.setItem('pokedex-bgm-volume', String(newVal));
    } catch {}
    window.dispatchEvent(new CustomEvent('pokedex-pref-update', {
      detail: { bgmVolume: newVal }
    }));
  };

  const handleSfxVolumeChange = (newVal) => {
    setSfxVolume(newVal);
    try {
      localStorage.setItem('pokedex-sfx-volume', String(newVal));
    } catch {}
    window.dispatchEvent(new CustomEvent('pokedex-pref-update', {
      detail: { sfxVolume: newVal }
    }));
    try {
      if (playClick) playClick();
    } catch {}
  };

  const handleToggleNightMode = () => {
    const nextNight = !isNightMode;
    setIsNightMode(nextNight);
    try {
      localStorage.setItem('pokedex-night-mode', String(nextNight));
    } catch {}
    try { if (playClick) playClick(); } catch {}
    window.dispatchEvent(new CustomEvent('pokedex-pref-update', {
      detail: { isNightMode: nextNight }
    }));
  };

  const handleToggleViewMode = () => {
    const nextView = viewMode === 'grid' ? 'list' : 'grid';
    setViewMode(nextView);
    try {
      localStorage.setItem('pokedex-view-mode', nextView);
    } catch {}
    try { if (playClick) playClick(); } catch {}
    window.dispatchEvent(new CustomEvent('pokedex-pref-update', {
      detail: { viewMode: nextView }
    }));
  };

  const handleSimBattery = (lvl, chg) => {
    try {
      if (lvl === null) {
        localStorage.removeItem('pokedex-sim-battery');
        localStorage.removeItem('pokedex-sim-charging');
      } else {
        localStorage.setItem('pokedex-sim-battery', String(lvl));
        localStorage.setItem('pokedex-sim-charging', String(chg));
      }
      window.dispatchEvent(new Event('pokedex-sim-update'));
      if (playClick) playClick();
    } catch (e) {}
  };

  const handleSimNetwork = (barsVal) => {
    try {
      if (barsVal === null) {
        localStorage.removeItem('pokedex-sim-network-bars');
      } else {
        localStorage.setItem('pokedex-sim-network-bars', String(barsVal));
      }
      window.dispatchEvent(new Event('pokedex-sim-update'));
      if (playClick) playClick();
    } catch (e) {}
  };

  const currentSimBattery = localStorage.getItem('pokedex-sim-battery');
  const currentSimNetwork = localStorage.getItem('pokedex-sim-network-bars');

  let activeSimBattery = 'live';
  if (currentSimBattery !== null) {
    if (currentSimBattery === '0.15') activeSimBattery = 'low';
    else if (currentSimBattery === '0.45') activeSimBattery = 'med';
    else if (currentSimBattery === '1' || currentSimBattery === '1.0') activeSimBattery = 'full';
  }

  let activeSimNetwork = 'live';
  if (currentSimNetwork !== null) {
    if (currentSimNetwork === '0') activeSimNetwork = 'offline';
    else if (currentSimNetwork === '2') activeSimNetwork = 'weak';
    else if (currentSimNetwork === '4') activeSimNetwork = 'full';
  }

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0,
    };

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          const matchedItem = NAV_ITEMS.find((item) => item.href === `#${id}`);
          if (matchedItem) {
            setCurrentLocation(`${matchedItem.locationName} (${matchedItem.label})`);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const element = document.querySelector(item.href);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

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
            <div className="pokenav-status-group">
              <div 
                className="pokenav-signal-status"
                title={network.online ? `Signal: ${network.effectiveType.toUpperCase()}` : 'Offline'}
              >
                <SignalIcon size={14} color={networkColor} bars={network.bars} />
              </div>
              <div 
                className={`pokenav-battery-status ${charging ? 'pokenav-battery-status--charging' : ''}`}
                title={`Battery: ${Math.round(level * 100)}%${charging ? ' (Charging)' : ''}`}
              >
                <BatteryIcon size={14} color={batteryColor} level={level} charging={charging} />
                <span style={{ color: batteryColor }}>{Math.round(level * 100)}%</span>
              </div>
            </div>
          </div>

          <div className="pokenav-screen">
            {activeApp === 'map' && (
              <div className="pokenav-app pokenav-map">
                <h3>Hoenn Map</h3>
                <div className="pokenav-map-wrapper">
                  <img src={HoennMapImg} alt="Hoenn Map" className="pokenav-map-image" />
                  {NAV_ITEMS.map(({ href, label, top, left }) => (
                    <a
                      key={label}
                      href={href}
                      onClick={handleNavClick}
                      className="pokenav-map-marker"
                      style={{ top, left }}
                      title={label}
                    >
                      <div className="marker-dot"></div>
                      <span className="marker-label">{label}</span>
                    </a>
                  ))}
                </div>

                <div className="pokenav-gps-box">
                  <div className="gps-label">LOCATION:</div>
                  <div className="gps-value">{currentLocation}</div>
                </div>
              </div>
            )}

            {activeApp === 'radio' && (
              <div className="pokenav-app pokenav-radio">
                <h3>Poké-Radio</h3>

                {/* Track display */}
                <div className="radio-display">
                  <RadioVisualizer analyser={radio.analyser} isPlaying={radio.isPlaying} />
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

            {activeApp === 'settings' && (
              <div className="pokenav-app pokenav-settings">
                <h3>Settings</h3>
                <div className="settings-list">
                  <div className="settings-item">
                    <span className="settings-label">BGM VOLUME</span>
                    <div className="settings-slider-row">
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={bgmVolume} 
                        onChange={(e) => handleBgmVolumeChange(Number(e.target.value))} 
                        className="pokenav-slider"
                      />
                      <span className="settings-value">{bgmVolume}%</span>
                    </div>
                  </div>

                  <div className="settings-item">
                    <span className="settings-label">SFX VOLUME</span>
                    <div className="settings-slider-row">
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={sfxVolume} 
                        onChange={(e) => handleSfxVolumeChange(Number(e.target.value))} 
                        className="pokenav-slider"
                      />
                      <span className="settings-value">{sfxVolume}%</span>
                    </div>
                  </div>

                  <div className="settings-item settings-toggle-item">
                    <span className="settings-label">THEME ROUTE</span>
                    <button 
                      type="button" 
                      className={`pokenav-btn settings-toggle-btn ${isNightMode ? 'theme-night' : 'theme-day'}`}
                      onClick={handleToggleNightMode}
                    >
                      {isNightMode ? 'NIGHT ROUTE' : 'DAY ROUTE'}
                    </button>
                  </div>

                  <div className="settings-item settings-toggle-item">
                    <span className="settings-label">PC VIEW MODE</span>
                    <button 
                      type="button" 
                      className="pokenav-btn settings-toggle-btn"
                      onClick={handleToggleViewMode}
                    >
                      {viewMode === 'grid' ? 'GRID VIEW' : 'LIST VIEW'}
                    </button>
                  </div>

                  <div className="settings-divider">STATUS OVERRIDES</div>

                  <div className="settings-item settings-sim-item">
                    <span className="settings-label">BATTERY SIM</span>
                    <div className="settings-btn-group">
                      <button 
                        type="button" 
                        className={`pokenav-sim-btn ${activeSimBattery === 'live' ? 'active' : ''}`}
                        onClick={() => handleSimBattery(null, null)}
                      >LIVE</button>
                      <button 
                        type="button" 
                        className={`pokenav-sim-btn ${activeSimBattery === 'low' ? 'active' : ''}`}
                        onClick={() => handleSimBattery(0.15, false)}
                      >LOW</button>
                      <button 
                        type="button" 
                        className={`pokenav-sim-btn ${activeSimBattery === 'med' ? 'active' : ''}`}
                        onClick={() => handleSimBattery(0.45, false)}
                      >MED</button>
                      <button 
                        type="button" 
                        className={`pokenav-sim-btn ${activeSimBattery === 'full' ? 'active' : ''}`}
                        onClick={() => handleSimBattery(1.0, true)}
                      >FULL ⚡</button>
                    </div>
                  </div>

                  <div className="settings-item settings-sim-item">
                    <span className="settings-label">SIGNAL SIM</span>
                    <div className="settings-btn-group">
                      <button 
                        type="button" 
                        className={`pokenav-sim-btn ${activeSimNetwork === 'live' ? 'active' : ''}`}
                        onClick={() => handleSimNetwork(null)}
                      >LIVE</button>
                      <button 
                        type="button" 
                        className={`pokenav-sim-btn ${activeSimNetwork === 'offline' ? 'active' : ''}`}
                        onClick={() => handleSimNetwork(0)}
                      >OFFLINE</button>
                      <button 
                        type="button" 
                        className={`pokenav-sim-btn ${activeSimNetwork === 'weak' ? 'active' : ''}`}
                        onClick={() => handleSimNetwork(2)}
                      >WEAK</button>
                      <button 
                        type="button" 
                        className={`pokenav-sim-btn ${activeSimNetwork === 'full' ? 'active' : ''}`}
                        onClick={() => handleSimNetwork(4)}
                      >FULL</button>
                    </div>
                  </div>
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
          <button className={`pokenav-app-btn ${activeApp === 'settings' ? 'active' : ''}`} onClick={() => handleAppClick('settings')}>
            <SettingsIcon size={26} color={activeApp === 'settings' ? '#fff' : '#374151'} />
            <span>CONFIG</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default PokeNav;
