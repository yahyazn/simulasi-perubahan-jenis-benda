import React from 'react';
import { PhaseChangeId } from '../../types/science';

export const StationIllustration: React.FC<{ id: PhaseChangeId; className?: string }> = ({
  id,
  className = 'h-12 w-12',
}) => {
  switch (id) {
    case 'mencair':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="46" cy="18" r="9" fill="#FBBF24" />
          <path d="M16 46 Q32 42 48 46 Q52 54 32 54 Q12 54 16 46 Z" fill="#38BDF8" />
          <rect x="20" y="23" width="22" height="22" rx="5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M25 28 L31 28 L25 34 Z" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );
    case 'membeku':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="14" y="20" width="36" height="30" rx="7" fill="#E0F2FE" stroke="#0891B2" strokeWidth="2.5" />
          <path d="M32 10 V32 M22 15 L42 27 M42 15 L22 27" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="39" r="3" fill="#0891B2" />
          <circle cx="38" cy="42" r="2.5" fill="#0891B2" />
        </svg>
      );
    case 'menguap':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M18 34 H46 L43 52 H21 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 26 C20 20 28 16 24 10" fill="none" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <path d="M34 26 C30 19 38 15 34 8" fill="none" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <path d="M43 26 C39 20 47 16 43 11" fill="none" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'mengembun':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 12 C32 12 18 30 18 40 A14 14 0 0 0 46 40 C46 30 32 12 32 12 Z" fill="#99F6E4" stroke="#0D9488" strokeWidth="2.5" />
          <path d="M25 38 A6 6 0 0 0 30 46" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <circle cx="49" cy="24" r="4" fill="#5EEAD4" />
        </svg>
      );
    case 'menyublim':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="48" rx="18" ry="6" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
          <ellipse cx="32" cy="43" rx="13" ry="5" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
          <path d="M22 32 Q28 24 22 16 M33 30 Q39 21 33 12 M43 32 Q48 24 42 17" fill="none" stroke="#8B5CF6" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'mengkristal':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="32,10 42,26 32,42 22,26" fill="#BFDBFE" stroke="#2563EB" strokeWidth="2.5" />
          <polygon points="16,28 24,38 16,48 8,38" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <polygon points="48,28 56,38 48,48 40,38" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        </svg>
      );
  }
};
