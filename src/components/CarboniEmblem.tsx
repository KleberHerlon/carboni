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
 * - Narrow crossover (0.34..0.48) keeps the seal crisp & high-contrast in Luz, Crepúsculo, and Trevas
 * - Inside the central eclipse aperture:
 *   - Dragging to Trevas (t -> 1): moon slides over the sun closing the eclipse, corona ignites, Saturn rotates gently
 *   - Dragging to Luz (t -> 0): moon withdraws, sun & fine rays open in rich bronze-gold
 */
export const DialEmblem: React.FC<DialEmblemProps> = ({ t, isDragging }) => {
  const safeT = Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0.5;
  // Crisp narrow crossover so Crepúsculo (0.5) & Trevas (1.0) show bold dark gold-engraved seal,
  // and Luz (0.0) shows bold pearlescent graphite/bronze seal — never 50% washed out
  const darkMix = Math.max(0, Math.min(1, (safeT - 0.34) / 0.14));
  const pearlOpacity = 1 - darkMix;
  const darkOpacity = darkMix;

  // Moon slides from off-center (-14px at Luz) to dead center (0px at Trevas)
  const moonShiftX = -14 * (1 - safeT);
  const moonShiftY = 3 * (1 - safeT);
  const moonOpacity = 0.28 + 0.72 * safeT;

  // Sun core & rays brighten as t -> 0 (Luz)
  const sunStrength = Math.max(0, 1 - safeT * 1.15);
  // Eclipse golden corona intensifies as t -> 1 (Trevas)
  const coronaStrength = Math.max(0.22, Math.pow(safeT, 1.25));
  // Saturn orbits gently with t
  const saturnAngle = (safeT - 0.5) * 44;

  const isLightSeal = darkMix < 0.5;
  const rayStroke = isLightSeal ? '#9e6b14' : '#e8c474';
  const ringStroke = isLightSeal ? '#8f5e10' : '#f2d283';
  const saturnFill = isLightSeal ? '#9a6814' : '#f0cf80';
  const saturnRing = isLightSeal ? '#6e490a' : '#f6dfa4';

  const rayAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <div
      className={`dial-emblem ${isDragging ? 'dial-emblem--dragging' : ''}`}
      style={{ '--dark-mix': darkMix.toFixed(4) } as React.CSSProperties}
      aria-hidden="true"
    >
      <img
        src="/images/logo-seal-pearl.png"
        alt=""
        className="dial-emblem__layer"
        style={{ opacity: pearlOpacity }}
      />
      <img
        src="/images/logo-seal-dark.png"
        alt=""
        className="dial-emblem__layer"
        style={{ opacity: darkOpacity }}
      />

      <svg viewBox="0 0 100 100" className="dial-emblem__celestial">
        <defs>
          <radialGradient id="carboniSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff8e0" stopOpacity={0.98 * sunStrength} />
            <stop offset="65%" stopColor="#d9a53b" stopOpacity={0.9 * sunStrength} />
            <stop offset="100%" stopColor="#a87618" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="carboniCoronaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="56%" stopColor="#f2d283" stopOpacity={0.95 * coronaStrength} />
            <stop offset="80%" stopColor="#c79238" stopOpacity={0.55 * coronaStrength} />
            <stop offset="100%" stopColor="#b88735" stopOpacity="0" />
          </radialGradient>
          <clipPath id="eclipseAperture">
            <circle cx="50" cy="50" r="11.2" />
          </clipPath>
        </defs>

        {/* Subtle golden eclipse corona halo */}
        <circle cx="50" cy="50" r="17" fill="url(#carboniCoronaGlow)" />

        {/* Solar rays released when approaching Luz */}
        <g opacity={sunStrength} stroke={rayStroke} strokeWidth="0.82" strokeLinecap="round">
          {rayAngles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const r1 = 11.8;
            const r2 = 16.8 + sunStrength * 3.8;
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
            fill={safeT < 0.42 ? 'url(#carboniSunGlow)' : 'rgba(229,193,112,0.22)'}
          />
          <circle
            cx={50 + moonShiftX}
            cy={50 + moonShiftY}
            r="10.4"
            fill="#090708"
            opacity={moonOpacity}
          />
        </g>

        {/* Crisp eclipse ring */}
        <circle
          cx="50"
          cy="50"
          r="11.1"
          fill="none"
          stroke={ringStroke}
          strokeWidth={0.9 + 0.55 * coronaStrength}
          opacity={0.78 + 0.22 * coronaStrength}
        />

        {/* Rotating Saturn orbit indicator */}
        <g transform={`rotate(${saturnAngle} 50 50)`} opacity="0.96">
          <circle cx="67.5" cy="36.5" r="2.3" fill={saturnFill} />
          <ellipse
            cx="67.5"
            cy="36.5"
            rx="5.4"
            ry="1.6"
            transform="rotate(-24 67.5 36.5)"
            fill="none"
            stroke={saturnRing}
            strokeWidth="0.85"
          />
        </g>
      </svg>
    </div>
  );
};
