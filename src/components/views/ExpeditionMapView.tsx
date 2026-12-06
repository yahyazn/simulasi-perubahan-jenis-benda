import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Flame,
  FlaskConical,
  Snowflake,
  Target,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import {
  PHASE_CHANGE_STATIONS,
  getNextUnlockedStationId,
  getPreviousStation,
  isStationUnlocked,
} from '../../data/phaseChanges';
import { AppView, MatterStateId, PhaseChangeId } from '../../types/science';
import { StationIllustration } from '../common/ScienceIcons';

interface ExpeditionMapViewProps {
  completedStations: PhaseChangeId[];
  totalPoints: number;
  onEnterStation: (id: PhaseChangeId) => void;
  onNavigate: (view: AppView) => void;
  onOpenBadges: () => void;
}

const STATE_LABEL: Record<string, string> = {
  padat: 'Padat',
  cair: 'Cair',
  gas: 'Gas',
};

const MATTER_HIGHLIGHT: Record<
  MatterStateId,
  { title: string; note: string; quickStation: PhaseChangeId; color: string }
> = {
  padat: {
    title: 'Padat (Es & Batu)',
    note: 'Partikel tersusun rapat dan kokoh. Jika dipanaskan bisa mencair atau menyublim!',
    quickStation: 'mencair',
    color: '#D97706',
  },
  cair: {
    title: 'Cair (Air & Sirup)',
    note: 'Partikel mengalir mengikuti wadah. Bisa membeku saat dingin atau menguap saat panas!',
    quickStation: 'menguap',
    color: '#0284C7',
  },
  gas: {
    title: 'Gas (Uap & Udara)',
    note: 'Partikel menyebar bebas ke seluruh ruang. Saat didinginkan bisa mengembun atau mengkristal!',
    quickStation: 'mengembun',
    color: '#0D9488',
  },
};

export const ExpeditionMapView: React.FC<ExpeditionMapViewProps> = ({
  completedStations,
  totalPoints,
  onEnterStation,
  onNavigate,
  onOpenBadges,
}) => {
  const [highlightState, setHighlightState] = useState<MatterStateId>('cair');
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const activeHighlight = MATTER_HIGHLIGHT[highlightState];
  const frontierStationId = getNextUnlockedStationId(completedStations);
  const highlightUnlocked = isStationUnlocked(activeHighlight.quickStation, completedStations);
  const highlightPrev = getPreviousStation(activeHighlight.quickStation);

  return (
    <main className="lab-sky-canvas min-h-[calc(100vh-61px)] overflow-x-hidden px-3 pb-24 pt-6 sm:px-6 sm:pt-7 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10 sm:space-y-11">
        {/* Hero Stage: 2-Column Balanced Composition */}
        <section className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Hero: Title, description & 4 neatly aligned action buttons */}
          <div className="flex min-w-0 flex-col justify-between space-y-6 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-sm font-extrabold tracking-wide text-sky-900">
                ADVEN MATTER · IPAS Kelas 4 SD/MI
              </p>
              <h1 className="font-display text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl [text-wrap:balance]">
                Jelajahi Rahasia Benda Berubah Wujud
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-800 sm:text-lg">
                Amati bagaimana panas <span className="font-bold text-orange-800">terakota</span> dan dinginnya{' '}
                <span className="font-bold text-sky-900">es biru</span> mengubah benda padat, cair, dan gas dalam laboratorium 3D bersama Tetes.
              </p>
            </div>

            {/* Unified 2x2 / 4-column button bar so no button ever orphans */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              <button
                type="button"
                onClick={() => onEnterStation(frontierStationId)}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl bg-sky-600 px-2.5 py-2.5 text-xs font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-sky-700 whitespace-nowrap sm:min-h-[52px] sm:gap-2 sm:px-3.5 sm:py-3 sm:text-sm"
              >
                <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Mulai Eksplorasi</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('materi')}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-sky-200 bg-white/95 px-2.5 py-2.5 text-xs font-bold text-slate-900 shadow-sm transition-colors hover:border-sky-400 hover:bg-sky-50 whitespace-nowrap sm:min-h-[52px] sm:gap-2 sm:px-3.5 sm:py-3 sm:text-sm"
              >
                <BookOpen className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                <span>Materi</span>
              </button>

              <button
                type="button"
                onClick={onOpenBadges}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-orange-200 bg-orange-50/95 px-2.5 py-2.5 text-xs font-bold text-orange-950 shadow-sm transition-colors hover:border-orange-400 hover:bg-orange-100 whitespace-nowrap sm:min-h-[52px] sm:gap-2 sm:px-3.5 sm:py-3 sm:text-sm"
              >
                <Award className="h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                <span>Lencana</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('capaian')}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-sky-200 bg-white/95 px-2.5 py-2.5 text-xs font-bold text-slate-900 shadow-sm transition-colors hover:border-sky-400 hover:bg-sky-50 whitespace-nowrap sm:min-h-[52px] sm:gap-2 sm:px-3.5 sm:py-3 sm:text-sm"
              >
                <Target className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                <span>CP &amp; TP</span>
              </button>
            </div>
          </div>

          {/* Right Hero: Interactive Visual Highlight Diagram (Padat - Cair - Gas + Lintasan Panas/Dingin) */}
          <div className="flex min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-3xl border border-sky-200/90 bg-white/92 p-4 shadow-sm sm:p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-500">Sorotan Visual Sains</p>
                <h2 className="font-display text-lg font-extrabold text-slate-900">
                  Lintasan 3 Wujud Benda
                </h2>
              </div>

              <div className="flex items-center gap-3 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1 text-orange-700">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Panas</span>
                </span>
                <span className="inline-flex items-center gap-1 text-sky-700">
                  <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dingin</span>
                </span>
              </div>
            </div>

            {/* Interactive SVG Phase Triangle with live particles & clickable state nodes */}
            <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-3">
              <svg viewBox="0 0 440 190" className="h-40 w-full" role="img" aria-label="Diagram interaktif Padat, Cair, dan Gas">
                {/* Trajectory curves: Orange = Heating, Sky Blue = Cooling */}
                {/* Padat <-> Cair */}
                <path d="M108 118 Q220 82 332 118" fill="none" stroke="#EA580C" strokeWidth="3" strokeDasharray="6 4" />
                <path d="M332 146 Q220 176 108 146" fill="none" stroke="#0284C7" strokeWidth="3" strokeDasharray="6 4" />
                {/* Padat <-> Gas */}
                <path d="M88 94 Q130 34 195 36" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="5 4" />
                {/* Cair <-> Gas */}
                <path d="M352 94 Q310 34 245 36" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="5 4" />

                {/* Floating decorative science bubbles */}
                <circle cx="155" cy="75" r="4" fill="#38BDF8" opacity="0.5">
                  <animate attributeName="cy" values="75;63;75" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="285" cy="70" r="5" fill="#FB923C" opacity="0.5">
                  <animate attributeName="cy" values="70;56;70" dur="2.6s" repeatCount="indefinite" />
                </circle>

                {/* Labels on paths */}
                <text x="220" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="#C2410C">
                  Mencair (+Panas)
                </text>
                <text x="220" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">
                  Membeku (-Panas)
                </text>

                {/* Node: GAS (top center) */}
                <g
                  onClick={() => setHighlightState('gas')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Pilih Gas"
                >
                  <rect
                    x="170"
                    y="10"
                    width="100"
                    height="46"
                    rx="14"
                    fill={highlightState === 'gas' ? '#0D9488' : '#FFFFFF'}
                    stroke="#0D9488"
                    strokeWidth="2.5"
                  />
                  <circle cx="192" cy="28" r="3.5" fill={highlightState === 'gas' ? '#FFFFFF' : '#14B8A6'} />
                  <circle cx="203" cy="39" r="3" fill={highlightState === 'gas' ? '#FFFFFF' : '#14B8A6'} />
                  <circle cx="198" cy="22" r="2.5" fill={highlightState === 'gas' ? '#FFFFFF' : '#14B8A6'} />
                  <text
                    x="232"
                    y="38"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill={highlightState === 'gas' ? '#FFFFFF' : '#0F2942'}
                  >
                    GAS
                  </text>
                </g>

                {/* Node: PADAT (bottom left) */}
                <g
                  onClick={() => setHighlightState('padat')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Pilih Padat"
                >
                  <rect
                    x="18"
                    y="104"
                    width="112"
                    height="50"
                    rx="14"
                    fill={highlightState === 'padat' ? '#EA580C' : '#FFFFFF'}
                    stroke="#EA580C"
                    strokeWidth="2.5"
                  />
                  {/* Tight 2x2 grid icon */}
                  <rect x="33" y="121" width="7" height="7" rx="1.5" fill={highlightState === 'padat' ? '#FFFFFF' : '#EA580C'} />
                  <rect x="42" y="121" width="7" height="7" rx="1.5" fill={highlightState === 'padat' ? '#FFFFFF' : '#EA580C'} />
                  <rect x="33" y="130" width="7" height="7" rx="1.5" fill={highlightState === 'padat' ? '#FFFFFF' : '#EA580C'} />
                  <rect x="42" y="130" width="7" height="7" rx="1.5" fill={highlightState === 'padat' ? '#FFFFFF' : '#EA580C'} />
                  <text
                    x="86"
                    y="134"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill={highlightState === 'padat' ? '#FFFFFF' : '#0F2942'}
                  >
                    PADAT
                  </text>
                </g>

                {/* Node: CAIR (bottom right) */}
                <g
                  onClick={() => setHighlightState('cair')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Pilih Cair"
                >
                  <rect
                    x="310"
                    y="104"
                    width="112"
                    height="50"
                    rx="14"
                    fill={highlightState === 'cair' ? '#0284C7' : '#FFFFFF'}
                    stroke="#0284C7"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M332 118 C332 118 324 128 324 134 A8 8 0 0 0 340 134 C340 128 332 118 332 118 Z"
                    fill={highlightState === 'cair' ? '#FFFFFF' : '#0EA5E9'}
                  />
                  <text
                    x="378"
                    y="134"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill={highlightState === 'cair' ? '#FFFFFF' : '#0F2942'}
                  >
                    CAIR
                  </text>
                </g>
              </svg>
            </div>

            {/* Selected Highlight Summary + Explorer Meter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5">
                <p className="text-xs font-extrabold" style={{ color: activeHighlight.color }}>
                  {activeHighlight.title}
                </p>
                <p className="text-xs leading-snug text-slate-700">{activeHighlight.note}</p>
              </div>
              {highlightUnlocked ? (
                <button
                  type="button"
                  onClick={() => onEnterStation(activeHighlight.quickStation)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-orange-500 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-orange-600 whitespace-nowrap"
                >
                  <span>Uji Sekarang</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-[11px] font-bold text-slate-600 whitespace-nowrap">
                  <Lock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Selesaikan {highlightPrev?.title ?? 'stasiun sebelumnya'} dulu</span>
                </span>
              )}
            </div>

            {/* Compact Progress Strip */}
            <div className="flex items-center justify-between gap-4 border-t border-sky-100 pt-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <Compass className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span className="font-mono-tabular">
                  {completedStations.length}/{PHASE_CHANGE_STATIONS.length} Stasiun · {totalPoints} Poin
                </span>
              </div>
              <div className="h-2.5 w-32 overflow-hidden rounded-full bg-sky-100 sm:w-44">
                <div
                  className="h-full rounded-full bg-sky-600 transition-all duration-300"
                  style={{
                    width: `${(completedStations.length / PHASE_CHANGE_STATIONS.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Peta Stasiun Eksperimen 3D */}
        <section aria-labelledby="peta-stasiun-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="peta-stasiun-heading"
                className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl"
              >
                Peta 6 Stasiun Perubahan Wujud
              </h2>
              <p className="mt-1 text-sm text-slate-800 sm:text-base">
                Ikuti urutan stasiun 1 sampai 6: selesaikan Tantangan Kilat untuk membuka lencana dan stasiun berikutnya.
              </p>
            </div>
          </div>

          {lockedNotice && (
            <p
              role="status"
              className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-950 shadow-xs sm:text-sm"
            >
              {lockedNotice}
            </p>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PHASE_CHANGE_STATIONS.map((station, index) => {
              const isDone = completedStations.includes(station.id);
              const unlocked = isStationUnlocked(station.id, completedStations);
              const prevStation = getPreviousStation(station.id);
              const isHeat = station.heatFlow === 'menyerap';

              return (
                <button
                  key={station.id}
                  type="button"
                  aria-disabled={!unlocked}
                  onClick={() => {
                    if (!unlocked) {
                      setLockedNotice(
                        `Stasiun ${index + 1}. ${station.title} masih terkunci! Selesaikan Tantangan Kilat ${prevStation?.title ?? ''} dulu untuk membuka lencananya.`,
                      );
                      return;
                    }
                    setLockedNotice(null);
                    onEnterStation(station.id);
                  }}
                  className={`group relative flex flex-col justify-between rounded-3xl border p-5 text-left shadow-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    unlocked
                      ? 'border-sky-200/90 bg-white/95 hover:-translate-y-1 hover:border-sky-400 hover:shadow-md'
                      : 'cursor-not-allowed border-slate-200/90 bg-slate-100/90 opacity-85'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-200 ${
                          unlocked ? 'group-hover:scale-105' : 'grayscale opacity-70'
                        }`}
                        style={{ backgroundColor: station.softBgHex }}
                      >
                        <StationIllustration id={station.id} className="h-12 w-12" />
                      </div>

                      <div className="text-right">
                        <span className="font-mono-tabular text-xs font-extrabold text-sky-800">
                          Urutan {index + 1}
                        </span>
                        {isDone ? (
                          <div className="mt-1 flex items-center justify-end gap-1 text-xs font-bold text-emerald-700">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Lencana Terbuka</span>
                          </div>
                        ) : !unlocked ? (
                          <div className="mt-1 flex items-center justify-end gap-1 text-xs font-bold text-slate-500">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Terkunci</span>
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <h3 className="font-display mt-4 text-xl font-extrabold text-slate-900">
                      {index + 1}. {station.title}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-slate-600">
                      {STATE_LABEL[station.fromState]} → {STATE_LABEL[station.toState]}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className={isHeat ? 'text-orange-700' : 'text-sky-700'}>
                        {station.heatLabel}
                      </span>
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      {station.shortDefinition}
                    </p>
                  </div>

                  {unlocked ? (
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-sm font-bold text-sky-700">
                      <span>{isDone ? 'Ulangi Simulasi 3D' : 'Buka Simulasi 3D'}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  ) : (
                    <div className="mt-5 flex items-center gap-1.5 border-t border-slate-200/80 pt-3.5 text-xs font-bold text-slate-500">
                      <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Selesaikan Tantangan {prevStation?.title} dulu</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};
