import { useId } from 'react';

type AppIconProps = {
  name: string;
  className?: string;
};

const knownIcons = new Set(['nexamart', 'jobseeker', 'touchline', 'restaurant']);

const fallbackPalettes = [
  ['#4A5FD4', '#2F3FA8', '#1F2B73'],
  ['#0E7490', '#155E75', '#164E63'],
  ['#7C3AED', '#5B21B6', '#4C1D95'],
  ['#059669', '#047857', '#065F46'],
  ['#CA8A04', '#A16207', '#854D0E'],
  ['#DC2626', '#B91C1C', '#991B1B'],
  ['#2563EB', '#1D4ED8', '#1E40AF'],
  ['#9333EA', '#7E22CE', '#6B21A8'],
];

function hashName(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return h;
}

export function AppIcon({ name, className = 'h-14 w-14' }: AppIconProps) {
  const uid = useId().replace(/:/g, '');
  const id = (suffix: string) => `${name}-${suffix}-${uid}`;
  const known = knownIcons.has(name);
  const palette = fallbackPalettes[hashName(name) % fallbackPalettes.length];
  const initial = name.replace(/[^a-zA-Z0-9]/g, '').charAt(0).toUpperCase() || 'A';

  return (
    <svg
      viewBox="0 0 256 256"
      role="img"
      aria-hidden="true"
      className={`appicon ${className}`}
    >
      <defs>
        {name === 'nexamart' && (
          <linearGradient id={id('bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9B2C3E" />
            <stop offset="0.55" stopColor="#7A1E2B" />
            <stop offset="1" stopColor="#54131D" />
          </linearGradient>
        )}
        {name === 'jobseeker' && (
          <linearGradient id={id('bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#B08A3E" />
            <stop offset="0.6" stopColor="#8A6A22" />
            <stop offset="1" stopColor="#6B5014" />
          </linearGradient>
        )}
        {name === 'touchline' && (
          <linearGradient id={id('bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#23594A" />
            <stop offset="0.6" stopColor="#15382F" />
            <stop offset="1" stopColor="#0C2620" />
          </linearGradient>
        )}
        {name === 'restaurant' && (
          <linearGradient id={id('bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#C45A35" />
            <stop offset="0.55" stopColor="#A3411F" />
            <stop offset="1" stopColor="#7A2E14" />
          </linearGradient>
        )}
        {!known && (
          <linearGradient id={id('bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={palette[0]} />
            <stop offset="0.58" stopColor={palette[1]} />
            <stop offset="1" stopColor={palette[2]} />
          </linearGradient>
        )}
      </defs>

      <rect width="256" height="256" rx="68" fill={`url(#${id('bg')})`} />
      <circle cx="70" cy="52" r="90" fill="#FFFFFF" opacity="0.06" />

      {name === 'nexamart' && (
        <g>
          <path
            d="M107 88V76a21 21 0 0 1 42 0v12"
            fill="none"
            stroke="#F7EAEC"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M76 88h104l-8 98a12 12 0 0 1-12 11H96a12 12 0 0 1-12-11L76 88Z"
            fill="#F7EAEC"
          />
          <path
            d="M96 102h16l31 41v-41h16v70h-16l-31-41v41H96v-70Z"
            fill="#7A1E2B"
          />
          <g fill="#7A1E2B" opacity="0.9">
            <rect x="96" y="181" width="4" height="10" rx="1" />
            <rect x="104" y="181" width="7" height="10" rx="1" />
            <rect x="115" y="181" width="3" height="10" rx="1" />
            <rect x="122" y="181" width="6" height="10" rx="1" />
            <rect x="132" y="181" width="4" height="10" rx="1" />
            <rect x="140" y="181" width="8" height="10" rx="1" />
            <rect x="152" y="181" width="3" height="10" rx="1" />
            <rect x="159" y="181" width="4" height="10" rx="1" />
          </g>
        </g>
      )}

      {name === 'jobseeker' && (
        <g>
          <path
            d="M106 104V92a14 14 0 0 1 14-14h16a14 14 0 0 1 14 14v12"
            fill="none"
            stroke="#FBF4E2"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <rect x="62" y="102" width="132" height="90" rx="16" fill="#FBF4E2" />
          <rect x="62" y="132" width="132" height="11" fill="#8A6A22" opacity="0.35" />
          <circle cx="128" cy="163" r="25" fill="#8A6A22" />
          <path
            d="M116 163l8 8 17-19"
            fill="none"
            stroke="#FBF4E2"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {name === 'touchline' && (
        <g>
          <circle cx="128" cy="128" r="60" fill="#EAF3EF" />
          <path
            d="M128 92l17 12-6 20h-22l-6-20 17-12Z"
            fill="#15382F"
          />
          <path
            d="M86 148l16 4 8 18-12 8a60 60 0 0 1-12-30Z"
            fill="#15382F"
            opacity="0.85"
          />
          <path
            d="M170 148l-16 4-8 18 12 8a60 60 0 0 0 12-30Z"
            fill="#15382F"
            opacity="0.85"
          />
          <path
            d="M56 128h22l10-18 14 40 12-22h86"
            fill="none"
            stroke="#D8B45E"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {name === 'restaurant' && (
        <g>
          <path
            d="M78 156c0-27.6 22.4-50 50-50s50 22.4 50 50"
            fill="#FFF4EE"
          />
          <circle cx="128" cy="98" r="8" fill="#FFF4EE" />
          <rect x="70" y="156" width="116" height="12" rx="6" fill="#FFF4EE" />
          <rect x="150" y="122" width="34" height="52" rx="5" fill="#D8B45E" opacity="0.95" />
          <path
            d="M157 134h20M157 144h20M157 154h12"
            fill="none"
            stroke="#7A2E14"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M92 140v-10M84 130v10a8 8 0 0 0 16 0v-10M92 148v20"
            fill="none"
            stroke="#A3411F"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {!known && (
        <text
          x="128"
          y="146"
          textAnchor="middle"
          fontSize="96"
          fontWeight="700"
          fill="rgba(255,255,255,0.92)"
          fontFamily="'Segoe UI Variable Text', 'Segoe UI', sans-serif"
        >
          {initial}
        </text>
      )}
    </svg>
  );
}

export function StoreLogo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`appicon ${className}`}>
      <defs>
        <linearGradient id="store-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9B2C3E" />
          <stop offset="1" stopColor="#54131D" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="17" fill="url(#store-mark)" />
      <path d="M18 20h9l11 20V20h8v24h-8L27 24v20h-9V20Z" fill="#F7EAEC" />
      <circle cx="46" cy="42" r="3.4" fill="#D8B45E" />
    </svg>
  );
}
