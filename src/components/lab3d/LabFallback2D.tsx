import React from 'react';
import { PhaseChangeStation } from '../../types/science';

interface LabFallback2DProps {
  station: PhaseChangeStation;
  temperature: number;
  activeHotspotId: string | null;
  onSelectHotspot: (id: string) => void;
}

export const LabFallback2D: React.FC<LabFallback2DProps> = ({
  station,
  temperature,
  activeHotspotId,
  onSelectHotspot,
}) => {
  const progress = Math.min(
    1,
    Math.max(0, (temperature - station.minTemp) / (station.maxTemp - station.minTemp)),
  );

  const heatActive = station.heatFlow === 'menyerap';
  const transitionRatio = heatActive ? progress : 1 - progress;

  // Dynamic thermal background classes with guaranteed contrast on child badges/cards
  let thermalBgStyle: React.CSSProperties;
  let ambientTint: 'cold' | 'normal' | 'hot' = 'normal';
  if (temperature <= 2) {
    ambientTint = 'cold';
    thermalBgStyle = {
      background:
        'radial-gradient(circle at 50% 22%, #38BDF8 0%, #0369A1 55%, #0C3559 100%)',
    };
  } else if (temperature >= 35) {
    ambientTint = 'hot';
    thermalBgStyle = {
      background:
        'radial-gradient(circle at 50% 22%, #FBBF24 0%, #EA580C 52%, #9A3412 100%)',
    };
  } else {
    ambientTint = 'normal';
    thermalBgStyle = {
      background:
        'radial-gradient(circle at 50% 22%, #38BDF8 0%, #0284C7 56%, #164E78 100%)',
    };
  }

  return (
    <div
      style={thermalBgStyle}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden pl-3 pr-16 py-6 transition-all duration-500 sm:pl-6 sm:pr-24"
    >
      {/* Subtle floating thermal particles */}
      <svg
        viewBox="0 0 640 360"
        className="h-auto w-full max-w-[540px] drop-shadow-sm"
        role="img"
        aria-label={`Simulasi visual 2D ${station.title}`}
      >
        <defs>
          <linearGradient id="benchGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6C8A4" />
            <stop offset="100%" stopColor="#CFA77C" />
          </linearGradient>
          <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.72)" />
            <stop offset="50%" stopColor="rgba(219,240,255,0.28)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.62)" />
          </linearGradient>
          <linearGradient id="iceGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F7FF" />
            <stop offset="100%" stopColor="#7DD3FC" />
          </linearGradient>
        </defs>

        {/* Ambient thermal motes */}
        {ambientTint === 'cold' && (
          <g fill="#FFFFFF" opacity="0.72">
            <circle cx="95" cy="70" r="4" />
            <circle cx="535" cy="95" r="5" />
            <circle cx="130" cy="180" r="3.5" />
            <circle cx="505" cy="210" r="4.5" />
          </g>
        )}
        {ambientTint === 'hot' && (
          <g fill="#FEF08A" opacity="0.78">
            <circle cx="110" cy="140" r="5" />
            <circle cx="520" cy="120" r="6" />
            <circle cx="140" cy="80" r="4" />
            <circle cx="490" cy="200" r="5" />
          </g>
        )}

        {/* Lab Bench Pedestal */}
        <ellipse cx="320" cy="332" rx="210" ry="20" fill="rgba(15, 41, 66, 0.22)" />
        <rect x="130" y="290" width="380" height="34" rx="14" fill="url(#benchGrad)" stroke="#B68A5D" strokeWidth="2" />

        {/* Heater Base */}
        {station.heatFlow === 'menyerap' && station.id !== 'menyublim' && (
          <g>
            <rect x="235" y="262" width="170" height="28" rx="8" fill="#334155" />
            <rect
              x="255"
              y="258"
              width="130"
              height="8"
              rx="4"
              fill={progress > 0.35 ? '#F97316' : '#64748B'}
              opacity={0.45 + progress * 0.55}
            />
          </g>
        )}

        {/* Apparatus per station */}
        {station.id === 'mencair' && (
          <g>
            <path d="M210 205 L230 258 L410 258 L430 205 Z" fill="url(#glassGrad)" stroke="#475569" strokeWidth="2.5" />
            <path
              d={`M${228 - transitionRatio * 10} ${256 - transitionRatio * 34} L${412 + transitionRatio * 10} ${256 - transitionRatio * 34} L408 256 L232 256 Z`}
              fill="#38BDF8"
              opacity={0.2 + transitionRatio * 0.68}
            />
            <g transform={`translate(320, 228) scale(${Math.max(0.15, 1 - transitionRatio * 0.82)})`}>
              <rect x="-52" y="-44" width="50" height="46" rx="8" fill="url(#iceGrad)" stroke="#0284C7" strokeWidth="2" />
              <rect x="4" y="-52" width="48" height="52" rx="8" fill="url(#iceGrad)" stroke="#0284C7" strokeWidth="2" />
            </g>
          </g>
        )}

        {station.id === 'membeku' && (
          <g>
            <rect x="235" y="140" width="170" height="145" rx="14" fill="url(#glassGrad)" stroke="#0284C7" strokeWidth="3" />
            <rect
              x="243"
              y="180"
              width="154"
              height="98"
              rx="8"
              fill={transitionRatio > 0.55 ? '#BAE6FD' : '#38BDF8'}
              opacity={0.82}
            />
            {transitionRatio > 0.4 && (
              <g opacity={transitionRatio}>
                <polygon points="275,180 295,150 315,180" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                <polygon points="325,180 350,144 375,180" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              </g>
            )}
          </g>
        )}

        {station.id === 'menguap' && (
          <g>
            <rect x="242" y="136" width="156" height="122" rx="12" fill="url(#glassGrad)" stroke="#475569" strokeWidth="3" />
            <rect
              x="248"
              y={178 + transitionRatio * 34}
              width="144"
              height={74 - transitionRatio * 34}
              rx="6"
              fill="#0EA5E9"
              opacity="0.78"
            />
            {transitionRatio > 0.3 && (
              <g fill="#E0F2FE" opacity={transitionRatio}>
                <circle cx="285" cy={236 - transitionRatio * 20} r="5" />
                <circle cx="320" cy={226 - transitionRatio * 30} r="7" />
                <circle cx="355" cy={238 - transitionRatio * 25} r="5" />
              </g>
            )}
            {transitionRatio > 0.25 && (
              <g fill="#FFFFFF" opacity={0.35 + transitionRatio * 0.6}>
                <circle cx="292" cy={120 - transitionRatio * 35} r={14 + transitionRatio * 10} />
                <circle cx="328" cy={104 - transitionRatio * 48} r={18 + transitionRatio * 12} />
                <circle cx="356" cy={124 - transitionRatio * 28} r={12 + transitionRatio * 8} />
              </g>
            )}
          </g>
        )}

        {station.id === 'mengembun' && (
          <g>
            <rect x="246" y="120" width="148" height="164" rx="18" fill="url(#glassGrad)" stroke="#475569" strokeWidth="3" />
            <rect x="254" y="170" width="132" height="106" rx="10" fill="#7DD3FC" opacity="0.65" />
            {transitionRatio > 0.3 && (
              <g fill="#0284C7" opacity={transitionRatio}>
                <circle cx="244" cy="170" r="5" />
                <circle cx="242" cy="208" r="6" />
                <circle cx="245" cy="244" r="5" />
                <circle cx="396" cy="178" r="5" />
                <circle cx="398" cy="218" r="6" />
                <circle cx="395" cy="252" r="5" />
              </g>
            )}
          </g>
        )}

        {station.id === 'menyublim' && (
          <g>
            <path d="M225 288 L225 180 A95 95 0 0 1 415 180 L415 288 Z" fill="url(#glassGrad)" stroke="#475569" strokeWidth="3" />
            <g transform={`translate(320, 268) scale(${Math.max(0.2, 1 - transitionRatio * 0.72)})`}>
              <ellipse cx="-28" cy="0" rx="28" ry="12" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
              <ellipse cx="26" cy="4" rx="26" ry="11" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
            </g>
            <g fill="#DDD6FE" opacity={0.22 + transitionRatio * 0.65}>
              <circle cx="290" cy={205 - transitionRatio * 35} r="18" />
              <circle cx="332" cy={185 - transitionRatio * 45} r="22" />
              <circle cx="356" cy={210 - transitionRatio * 30} r="15" />
            </g>
          </g>
        )}

        {station.id === 'mengkristal' && (
          <g>
            <rect x="235" y="128" width="170" height="158" rx="12" fill="url(#glassGrad)" stroke="#475569" strokeWidth="3" />
            <rect x="220" y="110" width="200" height="22" rx="8" fill={transitionRatio > 0.4 ? '#38BDF8' : '#475569'} />
            <g fill="#93C5FD" opacity={1 - transitionRatio * 0.6}>
              <circle cx="275" cy="230" r="6" />
              <circle cx="320" cy="210" r="7" />
              <circle cx="360" cy="240" r="6" />
            </g>
            {transitionRatio > 0.3 && (
              <g fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" opacity={transitionRatio}>
                <polygon points="270,132 282,171 294,132" />
                <polygon points="306,132 320,182 334,132" />
                <polygon points="346,132 358,168 370,132" />
              </g>
            )}
          </g>
        )}
      </svg>

      {/* High-contrast Hotspot buttons below SVG */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        {station.hotspots.map((spot) => {
          const isActive = activeHotspotId === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => onSelectHotspot(isActive ? '' : spot.id)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-extrabold shadow-md transition-colors sm:text-sm ${
                isActive
                  ? 'border-sky-800 bg-sky-700 text-white'
                  : 'border-slate-300 bg-white/95 text-slate-900 hover:border-sky-500'
              }`}
            >
              {spot.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
