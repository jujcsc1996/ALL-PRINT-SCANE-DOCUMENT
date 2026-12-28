import React from 'react';

export const AshokaEmblemSvg: React.FC<{ className?: string }> = ({ className = 'w-7 h-9' }) => (
  <svg viewBox="0 0 64 84" fill="none" className={className} aria-label="State Emblem of India">
    {/* Three visible lions crown & silhouettes */}
    <g fill="#475569">
      {/* Center lion */}
      <path d="M32 6c-3.5 0-6 2.6-6 6.2 0 2.1.8 3.8 2 4.9v2.8c-1.8.8-2.8 2.4-2.8 4.4v6.2h13.6v-6.2c0-2-1-3.6-2.8-4.4v-2.8c1.2-1.1 2-2.8 2-4.9C38 8.6 35.5 6 32 6z" />
      {/* Left lion */}
      <path d="M18 14c-2.8 0-4.8 2.2-4.8 5.2 0 1.8.7 3.3 1.7 4.2v2.1c-1.4.7-2.2 2-2.2 3.7v4.3h10.5v-5.2c0-2.5-.8-4.7-2.2-6.1-.4-4.2-1.5-8.2-3-8.2z" opacity="0.88" />
      {/* Right lion */}
      <path d="M46 14c2.8 0 4.8 2.2 4.8 5.2 0 1.8-.7 3.3-1.7 4.2v2.1c1.4.7 2.2 2 2.2 3.7v4.3H40.8v-5.2c0-2.5.8-4.7 2.2-6.1.4-4.2 1.5-8.2 3-8.2z" opacity="0.88" />
      {/* Abacus / pedestal */}
      <rect x="11" y="35.5" width="42" height="4.2" rx="1" />
      <rect x="13" y="41" width="38" height="9" rx="1.5" fill="#64748B" />
      {/* Dharma Chakra on abacus */}
      <circle cx="32" cy="45.5" r="3.8" fill="#F8FAFC" />
      <circle cx="32" cy="45.5" r="2.8" stroke="#334155" strokeWidth="0.9" fill="none" />
      <circle cx="32" cy="45.5" r="0.8" fill="#334155" />
      {/* Side animals indicator on abacus */}
      <circle cx="19" cy="45.5" r="2" fill="#F8FAFC" opacity="0.85" />
      <circle cx="45" cy="45.5" r="2" fill="#F8FAFC" opacity="0.85" />
      {/* Inverted lotus base */}
      <path d="M14 51.5h36l-4.2 7.5H18.2L14 51.5z" fill="#475569" />
      <rect x="16" y="60.5" width="32" height="2.4" rx="1" />
    </g>
    <text
      x="32"
      y="74"
      textAnchor="middle"
      fill="#334155"
      fontSize="7.5"
      fontWeight="700"
      fontFamily="sans-serif"
    >
      सत्यमेव जयते
    </text>
  </svg>
);

export const EciTricolorLogoSvg: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Election Commission of India Logo">
    <rect x="8" y="8" width="48" height="48" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    {/* Stylized tricolor ballot / ECI emblem */}
    <path d="M13 21c9-4 18 4 27 0 4-1.8 8-2.2 11-1v8c-3-1.2-7-.8-11 1-9 4-18-4-27 0v-8z" fill="#FF9933" />
    <path d="M13 29c9-4 18 4 27 0 4-1.8 8-2.2 11-1v8c-3-1.2-7-.8-11 1-9 4-18-4-27 0v-8z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.6" />
    <path d="M13 37c9-4 18 4 27 0 4-1.8 8-2.2 11-1v8c-3-1.2-7-.8-11 1-9 4-18-4-27 0v-8z" fill="#138808" />
    <circle cx="32" cy="32.5" r="3.6" fill="none" stroke="#1E3A8A" strokeWidth="1.2" />
    <circle cx="32" cy="32.5" r="1.2" fill="#1E3A8A" />
  </svg>
);

export const EroSignatureSvg: React.FC<{ className?: string }> = ({ className = 'w-20 h-9' }) => (
  <svg viewBox="0 0 140 56" fill="none" className={className} aria-label="Electoral Registration Officer Signature">
    <path
      d="M14 39c8-18 19-30 27-30 4 0 5 5 2 13-3 8-12 20-18 20-4 0-5-5-1-10 5-7 16-14 23-12 5 1.5 3 9 1 13 3-4 8-10 13-10 4 0 4 6 2 10 3-3 7-7 11-7 4 0 4 5 2 8 3-2 7-5 11-5 5 0 6 4 12 4 9 0 18-3 26-7"
      stroke="#1E293B"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 45c28-3 56-4 92-2"
      stroke="#334155"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.7"
    />
  </svg>
);

export const PortraitFallbackSvg: React.FC<{ className?: string; monochrome?: boolean }> = ({
  className = 'w-full h-full',
  monochrome = false,
}) => (
  <svg
    viewBox="0 0 120 150"
    fill="none"
    className={className}
    aria-label="Voter Portrait Placeholder"
  >
    <rect width="120" height="150" fill={monochrome ? '#E2E8F0' : '#DCE7F3'} />
    <circle cx="60" cy="54" r="24" fill={monochrome ? '#64748B' : '#475569'} />
    <path
      d="M18 142c3-28 20-42 42-42s39 14 42 42H18z"
      fill={monochrome ? '#64748B' : '#334155'}
    />
  </svg>
);

export const GuillocheBackdropSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 340 214"
    preserveAspectRatio="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="eepicCardWarm" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFDF8" />
        <stop offset="45%" stopColor="#FEF2DD" />
        <stop offset="100%" stopColor="#F4E3C3" />
      </linearGradient>
      <linearGradient id="eepicFooterGreen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#DCECD8" />
        <stop offset="50%" stopColor="#E6F2DE" />
        <stop offset="100%" stopColor="#D7EAD2" />
      </linearGradient>
    </defs>
    <rect width="340" height="214" fill="url(#eepicCardWarm)" />
    {/* Subtle wavy security lines */}
    <g stroke="#D97706" strokeWidth="0.45" strokeOpacity="0.16" fill="none">
      <path d="M0 45 Q 85 28, 170 45 T 340 45" />
      <path d="M0 54 Q 85 37, 170 54 T 340 54" />
      <path d="M0 63 Q 85 46, 170 63 T 340 63" />
      <path d="M0 72 Q 85 55, 170 72 T 340 72" />
      <path d="M0 81 Q 85 64, 170 81 T 340 81" />
      <path d="M0 90 Q 85 73, 170 90 T 340 90" />
      <path d="M0 99 Q 85 82, 170 99 T 340 99" />
      <path d="M0 108 Q 85 91, 170 108 T 340 108" />
      <path d="M0 117 Q 85 100, 170 117 T 340 117" />
      <path d="M0 126 Q 85 109, 170 126 T 340 126" />
      <path d="M0 135 Q 85 118, 170 135 T 340 135" />
      <path d="M0 144 Q 85 127, 170 144 T 340 144" />
      <path d="M0 153 Q 85 136, 170 153 T 340 153" />
      <path d="M0 162 Q 85 145, 170 162 T 340 162" />
      <path d="M0 171 Q 85 154, 170 171 T 340 171" />
    </g>
    {/* Subtle vertical tricolor edge bar on left */}
    <rect x="0" y="0" width="4" height="71" fill="#FF9933" opacity="0.55" />
    <rect x="0" y="71" width="4" height="72" fill="#FFFFFF" opacity="0.7" />
    <rect x="0" y="143" width="4" height="71" fill="#138808" opacity="0.55" />
    {/* Bottom green tint band */}
    <rect x="0" y="191" width="340" height="23" fill="url(#eepicFooterGreen)" />
  </svg>
);

export const ScissorsCutSvg: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M20 4L8.12 15.88" strokeLinecap="round" />
    <path d="M14.47 14.48L20 20" strokeLinecap="round" />
    <path d="M8.12 8.12L12 12" strokeLinecap="round" />
  </svg>
);

export const SocialIconsRow: React.FC = () => (
  <div className="flex items-center justify-end gap-1.5" aria-label="Official Social Channels">
    {/* Twitter/X style blue circle */}
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#38BDF8] text-white">
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3">
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.04 4.8a4.28 4.28 0 0 0 1.32 5.71 4.27 4.27 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.14 12.12 12.12 0 0 0 8.56 21c7.87 0 12.18-6.52 12.18-12.18 0-.19 0-.37-.01-.55A8.7 8.7 0 0 0 22.46 6z" />
      </svg>
    </span>
    {/* Facebook rounded square */}
    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#2563EB] text-white">
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    </span>
    {/* YouTube rounded square */}
    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#DC2626] text-white">
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C1.96 8.9 1.96 12 1.96 12s0 3.1.46 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.71.46-4.81.46-4.81s0-3.1-.46-4.81zM9.95 15.05V8.95L15.27 12l-5.32 3.05z" />
      </svg>
    </span>
    {/* Instagram rounded square */}
    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#1E293B] text-white">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3 w-3">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    </span>
  </div>
);
