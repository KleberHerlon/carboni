import React from 'react';
import './CarboniEmblem.css';

interface AdaptiveEmblemProps {
  size?: number;
  className?: string;
}

/**
 * Official Carboni seal adapted to light (ivory) and dark (obsidian) surfaces
 * via CSS --surface-t cross-fade, preserving exact artwork geometry.
 */
export const AdaptiveEmblem: React.FC<AdaptiveEmblemProps> = ({ size = 48, className = '' }) => (
  <span
    className={`emblem-adaptive ${className}`}
    style={{ '--emblem-size': `${size}px` } as React.CSSProperties}
    aria-hidden="true"
  >
    <img src="/images/logo-seal-light.png" alt="" className="emblem-adaptive__light" />
    <img src="/images/logo-seal-dark.png" alt="" className="emblem-adaptive__dark" />
  </span>
);

interface DialEmblemProps {
  t: number;
  isDragging: boolean;
}

/**
 * Interactive center Carboni seal dial:
 * - Cross-fades from pearlescent ivory/gold (t=0) to dark charcoal/gold (t=1)
 * - Inside the central eclipse aperture:
 *   - Dragging to Trevas (t -> 1): moon slides over the sun closing the eclipse, corona ignites, Saturn rotates gently
 *   - Dragging to Luz (t -> 0): moon withdraws, sun & fine rays open brightly
 */
export const DialEmblem: React.FC<DialEmblemProps> = ({ t, isDragging }) => {
  const safeT = Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0.5;
  // Moon slides from off-center (-14px at Luz) to dead center (0px at Trevas)
  const moonShiftX = -14 * (1 - safeT);
  const moonShiftY = 3 * (1 - safeT);
  const moonOpacity = 0.25 + 0.75 * safeT;

  // Sun core & rays brighten as t -> 0 (Luz)
  const sunStrength = Math.max(0, 1 - safeT * 1.15);
  // Eclipse golden corona intensifies as t -> 1 (Trevas)
  const coronaStrength = Math.max(0.15, Math.pow(safeT, 1.35));
  // Saturn orbits gently with t
  const saturnAngle = (safeT - 0.5) * 44;

  const rayAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <div className={`dial-emblem ${isDragging ? 'dial-emblem--dragging' : ''}`} aria-hidden="true">
      <img src="/images/logo-seal-pearl.png" alt="" className="dial-emblem__layer dial-emblem__layer--pearl" />
      <img src="/images/logo-seal-dark.png" alt="" className="dial-emblem__layer dial-emblem__layer--dark" />

      <svg viewBox="0 0 100 100" className="dial-emblem__celestial">
        <defs>
          <radialGradient id="carboniSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff4d2" stopOpacity={0.95 * sunStrength} />
            <stop offset="65%" stopColor="#d8af5c" stopOpacity={0.85 * sunStrength} />
            <stop offset="100%" stopColor="#c69f53" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="carboniCoronaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="56%" stopColor="#e9ca85" stopOpacity={0.9 * coronaStrength} />
            <stop offset="80%" stopColor="#b88735" stopOpacity={0.45 * coronaStrength} />
            <stop offset="100%" stopColor="#b88735" stopOpacity="0" />
          </radialGradient>
          <clipPath id="eclipseAperture">
            <circle cx="50" cy="50" r="11.2" />
          </clipPath>
        </defs>

        {/* Subtle golden eclipse corona halo */}
        <circle cx="50" cy="50" r="16.5" fill="url(#carboniCoronaGlow)" />

        {/* Solar rays released when approaching Luz */}
        <g opacity={sunStrength * 0.95} stroke="#d4aa57" strokeWidth="0.65" strokeLinecap="round">
          {rayAngles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const r1 = 11.8;
            const r2 = 16.5 + sunStrength * 3.5;
            return (
              <line
                key={deg}
                x1={50 + r1 * Math.cos(rad)}
                y1={50 + r1 * Math.sin(rad)}
                x2={50 + r2 * Math.cos(rad)}
                y2={50 + r2 * Math.sin(rad)}
              />
            );
          })}
        </g>

        {/* Central eclipse aperture: Sun disc + Sliding Moon */}
        <g clipPath="url(#eclipseAperture)">
          <circle
            cx="50"
            cy="50"
            r="11.2"
            fill={safeT < 0.4 ? 'url(#carboniSunGlow)' : 'rgba(198,159,83,0.18)'}
          />
          <circle
            cx={50 + moonShiftX}
            cy={50 + moonShiftY}
            r="10.4"
            fill="#0a0809"
            opacity={moonOpacity}
          />
        </g>

        {/* Crisp eclipse ring */}
        <circle
          cx="50"
          cy="50"
          r="11.1"
          fill="none"
          stroke="#d9b66c"
          strokeWidth={0.7 + 0.55 * coronaStrength}
          opacity={0.6 + 0.4 * coronaStrength}
        />

        {/* Rotating Saturn orbit indicator */}
        <g transform={`rotate(${saturnAngle} 50 50)`} opacity="0.88">
          <circle cx="67.5" cy="36.5" r="2.2" fill="#d8b467" />
          <ellipse
            cx="67.5"
            cy="36.5"
            rx="5.2"
            ry="1.5"
            transform="rotate(-24 67.5 36.5)"
            fill="none"
            stroke="#e8c982"
            strokeWidth="0.7"
          />
        </g>
      </svg>
    </div>
  );
};
