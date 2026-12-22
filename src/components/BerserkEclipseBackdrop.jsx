import React from 'react';

export default function BerserkEclipseBackdrop({ isBerserk }) {
  if (!isBerserk) {
    return (
      <div aria-hidden="true" className="pointer-events-none relative mx-auto mb-6 flex justify-center">
        <div className="absolute -top-10 h-[360px] w-[360px] rounded-full border border-[var(--card-border)] sm:h-[440px] sm:w-[440px]" />
        <div className="absolute -top-24 h-[480px] w-[480px] rounded-full border border-dashed border-[var(--card-border)] opacity-70 sm:h-[580px] sm:w-[580px]" />
        <div className="eclipse-sphere h-56 w-56 rounded-full sm:h-72 sm:w-72" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none relative mx-auto mb-4 flex justify-center">
      {/* Dramatic Crimson Eclipse Atmosphere & Manga Horizon */}
      <svg
        viewBox="0 0 1200 440"
        className="absolute -top-14 left-1/2 h-[390px] w-[1120px] max-w-none -translate-x-1/2 opacity-90 sm:-top-16 sm:h-[460px]"
        fill="none"
      >
        <defs>
          <radialGradient id="eclipseAura" cx="50%" cy="40%" r="52%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.62" />
            <stop offset="32%" stopColor="#b91c1c" stopOpacity="0.34" />
            <stop offset="68%" stopColor="#450a0a" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#050102" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="bladeSteel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#64748b" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#1e1b22" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#070305" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* Blood Sky Bloom */}
        <ellipse cx="600" cy="185" rx="540" ry="205" fill="url(#eclipseAura)" />

        {/* Orbital Eclipse Etched Circles */}
        <circle cx="600" cy="180" r="195" stroke="#dc2626" strokeOpacity="0.34" strokeWidth="1.3" />
        <circle cx="600" cy="180" r="248" stroke="#ef4444" strokeOpacity="0.24" strokeDasharray="6 8" strokeWidth="1.2" />
        <circle cx="600" cy="180" r="308" stroke="#991b1b" strokeOpacity="0.25" strokeWidth="1" />

        {/* Left Jagged Crags & Monolith Horizon (Eclipse Landscape) */}
        <path
          d="M0 430 L0 320 L55 290 L110 340 L175 265 L245 355 L325 315 L410 385 L515 360 L600 392 L695 362 L795 385 L885 318 L960 350 L1035 270 L1110 332 L1160 295 L1200 325 L1200 430 Z"
          fill="#070204"
          fillOpacity="0.88"
          stroke="#7f1d1d"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />

        {/* Iconic Planted Great-Sword Monolith Silhouette (Right Foreground Edge) */}
        <g transform="translate(995, 118) rotate(11)" opacity="0.82">
          <polygon points="18,0 36,28 36,235 0,235 0,28" fill="url(#bladeSteel)" stroke="#dc2626" strokeOpacity="0.42" strokeWidth="1.2" />
          <line x1="18" y1="8" x2="18" y2="230" stroke="#e2e8f0" strokeOpacity="0.28" strokeWidth="1.4" />
          <rect x="-12" y="232" width="60" height="12" rx="2" fill="#180a0d" stroke="#ef4444" strokeOpacity="0.45" />
          <rect x="13" y="244" width="10" height="44" rx="2" fill="#270c10" />
        </g>

        {/* Left Giant Rune Obelisk Silhouette */}
        <g transform="translate(135, 145) rotate(-9)" opacity="0.72">
          <polygon points="14,0 28,22 24,200 4,200 0,22" fill="#0d0609" stroke="#dc2626" strokeOpacity="0.38" strokeWidth="1.2" />
          <line x1="14" y1="24" x2="14" y2="165" stroke="#ef4444" strokeOpacity="0.3" strokeWidth="1" />
        </g>
      </svg>

      {/* Center Glowing Black Sun Eclipse Orb with Carved Sacrifice Rune */}
      <div className="eclipse-sphere relative flex h-60 w-60 items-center justify-center rounded-full sm:h-72 sm:w-72">
        <svg viewBox="0 0 120 120" className="h-32 w-32 opacity-40 sm:h-36 sm:w-36" fill="none" stroke="#ef4444" strokeWidth="2.1">
          <path d="M60 12L86 44L60 66L34 44L60 12Z" />
          <path d="M60 66L86 92L60 112L34 92L60 66Z" />
          <path d="M60 12V112" />
          <path d="M31 46L89 90" />
          <path d="M89 46L31 90" />
        </svg>
      </div>
    </div>
  );
}
