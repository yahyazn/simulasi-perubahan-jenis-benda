import React, { useState } from 'react';
import {
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Compass,
  Flame,
  FlaskConical,
  Snowflake,
  Sparkles,
  Target,
  Lock,
} from 'lucide-react';
import {
  PHASE_CHANGE_STATIONS,
  getNextUnlockedStationId,
  getPreviousStation,
  isStationUnlocked,
} from '../../data/phaseChanges';
import { AppView, MatterStateId, PhaseChangeId } from '../../types/science';
import { soundFX } from '../../utils/soundEffects';
import { CuteCardSticker, CuteStickerVariant } from '../common/CuteCardSticker';
import { ExpeditionTrailMap } from './ExpeditionTrailMap';

interface ExpeditionMapViewProps {
  completedStations: PhaseChangeId[];
  totalPoints: number;
  onEnterStation: (id: PhaseChangeId) => void;
  onNavigate: (view: AppView) => void;
  onOpenBadges: () => void;
}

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
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeHighlight = MATTER_HIGHLIGHT[highlightState];
  const frontierStationId = getNextUnlockedStationId(completedStations);
  const highlightUnlocked = isStationUnlocked(activeHighlight.quickStation, completedStations);
  const highlightPrev = getPreviousStation(activeHighlight.quickStation);

  const showcaseCards: Array<{
    code: string;
    title: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    accentBar: string;
    buttonClass: string;
    actionLabel: string;
    elevated: boolean;
    sticker: CuteStickerVariant;
    onClick: () => void;
    fallbackIcon: React.ReactNode;
  }> = [
    {
      code: '01',
      title: 'Ekspedisi 6 Stasiun',
      description:
        'Telusuri jalur pulau sains dari Mencair hingga Mengkristal dan raih seluruh lencana.',
      imageSrc: '/src/assets/images/card_expedition_explorer_1797256674962.jpg',
      imageAlt: 'Ilustrasi kapsul penjelajah sains dengan kompas dan gelembung air',
      accentBar: 'bg-orange-500',
      buttonClass: 'border border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100',
      actionLabel: 'Lihat Peta Jalur',
      elevated: false,
      sticker: 'cloud',
      onClick: () => {
        soundFX.playClick();
        document.getElementById('peta-stasiun-heading')?.scrollIntoView({ behavior: 'smooth' });
      },
      fallbackIcon: <Compass className="h-10 w-10 text-orange-500" aria-hidden="true" />,
    },
    {
      code: '02',
      title: 'Dunia Partikel',
      description:
        'Bandingkan susunan partikel padat, cair, dan gas serta contoh nyatanya sehari-hari.',
      imageSrc: '/src/assets/images/card_matter_particles_1797256673776.jpg',
      imageAlt: 'Ilustrasi partikel es padat, tetesan air cair, dan awan gas',
      accentBar: 'bg-sky-600',
      buttonClass: 'bg-sky-600 text-white hover:bg-sky-700 shadow-xs',
      actionLabel: 'Buka Bahan Ajar',
      elevated: true,
      sticker: 'atom',
      onClick: () => {
        soundFX.playClick();
        onNavigate('materi');
      },
      fallbackIcon: <Atom className="h-10 w-10 text-sky-600" aria-hidden="true" />,
    },
    {
      code: '03',
      title: 'Laboratorium 3D',
      description:
        'Atur suhu panas atau dingin secara langsung dan amati gelembung, uap, hingga kristal.',
      imageSrc: '/src/assets/images/card_science_laboratory_1797256673667.jpg',
      imageAlt: 'Ilustrasi labu kaca laboratorium dengan cairan biru, oranye, dan hijau bergelembung',
      accentBar: 'bg-emerald-500',
      buttonClass: 'border border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100',
      actionLabel: 'Masuk Lab 3D',
      elevated: false,
      sticker: 'flask',
      onClick: () => {
        soundFX.playClick();
        onEnterStation(frontierStationId);
      },
      fallbackIcon: <FlaskConical className="h-10 w-10 text-emerald-600" aria-hidden="true" />,
    },
  ];

  return (
    <main className="lab-sky-canvas relative z-10 min-h-[calc(100vh-61px)] overflow-x-hidden px-3 pb-24 pt-6 sm:px-6 sm:pt-7 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10 sm:space-y-11">
        {/* Hero Stage: 2-Column Balanced Composition */}
        <section className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Hero: Title, description & 2x2 aligned action buttons */}
          <div className="flex min-w-0 flex-col justify-center space-y-6 lg:col-span-6">
            <div className="space-y-4 rounded-3xl bg-[#d8eefc]/75 p-4 backdrop-blur-[2px] sm:p-5">
              <h1 className="font-display text-3xl font-extrabold leading-[1.12] text-slate-950 sm:text-[2.75rem] [text-wrap:balance]">
                Jelajahi Rahasia Benda Berubah Wujud
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-900 sm:text-lg">
                Amati bagaimana panas <span className="font-bold text-orange-800">terakota</span> dan dinginnya{' '}
                <span className="font-bold text-sky-900">es biru</span> mengubah benda padat, cair, dan gas dalam laboratorium 3D bersama Tetes.
              </p>
            </div>

            {/* 2x2 balanced action button grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onEnterStation(frontierStationId);
                }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-sky-600 px-4 py-3 text-sm font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-sky-700 whitespace-nowrap"
              >
                <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Mulai Eksplorasi</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onNavigate('materi');
                }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-white/95 px-4 py-3 text-sm font-bold text-slate-900 shadow-sm transition-colors hover:border-sky-400 hover:bg-sky-50 whitespace-nowrap"
              >
                <BookOpen className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                <span>Materi</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onOpenBadges();
                }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-orange-200 bg-orange-50/95 px-4 py-3 text-sm font-bold text-orange-950 shadow-sm transition-colors hover:border-orange-400 hover:bg-orange-100 whitespace-nowrap"
              >
                <Award className="h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                <span>Lencana</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onNavigate('capaian');
                }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-white/95 px-4 py-3 text-sm font-bold text-slate-900 shadow-sm transition-colors hover:border-sky-400 hover:bg-sky-50 whitespace-nowrap"
              >
                <Target className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                <span>CP &amp; TP</span>
              </button>
            </div>
          </div>

          {/* Right Hero: Interactive Visual Highlight Diagram (Padat - Cair - Gas + Lintasan Panas/Dingin) */}
          <div className="relative flex min-w-0 flex-col justify-between gap-4 rounded-3xl border border-sky-200/90 bg-white/92 p-4 shadow-sm sm:p-5 lg:col-span-6">
            <div className="absolute -right-2 -top-3 z-20">
              <CuteCardSticker variant="droplet" size="md" />
            </div>
            <div className="flex items-center justify-between gap-3 pr-10">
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
                <path d="M108 118 Q220 82 332 118" fill="none" stroke="#EA580C" strokeWidth="3" strokeDasharray="6 4" />
                <path d="M332 146 Q220 176 108 146" fill="none" stroke="#0284C7" strokeWidth="3" strokeDasharray="6 4" />
                <path d="M88 94 Q130 34 195 36" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="5 4" />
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
                  onClick={() => {
                    soundFX.playMatterState('gas');
                    setHighlightState('gas');
                  }}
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
                  onClick={() => {
                    soundFX.playMatterState('padat');
                    setHighlightState('padat');
                  }}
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
                  onClick={() => {
                    soundFX.playMatterState('cair');
                    setHighlightState('cair');
                  }}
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
                  onClick={() => {
                    soundFX.playClick();
                    onEnterStation(activeHighlight.quickStation);
                  }}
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

        {/* Illustrated 3-Card Staggered Showcase (Inspired by Dimensional Science Cards) */}
        <section aria-labelledby="showcase-heading" className="space-y-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold tracking-wide text-sky-800">
                Zona Petualangan Sains
              </p>
              <h2
                id="showcase-heading"
                className="font-display mt-0.5 text-2xl font-extrabold text-slate-900 sm:text-3xl"
              >
                Tiga Cara Seru Belajar Perubahan Wujud
              </h2>
            </div>
            <p className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
              <Sparkles className="h-4 w-4 text-orange-500" aria-hidden="true" />
              <span>Pilih kartu untuk langsung memulai</span>
            </p>
          </div>

          <div className="grid items-stretch gap-6 md:grid-cols-3 md:pb-3">
            {showcaseCards.map((card) => {
              const hasFailed = Boolean(failedImages[card.code]);
              return (
                <article
                  key={card.code}
                  className={`group relative flex flex-col justify-between rounded-3xl border bg-white/95 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
                    card.elevated
                      ? 'border-sky-300 shadow-md md:-translate-y-2.5'
                      : 'border-sky-200/90 md:translate-y-1'
                  }`}
                >
                  <div className="absolute -right-2 -top-2.5 z-20">
                    <CuteCardSticker variant={card.sticker} size="sm" />
                  </div>
                  <div>
                    <div className="mb-3 flex items-center justify-between pr-8">
                      <span className="text-xs font-bold text-slate-500">Zona Sains</span>
                      <span className="font-mono-tabular text-sm font-extrabold text-sky-700">
                        {card.code}
                      </span>
                    </div>

                    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-100 via-sky-50 to-amber-50">
                      {!hasFailed ? (
                        <img
                          src={card.imageSrc}
                          alt={card.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [card.code]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                          {card.fallbackIcon}
                          <span className="font-display text-sm font-extrabold text-slate-800">
                            {card.title}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 space-y-2.5">
                      <h3 className="font-display text-xl font-extrabold text-slate-900">
                        {card.title}
                      </h3>
                      <div className={`h-1 w-9 rounded-full ${card.accentBar}`} aria-hidden="true" />
                      <p className="text-sm leading-relaxed text-slate-700">{card.description}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={card.onClick}
                    className={`mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold transition-colors whitespace-nowrap ${card.buttonClass}`}
                  >
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Peta Jalur Petualangan 6 Stasiun */}
        <ExpeditionTrailMap
          completedStations={completedStations}
          lockedNotice={lockedNotice}
          onSelectStation={(id, unlocked, orderNumber, prevTitle) => {
            if (!unlocked) {
              soundFX.playLocked();
              setLockedNotice(
                `Stasiun ${orderNumber}. ${id.charAt(0).toUpperCase() + id.slice(1)} masih terkunci! Selesaikan Tantangan Kilat ${prevTitle ?? ''} dulu untuk membuka lencananya.`,
              );
              return;
            }
            soundFX.playClick();
            setLockedNotice(null);
            onEnterStation(id);
          }}
        />
      </div>
    </main>
  );
};
