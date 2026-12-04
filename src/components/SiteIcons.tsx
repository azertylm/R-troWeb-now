import React from 'react';

interface SiteIconProps {
  siteId: string;
  size?: number;
  className?: string;
}

export const SiteIcon: React.FC<SiteIconProps> = ({ siteId, size = 56, className = '' }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true as const,
  };

  switch (siteId) {
    case 'google':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#FFFFFF" />
          <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15.25" stroke="#E2E8F0" strokeWidth="1.5" />
          <path d="M47.6 32.4c0-1.2-.1-2.3-.3-3.4H32v6.6h8.8c-.4 2.1-1.6 3.9-3.4 5.1v4.2h5.5c3.2-3 4.7-7.4 4.7-12.5z" fill="#4285F4" />
          <path d="M32 48.2c4.4 0 8.1-1.5 10.9-4l-5.5-4.2c-1.5 1-3.4 1.6-5.4 1.6-4.1 0-7.6-2.8-8.9-6.6h-5.6v4.3c2.8 5.5 8.4 8.9 14.5 8.9z" fill="#34A853" />
          <path d="M23.1 35c-.3-1-.5-2-.5-3s.2-2 .5-3v-4.3h-5.6C16.3 27 15.8 29.4 15.8 32s.5 5 1.7 7.3l5.6-4.3z" fill="#FBBC05" />
          <path d="M32 22.4c2.4 0 4.5.8 6.2 2.4l4.7-4.7C40.1 17.5 36.4 15.8 32 15.8c-6.1 0-11.7 3.4-14.5 8.9l5.6 4.3c1.3-3.8 4.8-6.6 8.9-6.6z" fill="#EA4335" />
        </svg>
      );

    case 'lycos':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#18181B" />
          <circle cx="32" cy="32" r="20" fill="#E11D48" fillOpacity="0.16" />
          <path d="M23 18h6v22h14v6H23V18z" fill="#FFFFFF" />
          <circle cx="43" cy="22" r="5" fill="#F43F5E" />
        </svg>
      );

    case 'caramail':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#1C449B" />
          <rect x="13" y="19" width="38" height="26" rx="5" fill="#FFFFFF" />
          <path d="M15 21.5L32 34l17-12.5" stroke="#1C449B" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="26" y="37" width="12" height="3" rx="1.5" fill="#93C5FD" />
        </svg>
      );

    case 'youtube':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#FF0033" />
          <rect x="12" y="18" width="40" height="28" rx="8" fill="#FFFFFF" fillOpacity="0.18" />
          <path d="M27 23.5L42 32l-15 8.5V23.5z" fill="#FFFFFF" />
        </svg>
      );

    case 'msn':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#5B5FC7" />
          <circle cx="43" cy="23" r="6" fill="#A5B4FC" />
          <rect x="35" y="31" width="15" height="14" rx="4" fill="#A5B4FC" />
          <rect x="13" y="21" width="24" height="24" rx="5" fill="#FFFFFF" />
          <path d="M19 28h12v2.8h-4.5V40h-3V30.8H19V28z" fill="#4F46E5" />
        </svg>
      );

    case 'hotmail':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#0078D4" />
          <rect x="24" y="14" width="26" height="36" rx="4" fill="#50E6FF" fillOpacity="0.35" />
          <path d="M26 26l12 8 12-8v16a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4V26z" fill="#28A8EA" />
          <rect x="12" y="20" width="24" height="24" rx="5" fill="#FFFFFF" />
          <circle cx="24" cy="32" r="6" stroke="#0078D4" strokeWidth="3.2" />
        </svg>
      );

    case 'skyblog':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#1E293B" />
          <rect x="14" y="14" width="36" height="36" rx="8" fill="#334155" />
          <path d="M20 24h24M20 32h18M20 40h12" stroke="#E2E8F0" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="44" cy="40" r="5" fill="#F43F5E" />
        </svg>
      );

    case 'altavista':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#334155" />
          <path d="M12 45l14-21 10 13 6-8 10 16H12z" fill="#94A3B8" />
          <path d="M26 24l10 13-5 8H12l14-21z" fill="#E2E8F0" />
          <circle cx="44" cy="20" r="4.5" fill="#38BDF8" />
        </svg>
      );

    case 'voila':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#FF7900" />
          <path d="M18 20l14 26 14-26h-7.5L32 33.5 25.5 20H18z" fill="#FFFFFF" />
          <circle cx="47" cy="44" r="4" fill="#111827" />
        </svg>
      );

    case 'wanadoo':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#111827" />
          <rect x="13" y="13" width="38" height="38" rx="10" fill="#FF7900" />
          <path d="M22 36c3-7 7-11 10-11s7 4 10 11" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M27 40c2-3.5 3.5-5 5-5s3 1.5 5 5" stroke="#111827" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'yahoo':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#6001D2" />
          <path d="M16 20h7.2l6.2 13.5L35.8 20h7L31.4 45h-6.6l3.2-6.8L16 20z" fill="#FFFFFF" />
          <rect x="44" y="20" width="5.2" height="15" rx="2.5" fill="#FFFFFF" transform="rotate(10 46 27)" />
          <circle cx="44.5" cy="42" r="3.2" fill="#FFFFFF" />
        </svg>
      );

    case 'aol':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#0F172A" />
          <text
            x="32"
            y="39"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="21"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
            letterSpacing="-0.5"
          >
            Aol.
          </text>
          <circle cx="51" cy="37" r="3.5" fill="#00B0F0" />
        </svg>
      );

    case 'icq':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#14532D" />
          <circle cx="32" cy="18" r="6" fill="#4ADE80" />
          <circle cx="32" cy="46" r="6" fill="#4ADE80" />
          <circle cx="18" cy="32" r="6" fill="#4ADE80" />
          <circle cx="46" cy="32" r="6" fill="#4ADE80" />
          <circle cx="22" cy="22" r="5.5" fill="#22C55E" />
          <circle cx="42" cy="22" r="5.5" fill="#22C55E" />
          <circle cx="22" cy="42" r="5.5" fill="#EF4444" />
          <circle cx="42" cy="42" r="5.5" fill="#22C55E" />
          <circle cx="32" cy="32" r="7" fill="#FACC15" />
        </svg>
      );

    case 'myspace':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#09090B" />
          <circle cx="20" cy="26" r="4" fill="#94A3B8" />
          <rect x="15" y="32" width="10" height="12" rx="3" fill="#94A3B8" />
          <circle cx="32" cy="24" r="4.8" fill="#CBD5E1" />
          <rect x="26.5" y="31" width="11" height="15" rx="3.5" fill="#CBD5E1" />
          <circle cx="45" cy="21" r="5.6" fill="#FFFFFF" />
          <rect x="38.5" y="29" width="13" height="18" rx="4" fill="#FFFFFF" />
        </svg>
      );

    case 'copainsdavant':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#0284C7" />
          <circle cx="25" cy="26" r="6.5" fill="#FFFFFF" />
          <circle cx="40" cy="27" r="5.5" fill="#BAE6FD" />
          <path d="M14 46c0-6.5 4.8-10.5 11-10.5S36 39.5 36 46" fill="#FFFFFF" />
          <path d="M33 46c.6-5 4-8.5 8.5-8.5 4.5 0 8.5 3.5 8.5 8.5" fill="#BAE6FD" />
        </svg>
      );

    case 'emule':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#78350F" />
          <path d="M22 18l5 12h10l5-12-3 14c3 2.5 5 6 5 10 0 4-4 7-12 7s-12-3-12-7c0-4 2-7.5 5-10l-3-14z" fill="#FDE68A" />
          <circle cx="27" cy="36" r="2.2" fill="#451A03" />
          <circle cx="37" cy="36" r="2.2" fill="#451A03" />
          <ellipse cx="32" cy="43" rx="6" ry="3.2" fill="#D97706" />
        </svg>
      );

    case 'napster':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#0F172A" />
          <path d="M18 33a14 14 0 0 1 28 0" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="14" y="31" width="7" height="13" rx="3.5" fill="#38BDF8" />
          <rect x="43" y="31" width="7" height="13" rx="3.5" fill="#38BDF8" />
          <circle cx="32" cy="38" r="9" fill="#FFFFFF" />
          <circle cx="29" cy="37" r="1.7" fill="#0F172A" />
          <circle cx="35" cy="37" r="1.7" fill="#0F172A" />
        </svg>
      );

    case 'winamp':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#1C1917" />
          <path d="M36 12L19 35h12l-3 17 17-23H33l3-17z" fill="#F59E0B" />
        </svg>
      );

    case 'jvcom':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#EA580C" />
          <text
            x="32"
            y="41"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="26"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            JV
          </text>
        </svg>
      );

    case 'ebay':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#FFFFFF" />
          <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15.25" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="11" y="39" fill="#E53238" fontSize="18" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">e</text>
          <text x="21" y="39" fill="#0064D2" fontSize="18" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">b</text>
          <text x="33" y="39" fill="#F5AF02" fontSize="18" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">a</text>
          <text x="44" y="39" fill="#86B817" fontSize="18" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">y</text>
        </svg>
      );

    case 'wikipedia':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#F8FAFC" />
          <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15.25" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="19" stroke="#334155" strokeWidth="2.5" />
          <text
            x="32"
            y="39"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="22"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            W
          </text>
        </svg>
      );

    case 'prizee':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#7E22CE" />
          <path d="M18 17h28l-2.6 27-11.4 3.5L20.6 44 18 17z" fill="#F97316" />
          <path d="M24 25h16l-.6 6H29.5l.4 4.5h9l-.8 7.5-6.1 1.8-6.1-1.8-.4-4.5h4.2l.2 2 2.1.6 2.1-.6.3-2.7h-8.8L24 25z" fill="#FFFFFF" />
        </svg>
      );

    case 'lequipe':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#D91A21" />
          <rect x="11" y="21" width="42" height="22" rx="4" fill="#FFFFFF" />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fill="#D91A21"
            fontSize="11.5"
            fontWeight="900"
            fontFamily="Plus Jakarta Sans, sans-serif"
            letterSpacing="-0.4"
          >
            L'ÉQUIPE
          </text>
        </svg>
      );

    case 'minitel':
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#44403C" />
          <rect x="14" y="13" width="36" height="26" rx="5" fill="#D6D3D1" />
          <rect x="18" y="17" width="28" height="18" rx="3" fill="#1C1917" />
          <text x="32" y="29" textAnchor="middle" fill="#4ADE80" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">3615</text>
          <rect x="14" y="42" width="36" height="9" rx="3" fill="#A8A29E" />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <rect width="64" height="64" rx="16" fill="#4F46E5" />
          <circle cx="32" cy="32" r="12" fill="#FFFFFF" />
        </svg>
      );
  }
};
