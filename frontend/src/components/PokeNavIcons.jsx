// PokeNavIcons.jsx — Custom pixel-art SVG icons for the PokeNav
// Each icon is designed on a 16x16 grid for a retro GBA aesthetic.

export function TrainerCardIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Card body */}
      <rect x="1" y="2" width="14" height="12" rx="1" fill={color} opacity="0.15" stroke={color} strokeWidth="1.5"/>
      {/* Top stripe */}
      <rect x="1" y="2" width="14" height="3" rx="1" fill={color} opacity="0.6"/>
      {/* Photo box */}
      <rect x="2" y="6" width="4" height="5" rx="0.5" fill={color} opacity="0.4" stroke={color} strokeWidth="0.5"/>
      {/* Head silhouette in photo */}
      <circle cx="4" cy="7.5" r="1" fill={color}/>
      <path d="M2.5 11 Q4 9 5.5 11" fill={color}/>
      {/* Text lines */}
      <rect x="7.5" y="6.5" width="5" height="1" rx="0.5" fill={color} opacity="0.7"/>
      <rect x="7.5" y="8.5" width="4" height="1" rx="0.5" fill={color} opacity="0.5"/>
      <rect x="7.5" y="10.5" width="3" height="1" rx="0.5" fill={color} opacity="0.5"/>
    </svg>
  );
}

export function SkillDexIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Pokédex body */}
      <rect x="2" y="1" width="12" height="14" rx="1.5" fill={color} opacity="0.15" stroke={color} strokeWidth="1.5"/>
      {/* Red top half */}
      <rect x="2" y="1" width="12" height="7" rx="1.5" fill={color} opacity="0.55"/>
      {/* Hinge line */}
      <rect x="2" y="7.5" width="12" height="1" fill={color} opacity="0.8"/>
      {/* Big screen circle */}
      <circle cx="7" cy="4.5" r="2.5" fill="none" stroke={color} strokeWidth="1.2" opacity="0.9"/>
      <circle cx="7" cy="4.5" r="1.3" fill={color} opacity="0.3"/>
      {/* Small lights */}
      <circle cx="11" cy="2.5" r="0.8" fill={color}/>
      <circle cx="12.5" cy="2.5" r="0.5" fill={color} opacity="0.5"/>
      {/* Bottom screen lines */}
      <rect x="4" y="9.5" width="8" height="1" rx="0.5" fill={color} opacity="0.5"/>
      <rect x="4" y="11.5" width="6" height="1" rx="0.5" fill={color} opacity="0.4"/>
      <rect x="4" y="13" width="4" height="1" rx="0.5" fill={color} opacity="0.4"/>
    </svg>
  );
}

export function JourneyIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Left shoe */}
      <rect x="1" y="9" width="6" height="3" rx="1" fill={color} opacity="0.6" stroke={color} strokeWidth="0.5"/>
      <rect x="1" y="7" width="3" height="3" rx="0.5" fill={color} opacity="0.5"/>
      <rect x="1" y="12" width="5" height="1.5" rx="0.5" fill={color} opacity="0.8"/>
      {/* Lace detail left */}
      <rect x="2" y="7.5" width="1.5" height="0.8" rx="0.2" fill={color}/>
      {/* Right shoe */}
      <rect x="9" y="9" width="6" height="3" rx="1" fill={color} opacity="0.6" stroke={color} strokeWidth="0.5"/>
      <rect x="12" y="7" width="3" height="3" rx="0.5" fill={color} opacity="0.5"/>
      <rect x="10" y="12" width="5" height="1.5" rx="0.5" fill={color} opacity="0.8"/>
      {/* Speed lines */}
      <rect x="2" y="5" width="5" height="1" rx="0.5" fill={color} opacity="0.4"/>
      <rect x="3" y="3.5" width="3.5" height="0.8" rx="0.4" fill={color} opacity="0.25"/>
      <rect x="9" y="5" width="5" height="1" rx="0.5" fill={color} opacity="0.4"/>
      <rect x="9.5" y="3.5" width="3.5" height="0.8" rx="0.4" fill={color} opacity="0.25"/>
    </svg>
  );
}

export function BadgeIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Boulder Badge — octagon shape */}
      <polygon
        points="6,1 10,1 13,4 13,10 10,13 6,13 3,10 3,4"
        fill={color} opacity="0.2" stroke={color} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* Inner octagon */}
      <polygon
        points="6.8,2.5 9.2,2.5 11.5,4.8 11.5,9.2 9.2,11.5 6.8,11.5 4.5,9.2 4.5,4.8"
        fill={color} opacity="0.5"
      />
      {/* Center diamond highlight */}
      <polygon points="8,4 10,7 8,10 6,7" fill={color} opacity="0.9"/>
      {/* Ribbon */}
      <rect x="6.5" y="13" width="3" height="2" rx="0.5" fill={color} opacity="0.6"/>
      <polygon points="5,15 8,13.5 11,15" fill={color} opacity="0.5"/>
    </svg>
  );
}

export function PCBoxIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Monitor */}
      <rect x="2" y="2" width="12" height="9" rx="1" fill={color} opacity="0.15" stroke={color} strokeWidth="1.5"/>
      {/* Screen */}
      <rect x="3.5" y="3.5" width="9" height="6" rx="0.5" fill={color} opacity="0.5"/>
      {/* Screen text lines */}
      <rect x="4.5" y="4.5" width="5" height="0.8" rx="0.3" fill={color} opacity="0.9"/>
      <rect x="4.5" y="6" width="7" height="0.8" rx="0.3" fill={color} opacity="0.7"/>
      <rect x="4.5" y="7.5" width="4" height="0.8" rx="0.3" fill={color} opacity="0.7"/>
      {/* Blinking cursor */}
      <rect x="9" y="7.5" width="0.8" height="0.8" rx="0.1" fill={color}/>
      {/* Stand */}
      <rect x="6.5" y="11" width="3" height="1.5" rx="0.3" fill={color} opacity="0.6"/>
      <rect x="5" y="12.5" width="6" height="1.5" rx="0.5" fill={color} opacity="0.7"/>
    </svg>
  );
}

export function MapIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Map scroll outline */}
      <rect x="2" y="3" width="16" height="14" rx="1.5" fill={color} opacity="0.1" stroke={color} strokeWidth="1.5"/>
      {/* Folded top corners */}
      <path d="M2 3 L6 3 L6 7" stroke={color} strokeWidth="1" opacity="0.6" fill="none"/>
      <path d="M18 3 L14 3 L14 7" stroke={color} strokeWidth="1" opacity="0.6" fill="none"/>
      {/* Route lines */}
      <path d="M4 10 L8 8 L10 12 L14 9 L17 11" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"/>
      {/* Location pin */}
      <circle cx="10" cy="12" r="1.5" fill={color} opacity="0.9"/>
      {/* City dots */}
      <circle cx="4" cy="10" r="1" fill={color} opacity="0.7"/>
      <circle cx="17" cy="11" r="1" fill={color} opacity="0.7"/>
    </svg>
  );
}

export function RadioIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Radio body */}
      <rect x="3" y="8" width="14" height="9" rx="1.5" fill={color} opacity="0.15" stroke={color} strokeWidth="1.5"/>
      {/* Antenna */}
      <line x1="13" y1="8" x2="16" y2="2" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      {/* Speaker grille dots */}
      <circle cx="6" cy="12.5" r="0.8" fill={color} opacity="0.7"/>
      <circle cx="8" cy="12.5" r="0.8" fill={color} opacity="0.7"/>
      <circle cx="6" cy="14.5" r="0.8" fill={color} opacity="0.7"/>
      <circle cx="8" cy="14.5" r="0.8" fill={color} opacity="0.7"/>
      {/* Tuner dial */}
      <circle cx="13.5" cy="13" r="2.5" fill={color} opacity="0.3" stroke={color} strokeWidth="1"/>
      <line x1="13.5" y1="13" x2="15" y2="11.8" stroke={color} strokeWidth="1" strokeLinecap="round"/>
      {/* Screen */}
      <rect x="4" y="9" width="6" height="2" rx="0.5" fill={color} opacity="0.4"/>
      {/* Signal waves */}
      <path d="M15 5 Q17 4 16 2.5" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.7"/>
      <path d="M14 6 Q17.5 4.5 16.5 1.5" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.4"/>
    </svg>
  );
}

export function PhoneIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Rotom Phone body */}
      <rect x="5" y="1" width="10" height="18" rx="2" fill={color} opacity="0.15" stroke={color} strokeWidth="1.5"/>
      {/* Screen */}
      <rect x="6.5" y="3" width="7" height="10" rx="1" fill={color} opacity="0.4"/>
      {/* Screen content - face lines (Rotom) */}
      <circle cx="8.5" cy="6" r="0.8" fill={color} opacity="0.9"/>
      <circle cx="11.5" cy="6" r="0.8" fill={color} opacity="0.9"/>
      <path d="M8 8.5 Q10 10 12 8.5" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.9"/>
      {/* Electricity zap details */}
      <path d="M6.5 7 L5 9 L6 9 L4.5 12" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.5"/>
      <path d="M13.5 7 L15 9 L14 9 L15.5 12" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.5"/>
      {/* Home button */}
      <circle cx="10" cy="16.5" r="1" fill={color} opacity="0.6" stroke={color} strokeWidth="0.5"/>
      {/* Notch */}
      <rect x="8" y="2" width="4" height="0.8" rx="0.4" fill={color} opacity="0.5"/>
    </svg>
  );
}

export function SignalIcon({ size = 16, color = 'currentColor', bars = 4 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      <rect x="1" y="11" width="2.5" height="4" rx="0.5" fill={color} opacity={bars >= 1 ? 1 : 0.2}/>
      <rect x="4.5" y="8" width="2.5" height="7" rx="0.5" fill={color} opacity={bars >= 2 ? 1 : 0.2}/>
      <rect x="8" y="5" width="2.5" height="10" rx="0.5" fill={color} opacity={bars >= 3 ? 1 : 0.2}/>
      <rect x="11.5" y="2" width="2.5" height="13" rx="0.5" fill={color} opacity={bars >= 4 ? 1 : 0.2}/>
    </svg>
  );
}

export function BatteryIcon({ size = 16, color = 'currentColor', level = 1.0, charging = false }) {
  const fillWidth = Math.round(level * 7); // Max 7 pixels fill width
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Outer border */}
      <rect x="2" y="4" width="10" height="8" rx="1" fill="none" stroke={color} strokeWidth="1.2"/>
      {/* Battery cap */}
      <rect x="12" y="6" width="1.5" height="4" rx="0.5" fill={color}/>
      {/* Inner charge levels */}
      {charging ? (
        // Lightning bolt icon inside if charging
        <path d="M7 5 L5 9 H8 L6 11" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      ) : (
        // Standard charge block
        fillWidth > 0 && <rect x="3.5" y="5.5" width={fillWidth} height="5" fill={color}/>
      )}
    </svg>
  );
}


export function SettingsIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Outer gear ring */}
      <circle cx="8" cy="8" r="4.5" fill={color} opacity="0.15" stroke={color} strokeWidth="1.2"/>
      {/* Center hole */}
      <circle cx="8" cy="8" r="1.5" fill={color} opacity="0.8"/>
      {/* Teeth */}
      <rect x="7" y="1" width="2" height="2" rx="0.5" fill={color} opacity="0.8"/>
      <rect x="7" y="13" width="2" height="2" rx="0.5" fill={color} opacity="0.8"/>
      <rect x="1" y="7" width="2" height="2" rx="0.5" fill={color} opacity="0.8"/>
      <rect x="13" y="7" width="2" height="2" rx="0.5" fill={color} opacity="0.8"/>
      {/* Diagonal teeth */}
      <rect x="3.5" y="3.5" width="1.5" height="1.5" rx="0.3" fill={color} opacity="0.8"/>
      <rect x="11" y="11" width="1.5" height="1.5" rx="0.3" fill={color} opacity="0.8"/>
      <rect x="11" y="3.5" width="1.5" height="1.5" rx="0.3" fill={color} opacity="0.8"/>
      <rect x="3.5" y="11" width="1.5" height="1.5" rx="0.3" fill={color} opacity="0.8"/>
    </svg>
  );
}

export function LabIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Flask neck */}
      <rect x="6" y="1" width="4" height="4" rx="0.5" fill={color} opacity="0.5" stroke={color} strokeWidth="0.8"/>
      {/* Flask body */}
      <path d="M5 5 L3 13 Q3 15 8 15 Q13 15 13 13 L11 5 Z" fill={color} opacity="0.15" stroke={color} strokeWidth="1"/>
      {/* Liquid fill */}
      <path d="M5.5 10 L4 13 Q4 14 8 14 Q12 14 12 13 L10.5 10 Z" fill={color} opacity="0.55"/>
      {/* Bubbles */}
      <circle cx="7" cy="11.5" r="0.7" fill={color} opacity="0.9"/>
      <circle cx="9.5" cy="12" r="0.5" fill={color} opacity="0.7"/>
      <circle cx="8.5" cy="10.5" r="0.4" fill={color} opacity="0.6"/>
      {/* Stopper line */}
      <rect x="5.5" y="4.5" width="5" height="1" rx="0.3" fill={color} opacity="0.7"/>
    </svg>
  );
}
