import React from 'react';

export type CuteStickerVariant = 'ice' | 'droplet' | 'flame' | 'cloud' | 'atom' | 'flask';

interface CuteCardStickerProps {
  variant: CuteStickerVariant;
  size?: 'sm' | 'md';
  className?: string;
}

export const CuteCardSticker: React.FC<CuteCardStickerProps> = ({
  variant,
  size = 'sm',
  className = '',
}) => {
  const dimClass = size === 'md' ? 'h-12 w-12' : 'h-9 w-9 sm:h-10 sm:w-10';

  return (
    <div
      className={`pointer-events-none select-none ${dimClass} ${className}`}
      aria-hidden="true"
    >
      {variant === 'ice' && (
        <svg viewBox="0 0 64 64" className="h-full w-full animate-cute-wiggle drop-shadow-xs">
          <rect x="10" y="12" width="44" height="42" rx="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <path d="M18 20 H30" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
          <g className="animate-tetes-blink">
            <circle cx="24" cy="33" r="3" fill="#0F2942" />
            <circle cx="40" cy="33" r="3" fill="#0F2942" />
            <circle cx="25" cy="32" r="1" fill="#FFFFFF" />
            <circle cx="41" cy="32" r="1" fill="#FFFFFF" />
          </g>
          <circle cx="18" cy="39" r="3.2" fill="#7DD3FC" />
          <circle cx="46" cy="39" r="3.2" fill="#7DD3FC" />
          <path d="M27 41 Q32 46 37 41" fill="none" stroke="#0F2942" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'droplet' && (
        <svg viewBox="0 0 64 64" className="h-full w-full animate-cute-bob drop-shadow-xs">
          <path
            d="M32 6 C32 6 12 28 12 41 C12 52 21 59 32 59 C43 59 52 52 52 41 C52 28 32 6 32 6 Z"
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth="3"
          />
          <path d="M21 35 C21 28 25 22 28 18" fill="none" stroke="#E0F2FE" strokeWidth="3.2" strokeLinecap="round" />
          <g className="animate-tetes-blink">
            <circle cx="25" cy="39" r="3" fill="#0F2942" />
            <circle cx="39" cy="39" r="3" fill="#0F2942" />
            <circle cx="26" cy="38" r="1" fill="#FFFFFF" />
            <circle cx="40" cy="38" r="1" fill="#FFFFFF" />
          </g>
          <circle cx="19" cy="44" r="3" fill="#FCA5A5" opacity="0.8" />
          <circle cx="45" cy="44" r="3" fill="#FCA5A5" opacity="0.8" />
          <path d="M28 45 Q32 49 36 45" fill="none" stroke="#0F2942" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'flame' && (
        <svg viewBox="0 0 64 64" className="h-full w-full animate-cute-bob drop-shadow-xs">
          <path
            d="M33 6 C40 16 51 24 51 39 C51 50 42.5 58 32 58 C21.5 58 13 50 13 39 C13 28 21 21 24 14 C27 19 30 16 33 6 Z"
            fill="#FB923C"
            stroke="#EA580C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M32 28 C37 33 41 37 41 44 C41 49.5 37 53 32 53 C27 53 23 49.5 23 44 C23 38 27 33 32 28 Z"
            fill="#FDE047"
            opacity="0.7"
          />
          <g className="animate-tetes-blink">
            <circle cx="25" cy="39" r="2.8" fill="#0F2942" />
            <circle cx="39" cy="39" r="2.8" fill="#0F2942" />
            <circle cx="26" cy="38" r="1" fill="#FFFFFF" />
            <circle cx="40" cy="38" r="1" fill="#FFFFFF" />
          </g>
          <circle cx="19" cy="43" r="2.8" fill="#F87171" opacity="0.85" />
          <circle cx="45" cy="43" r="2.8" fill="#F87171" opacity="0.85" />
          <path d="M28 45 Q32 49 36 45" fill="none" stroke="#0F2942" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'cloud' && (
        <svg viewBox="0 0 64 64" className="h-full w-full animate-cute-orbit drop-shadow-xs">
          <path
            d="M18 48 H48 A11 11 0 0 0 50 26.5 A15 15 0 0 0 21 23 A12 12 0 0 0 18 48 Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <g className="animate-tetes-blink">
            <circle cx="27" cy="35" r="2.6" fill="#0F2942" />
            <circle cx="39" cy="35" r="2.6" fill="#0F2942" />
          </g>
          <circle cx="22" cy="39" r="2.6" fill="#FBCFE8" />
          <circle cx="44" cy="39" r="2.6" fill="#FBCFE8" />
          <path d="M30 39 Q33 43 36 39" fill="none" stroke="#0F2942" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'atom' && (
        <svg viewBox="0 0 64 64" className="h-full w-full animate-cute-bob drop-shadow-xs">
          <g className="animate-cute-spin-slow" fill="none" stroke="#0284C7" strokeWidth="2.4">
            <ellipse cx="32" cy="32" rx="24" ry="10" transform="rotate(30 32 32)" />
            <ellipse cx="32" cy="32" rx="24" ry="10" transform="rotate(-30 32 32)" />
            <ellipse cx="32" cy="32" rx="24" ry="10" transform="rotate(90 32 32)" />
          </g>
          <circle cx="32" cy="32" r="11" fill="#FDE047" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="28.5" cy="30.5" r="1.8" fill="#0F2942" />
          <circle cx="35.5" cy="30.5" r="1.8" fill="#0F2942" />
          <path d="M29.5 34.5 Q32 37 34.5 34.5" fill="none" stroke="#0F2942" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'flask' && (
        <svg viewBox="0 0 64 64" className="h-full w-full animate-cute-wiggle drop-shadow-xs">
          <circle cx="26" cy="10" r="3" fill="#38BDF8" />
          <circle cx="37" cy="6" r="2.5" fill="#FB923C" />
          <path
            d="M23 14 H41 M26 14 V25 L13 48 Q11 54 17 54 H47 Q53 54 51 48 L38 25 V14"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="2.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path d="M16 44 Q32 39 48 44 L50 48 Q51 52 46 52 H18 Q13 52 14 48 Z" fill="#38BDF8" opacity="0.8" />
          <g className="animate-tetes-blink">
            <circle cx="26" cy="40" r="2.5" fill="#0F2942" />
            <circle cx="38" cy="40" r="2.5" fill="#0F2942" />
          </g>
          <path d="M29 44 Q32 47 35 44" fill="none" stroke="#0F2942" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
};
