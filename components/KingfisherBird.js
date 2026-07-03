export default function KingfisherBird({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 260 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="backGrad" x1="60" y1="20" x2="220" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="45%" stopColor="#1E6FFF" />
          <stop offset="100%" stopColor="#0B2E6B" />
        </linearGradient>
        <linearGradient id="bellyGrad" x1="90" y1="80" x2="190" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B81" />
          <stop offset="100%" stopColor="#FF2D55" />
        </linearGradient>
        <linearGradient id="wingGrad" x1="40" y1="60" x2="150" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="60%" stopColor="#1E6FFF" />
          <stop offset="100%" stopColor="#0A2A66" />
        </linearGradient>
        <radialGradient id="eyeShine" cx="0.35" cy="0.3" r="0.7">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="#050505" />
        </radialGradient>
        <filter id="featherTexture">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" />
        </filter>
      </defs>

      {/* tail feathers */}
      <g id="tailGroup" style={{ transformOrigin: "70px 110px" }}>
        <path d="M70 105 C 30 108, 5 118, -10 138 C 20 132, 48 122, 70 112 Z" fill="url(#wingGrad)" opacity="0.95" />
        <path d="M72 112 C 34 122, 12 138, 2 158 C 32 146, 56 132, 72 118 Z" fill="#0B2E6B" opacity="0.9" />
      </g>

      {/* back wing (flaps behind body) */}
      <g id="wingBack" className="wing wing-back" style={{ transformOrigin: "128px 88px" }}>
        <path
          d="M128 88 C 90 60, 55 68, 40 105 C 78 108, 108 104, 128 88 Z"
          fill="url(#wingGrad)"
        />
        <path d="M60 82 C 78 88, 96 90, 118 90" stroke="#00E5FF" strokeWidth="1.2" opacity="0.5" fill="none" />
        <path d="M55 92 C 74 98, 94 100, 116 98" stroke="#00E5FF" strokeWidth="1" opacity="0.4" fill="none" />
      </g>

      {/* body */}
      <ellipse cx="145" cy="100" rx="58" ry="38" fill="url(#backGrad)" />
      <ellipse cx="150" cy="112" rx="42" ry="26" fill="url(#bellyGrad)" opacity="0.92" />
      <ellipse cx="150" cy="112" rx="42" ry="26" fill="black" opacity="0" filter="url(#featherTexture)" />

      {/* throat patch */}
      <ellipse cx="185" cy="95" rx="14" ry="9" fill="#FFF5F0" opacity="0.9" />

      {/* front wing (flaps in front, main visible flutter) */}
      <g id="wingFront" className="wing wing-front" style={{ transformOrigin: "135px 92px" }}>
        <path
          d="M135 92 C 98 68, 62 78, 46 112 C 84 114, 116 108, 135 92 Z"
          fill="url(#wingGrad)"
        />
        <path d="M62 92 C 80 96, 100 98, 122 96" stroke="#FF6B81" strokeWidth="1.2" opacity="0.55" fill="none" />
        <path d="M58 102 C 78 108, 98 110, 120 106" stroke="#00E5FF" strokeWidth="1" opacity="0.45" fill="none" />
      </g>

      {/* head */}
      <circle cx="205" cy="72" r="30" fill="url(#backGrad)" />
      <ellipse cx="212" cy="82" rx="10" ry="7" fill="url(#bellyGrad)" opacity="0.5" />

      {/* eye stripe */}
      <path d="M188 62 C 198 58, 212 58, 222 64" stroke="#0B2E6B" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6" />

      {/* eye */}
      <circle cx="214" cy="66" r="5.5" fill="url(#eyeShine)" />

      {/* beak */}
      <path d="M232 68 L 258 60 L 232 78 Z" fill="#1a1a1a" />
      <path d="M232 70 L 256 64 L 232 76 Z" fill="#FF2D55" opacity="0.85" />

      {/* crest feathers */}
      <path d="M195 46 C 198 36, 204 30, 210 28 C 206 38, 202 44, 195 46Z" fill="#00E5FF" opacity="0.85" />
      <path d="M205 44 C 210 33, 217 28, 224 27 C 219 37, 213 43, 205 44Z" fill="#1E6FFF" opacity="0.85" />
    </svg>
  );
}