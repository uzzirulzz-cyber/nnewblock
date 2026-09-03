import React from 'react';

interface BlockExchangeLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero' | 'icon';
  className?: string;
  showTagline?: boolean;
}

export const BlockExchangeLogo: React.FC<BlockExchangeLogoProps> = ({
  size = 'md',
  className = '',
  showTagline = true,
}) => {
  // If icon-only
  if (size === 'icon') {
    return (
      <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
        <svg
          viewBox="0 0 100 100"
          className="w-9 h-9 drop-shadow-[0_0_12px_rgba(0,117,255,0.4)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="iconGlobe" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0B1333" />
              <stop offset="80%" stopColor="#040716" />
              <stop offset="100%" stopColor="#0075FF" stopOpacity="0.4" />
            </radialGradient>
            <linearGradient id="iconGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF275" />
              <stop offset="35%" stopColor="#FFD700" />
              <stop offset="70%" stopColor="#D49A1B" />
              <stop offset="100%" stopColor="#8A5A00" />
            </linearGradient>
            <linearGradient id="iconSilverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#CBD5E1" />
              <stop offset="80%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <filter id="iconGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00E5FF" floodOpacity="0.5" />
            </filter>
          </defs>

          {/* Celestial Globe Circle with Outer Gold Trim */}
          <circle cx="50" cy="50" r="44" fill="url(#iconGlobe)" stroke="url(#iconGoldGrad)" strokeWidth="2.5" />
          {/* Globe Grid lines */}
          <ellipse cx="50" cy="50" rx="42" ry="16" stroke="#0075FF" strokeWidth="0.8" strokeOpacity="0.5" fill="none" />
          <line x1="50" y1="6" x2="50" y2="94" stroke="#0075FF" strokeWidth="0.8" strokeOpacity="0.4" />

          {/* Blockchain trailing pixels */}
          <rect x="22" y="32" width="5" height="5" fill="url(#iconGoldGrad)" rx="0.8" />
          <rect x="18" y="39" width="4.5" height="4.5" fill="url(#iconGoldGrad)" rx="0.8" />
          <rect x="24" y="44" width="4" height="4" fill="url(#iconGoldGrad)" rx="0.8" />

          {/* 3D "B" Symbol - Upper Gold Arc & Arrow */}
          <path
            d="M34 24 H56 C67 24 73 30 73 39 C73 45 68 50 60 52 L78 30 M78 30 L80 37 M78 30 L71 28"
            stroke="url(#iconGoldGrad)"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#iconGlow)"
          />

          {/* Lower Silver Arc */}
          <path
            d="M36 50 H58 C70 50 76 57 76 67 C76 77 68 82 54 82 H34 V24"
            stroke="url(#iconSilverGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Center inner arrow head */}
          <polygon points="76,23 88,21 86,33 81,28" fill="url(#iconGoldGrad)" />

          {/* Mini Gold Coin Accent */}
          <circle cx="75" cy="74" r="9" fill="#FFD700" stroke="#FFF" strokeWidth="0.8" />
          <text x="75" y="78" textAnchor="middle" fill="#78350F" fontSize="10" fontWeight="900" fontFamily="sans-serif">₿</text>
        </svg>
      </div>
    );
  }

  // Hero Size (Large emblem with coins, candlesticks, and 3D plaque)
  if (size === 'hero') {
    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        <div className="relative w-72 sm:w-80 h-44 sm:h-48 flex items-center justify-center">
          {/* Cyan/Blue ambient bloom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0075FF]/20 via-[#00E5FF]/10 to-transparent blur-2xl rounded-full -z-10" />

          <svg
            viewBox="0 0 420 260"
            className="w-full h-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.8)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Gradients */}
              <radialGradient id="heroGlobe" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#0D183D" />
                <stop offset="65%" stopColor="#060A1D" />
                <stop offset="100%" stopColor="#001845" />
              </radialGradient>
              <linearGradient id="gold3D" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF7A1" />
                <stop offset="25%" stopColor="#FFD700" />
                <stop offset="55%" stopColor="#E5A817" />
                <stop offset="85%" stopColor="#B47B09" />
                <stop offset="100%" stopColor="#684200" />
              </linearGradient>
              <linearGradient id="silver3D" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="35%" stopColor="#E2E8F0" />
                <stop offset="65%" stopColor="#94A3B8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id="electricBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0075FF" />
                <stop offset="50%" stopColor="#00E5FF" />
                <stop offset="100%" stopColor="#0075FF" />
              </linearGradient>
              <linearGradient id="plaqueBody" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#141E3A" />
                <stop offset="40%" stopColor="#0A1024" />
                <stop offset="100%" stopColor="#030612" />
              </linearGradient>
              <filter id="heroGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#00C2FF" floodOpacity="0.6" />
              </filter>
            </defs>

            {/* Background Circular Globe */}
            <g transform="translate(140, 20)">
              <circle cx="70" cy="70" r="66" fill="url(#heroGlobe)" stroke="url(#gold3D)" strokeWidth="3.5" />
              {/* Globe Longitude / Latitude Rings */}
              <ellipse cx="70" cy="70" rx="63" ry="24" stroke="#0075FF" strokeWidth="1" strokeOpacity="0.6" fill="none" />
              <ellipse cx="70" cy="70" rx="30" ry="65" stroke="#0075FF" strokeWidth="0.8" strokeOpacity="0.4" fill="none" />
              <line x1="70" y1="4" x2="70" y2="136" stroke="#0075FF" strokeWidth="1" strokeOpacity="0.5" />

              {/* Candlestick Bars on the upper right */}
              <g transform="translate(100, 10)">
                {/* Candle 1 (Gold) */}
                <line x1="10" y1="15" x2="10" y2="55" stroke="#FFD700" strokeWidth="1.2" />
                <rect x="7" y="24" width="6" height="24" fill="url(#gold3D)" rx="1" />
                {/* Candle 2 (Electric Blue) */}
                <line x1="20" y1="6" x2="20" y2="48" stroke="#00E5FF" strokeWidth="1.2" />
                <rect x="17" y="14" width="6" height="26" fill="url(#electricBlue)" rx="1" />
                {/* Candle 3 (Tall Blue) */}
                <line x1="30" y1="0" x2="30" y2="42" stroke="#0075FF" strokeWidth="1.2" />
                <rect x="27" y="5" width="6" height="28" fill="#0075FF" rx="1" />
              </g>

              {/* Blockchain Pixels trailing */}
              <rect x="10" y="42" width="7" height="7" fill="url(#gold3D)" rx="1" />
              <rect x="3" y="52" width="6" height="6" fill="url(#gold3D)" rx="1" />
              <rect x="12" y="60" width="5" height="5" fill="url(#gold3D)" rx="1" />
              <rect x="0" y="64" width="4" height="4" fill="url(#gold3D)" rx="1" />

              {/* Monogram "B" with ascending Arrow */}
              {/* Upper Gold segment */}
              <path
                d="M42 34 H80 C95 34 104 42 104 54 C104 63 97 69 86 72"
                stroke="url(#gold3D)"
                strokeWidth="11"
                strokeLinecap="round"
                fill="none"
              />
              {/* Diagonal Soaring Arrow */}
              <line x1="75" y1="75" x2="128" y2="12" stroke="url(#gold3D)" strokeWidth="7" strokeLinecap="round" />
              <polygon points="122,8 142,6 138,26 130,18" fill="url(#gold3D)" />

              {/* Lower Silver Segment */}
              <path
                d="M48 70 H84 C99 70 108 79 108 94 C108 108 97 117 78 117 H40 V34"
                stroke="url(#silver3D)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              {/* Three 3D Minted Crypto Coins */}
              {/* Coin 1: Gold Bitcoin (Front Left) */}
              <g transform="translate(90, 80)">
                <circle cx="18" cy="18" r="16" fill="url(#gold3D)" stroke="#FFE875" strokeWidth="1.5" />
                <circle cx="18" cy="18" r="13" fill="#D99B26" stroke="#9A6500" strokeWidth="0.8" />
                <text x="18" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="sans-serif">₿</text>
              </g>
              {/* Coin 2: Silver Ethereum (Middle Right) */}
              <g transform="translate(116, 88)">
                <circle cx="14" cy="14" r="13" fill="url(#silver3D)" stroke="#FFFFFF" strokeWidth="1.2" />
                <polygon points="14,4 8,14 14,11 20,14" fill="#FFFFFF" />
                <polygon points="14,12 8,15 14,24 20,15" fill="#CBD5E1" />
              </g>
              {/* Coin 3: Bronze BNB (Far Right) */}
              <g transform="translate(138, 92)">
                <circle cx="12" cy="12" r="11" fill="#1E2026" stroke="url(#gold3D)" strokeWidth="1.2" />
                <polygon points="12,6 8,10 12,14 16,10" fill="#F3BA2F" />
                <polygon points="12,14 8,18 12,22 16,18" fill="#F3BA2F" />
              </g>
            </g>

            {/* Plaque Base with Gold Edges & Electric Blue Halo */}
            <g transform="translate(10, 160)">
              {/* Blue Neon Glow under plaque */}
              <path
                d="M30 15 L50 0 H350 L370 15 L385 45 L370 75 H30 L15 45 Z"
                fill="none"
                stroke="#00E5FF"
                strokeWidth="8"
                opacity="0.5"
                filter="url(#heroGlow)"
              />
              {/* Outer Gold Border Plaque */}
              <path
                d="M30 15 L50 0 H350 L370 15 L385 45 L370 75 H30 L15 45 Z"
                fill="url(#plaqueBody)"
                stroke="url(#gold3D)"
                strokeWidth="3.5"
              />
              {/* Inner Rim */}
              <path
                d="M35 18 L52 6 H348 L365 18 L378 45 L365 70 H35 L22 45 Z"
                fill="none"
                stroke="#0075FF"
                strokeWidth="1.2"
                opacity="0.8"
              />

              {/* Wordmark: BLOCK in 3D Gold */}
              <text
                x="65"
                y="48"
                fill="url(#gold3D)"
                fontSize="38"
                fontWeight="900"
                fontFamily="system-ui, -apple-system, sans-serif"
                letterSpacing="1"
                filter="drop-shadow(0 2px 4px rgba(0,0,0,0.8))"
              >
                BLOCK
              </text>

              {/* Wordmark: EXCHANGE in 3D Silver */}
              <text
                x="200"
                y="48"
                fill="url(#silver3D)"
                fontSize="38"
                fontWeight="900"
                fontFamily="system-ui, -apple-system, sans-serif"
                letterSpacing="1"
                filter="drop-shadow(0 2px 4px rgba(0,0,0,0.8))"
              >
                EXCHANGE
              </text>

              {/* Lower Shelf Tagline: — CRYPTO TRADING — */}
              <line x1="75" y1="62" x2="135" y2="62" stroke="url(#gold3D)" strokeWidth="1.5" />
              <text
                x="200"
                y="65"
                textAnchor="middle"
                fill="#FFD700"
                fontSize="11"
                fontWeight="800"
                fontFamily="system-ui, -apple-system, sans-serif"
                letterSpacing="6"
              >
                CRYPTO TRADING
              </text>
              <line x1="265" y1="62" x2="325" y2="62" stroke="url(#gold3D)" strokeWidth="1.5" />
            </g>
          </svg>
        </div>
      </div>
    );
  }

  // Standard Header / Navbar Size (size === 'md' or 'sm' or 'lg')
  const isSm = size === 'sm';
  const isLg = size === 'lg';

  return (
    <div className={`flex items-center space-x-2.5 sm:space-x-3 select-none shrink-0 ${className}`}>
      {/* 3D Gold/Silver Emblem */}
      <div className={`relative flex items-center justify-center shrink-0 ${isSm ? 'w-8 h-8' : isLg ? 'w-12 h-12' : 'w-10 h-10'}`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_0_10px_rgba(0,117,255,0.4)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="navGlobe" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0F1B42" />
              <stop offset="85%" stopColor="#050818" />
              <stop offset="100%" stopColor="#0075FF" stopOpacity="0.4" />
            </radialGradient>
            <linearGradient id="navGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF275" />
              <stop offset="40%" stopColor="#FFD700" />
              <stop offset="80%" stopColor="#D49A1B" />
              <stop offset="100%" stopColor="#8A5A00" />
            </linearGradient>
            <linearGradient id="navSilver" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
          </defs>

          {/* Globe & Gold rim */}
          <circle cx="50" cy="50" r="44" fill="url(#navGlobe)" stroke="url(#navGold)" strokeWidth="2.5" />
          <ellipse cx="50" cy="50" rx="42" ry="16" stroke="#0075FF" strokeWidth="0.8" strokeOpacity="0.5" fill="none" />
          <line x1="50" y1="6" x2="50" y2="94" stroke="#0075FF" strokeWidth="0.8" strokeOpacity="0.4" />

          {/* Blockchain trailing pixels */}
          <rect x="22" y="32" width="5" height="5" fill="url(#navGold)" rx="0.8" />
          <rect x="18" y="39" width="4.5" height="4.5" fill="url(#navGold)" rx="0.8" />
          <rect x="24" y="44" width="4" height="4" fill="url(#navGold)" rx="0.8" />

          {/* Gold Upper Arc & Arrow */}
          <path
            d="M34 25 H56 C67 25 73 31 73 40 C73 46 68 51 60 53"
            stroke="url(#navGold)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line x1="55" y1="55" x2="80" y2="22" stroke="url(#navGold)" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="76,19 86,20 83,30 80,25" fill="url(#navGold)" />

          {/* Silver Lower Arc */}
          <path
            d="M36 50 H58 C70 50 76 57 76 67 C76 77 68 82 54 82 H34 V25"
            stroke="url(#navSilver)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Bitcoin Mini Coin */}
          <circle cx="75" cy="74" r="8.5" fill="#FFD700" stroke="#FFF" strokeWidth="0.8" />
          <text x="75" y="77.5" textAnchor="middle" fill="#78350F" fontSize="9" fontWeight="900">₿</text>
        </svg>
      </div>

      {/* Brand Plaque Wordmark */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center tracking-tight leading-none">
          <span
            className={`font-black bg-gradient-to-b from-[#FFF275] via-[#FFD700] to-[#B47B09] bg-clip-text text-transparent drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] ${
              isSm ? 'text-base' : isLg ? 'text-2xl' : 'text-lg sm:text-xl'
            }`}
          >
            BLOCK
          </span>
          <span
            className={`font-black bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] ${
              isSm ? 'text-base' : isLg ? 'text-2xl' : 'text-lg sm:text-xl'
            }`}
          >
            EXCHANGE
          </span>
        </div>

        {showTagline && (
          <div className="flex items-center space-x-1.5 mt-0.5">
            <div className="h-[1px] w-3 bg-gradient-to-r from-transparent to-[#E5A817]" />
            <span
              className={`font-mono font-bold tracking-[0.25em] text-[#FFD700] uppercase ${
                isSm ? 'text-[7px]' : 'text-[8.5px]'
              }`}
            >
              CRYPTO TRADING
            </span>
            <div className="h-[1px] w-3 bg-gradient-to-l from-transparent to-[#E5A817]" />
          </div>
        )}
      </div>
    </div>
  );
};
