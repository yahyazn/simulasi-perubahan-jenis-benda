import React from 'react';
import { CuteCardSticker } from './CuteCardSticker';

export const PhysicsBackdrop: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle Tiled Physics Silhouettes: Instruments, Atoms & Thermal Formulas */}
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="physics-silhouette-tile"
            width="360"
            height="340"
            patternUnits="userSpaceOnUse"
          >
            {/* Erlenmeyer Flask silhouette */}
            <g
              transform="translate(26, 22) rotate(-10)"
              fill="none"
              stroke="rgba(3, 105, 161, 0.11)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 4 H34 M21 4 V18 L6 46 Q4 52 10 52 H42 Q48 52 46 46 L31 18 V4" />
              <path d="M12 38 Q26 34 40 38" />
              <circle cx="22" cy="44" r="2" fill="rgba(3, 105, 161, 0.11)" />
              <circle cx="30" cy="42" r="1.6" fill="rgba(3, 105, 161, 0.11)" />
            </g>

            {/* Formula: Q = m · c · ΔT */}
            <text
              x="118"
              y="52"
              fill="rgba(3, 105, 161, 0.11)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="14"
              fontWeight="700"
              transform="rotate(-5 118 52)"
            >
              Q = m · c · ΔT
            </text>

            {/* Bohr Atom silhouette */}
            <g
              transform="translate(268, 22)"
              fill="none"
              stroke="rgba(194, 65, 12, 0.10)"
              strokeWidth="1.8"
            >
              <circle cx="26" cy="26" r="4" fill="rgba(194, 65, 12, 0.10)" />
              <ellipse cx="26" cy="26" rx="23" ry="8.5" transform="rotate(28 26 26)" />
              <ellipse cx="26" cy="26" rx="23" ry="8.5" transform="rotate(-28 26 26)" />
              <ellipse cx="26" cy="26" rx="23" ry="8.5" transform="rotate(90 26 26)" />
            </g>

            {/* Thermometer silhouette */}
            <g
              transform="translate(212, 114) rotate(14)"
              fill="none"
              stroke="rgba(3, 105, 161, 0.11)"
              strokeWidth="1.9"
              strokeLinecap="round"
            >
              <rect x="10" y="4" width="10" height="38" rx="5" />
              <circle cx="15" cy="48" r="9" />
              <line x1="15" y1="16" x2="15" y2="45" />
              <line x1="23" y1="12" x2="29" y2="12" />
              <line x1="23" y1="20" x2="28" y2="20" />
              <line x1="23" y1="28" x2="29" y2="28" />
            </g>

            {/* H2O Molecule silhouette */}
            <g
              transform="translate(44, 146)"
              fill="none"
              stroke="rgba(3, 105, 161, 0.11)"
              strokeWidth="1.8"
            >
              <circle cx="24" cy="18" r="9.5" />
              <circle cx="8" cy="35" r="6" />
              <circle cx="40" cy="35" r="6" />
              <line x1="17" y1="24" x2="12" y2="30" />
              <line x1="31" y1="24" x2="36" y2="30" />
            </g>

            {/* Formula: 0°C ⇄ 100°C */}
            <text
              x="252"
              y="206"
              fill="rgba(3, 105, 161, 0.11)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="13"
              fontWeight="700"
              transform="rotate(6 252 206)"
            >
              0°C ⇄ 100°C
            </text>

            {/* Ice Crystal Hexagon silhouette */}
            <g
              transform="translate(132, 208)"
              fill="none"
              stroke="rgba(3, 105, 161, 0.10)"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <line x1="24" y1="4" x2="24" y2="44" />
              <line x1="7" y1="14" x2="41" y2="34" />
              <line x1="41" y1="14" x2="7" y2="34" />
              <path d="M19 9 L24 14 L29 9 M19 39 L24 34 L29 39" />
            </g>

            {/* Formula: Q = m · L */}
            <text
              x="26"
              y="286"
              fill="rgba(194, 65, 12, 0.10)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="13"
              fontWeight="700"
              transform="rotate(-4 26 286)"
            >
              Q = m · L
            </text>

            {/* Beaker + Vapor Wave silhouette */}
            <g
              transform="translate(258, 258) rotate(-6)"
              fill="none"
              stroke="rgba(3, 105, 161, 0.11)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 22 H44 L40 58 Q40 62 35 62 H17 Q12 62 12 58 Z" />
              <path d="M14 42 Q26 38 38 42" />
              <path d="M18 14 Q14 8 19 2" />
              <path d="M30 14 Q26 8 31 2" />
            </g>

            {/* Formula: ρ = m / V */}
            <text
              x="136"
              y="314"
              fill="rgba(3, 105, 161, 0.11)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="13"
              fontWeight="700"
            >
              ρ = m / V
            </text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#physics-silhouette-tile)" />
      </svg>

      {/* Cute Self-Moving Margin Buddies (Non-Obstructive Outer Edges) */}
      <div className="hidden xl:block">
        <div className="fixed left-3 top-28 opacity-90">
          <CuteCardSticker variant="atom" size="md" />
        </div>
        <div className="fixed right-4 top-28 opacity-90">
          <CuteCardSticker variant="cloud" size="md" />
        </div>
        <div className="fixed bottom-24 left-4 opacity-90">
          <CuteCardSticker variant="ice" size="md" />
        </div>
      </div>
    </div>
  );
};
