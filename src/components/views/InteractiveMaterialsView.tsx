import React, { useState } from 'react';
import { ArrowRight, Flame, Snowflake, FlaskConical, Lock } from 'lucide-react';
import { MATTER_STATES } from '../../data/curriculum';
import {
  PHASE_CHANGE_STATIONS,
  getPreviousStation,
  isStationUnlocked,
} from '../../data/phaseChanges';
import { MatterStateId, PhaseChangeId } from '../../types/science';
import { soundFX } from '../../utils/soundEffects';
import { CuteCardSticker } from '../common/CuteCardSticker';
import { StationIllustration } from '../common/ScienceIcons';
import { PhaseProcessVisualizer } from '../materials/PhaseProcessVisualizer';
import { ProcessQuickCheck } from '../materials/ProcessQuickCheck';

interface InteractiveMaterialsViewProps {
  completedStations: PhaseChangeId[];
  onOpenLabStation: (id: PhaseChangeId) => void;
}

export const InteractiveMaterialsView: React.FC<InteractiveMaterialsViewProps> = ({
  completedStations,
  onOpenLabStation,
}) => {
  const [selectedMatter, setSelectedMatter] = useState<MatterStateId>('padat');
  const [selectedExampleIdx, setSelectedExampleIdx] = useState<number>(0);
  const [selectedChangeId, setSelectedChangeId] = useState<PhaseChangeId>('mencair');
  const [bannerImgFailed, setBannerImgFailed] = useState(false);

  const activeIndex = PHASE_CHANGE_STATIONS.findIndex((s) => s.id === selectedChangeId);
  const nextStation =
    activeIndex >= 0 && activeIndex < PHASE_CHANGE_STATIONS.length - 1
      ? PHASE_CHANGE_STATIONS[activeIndex + 1]
      : null;

  const activeMatter = MATTER_STATES.find((m) => m.id === selectedMatter) || MATTER_STATES[0];
  const activeChange =
    PHASE_CHANGE_STATIONS.find((s) => s.id === selectedChangeId) || PHASE_CHANGE_STATIONS[0];
  const activeChangeUnlocked = isStationUnlocked(activeChange.id, completedStations);
  const activeChangePrev = getPreviousStation(activeChange.id);
  const matterLabTarget: PhaseChangeId =
    selectedMatter === 'padat' ? 'mencair' : selectedMatter === 'cair' ? 'menguap' : 'mengembun';
  const matterLabUnlocked = isStationUnlocked(matterLabTarget, completedStations);
  const matterLabPrev = getPreviousStation(matterLabTarget);

  const handleSelectMatter = (id: MatterStateId) => {
    soundFX.playMatterState(id);
    setSelectedMatter(id);
    setSelectedExampleIdx(0);
  };

  return (
    <main className="lab-sky-canvas relative z-10 min-h-[calc(100vh-61px)] overflow-x-hidden px-3 pb-24 pt-6 sm:px-6 sm:pt-8 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8 sm:space-y-12">
        {/* Illustrated Hero Banner */}
        <section className="relative grid items-center gap-6 rounded-3xl border border-sky-200/90 bg-white/95 p-5 shadow-sm sm:p-7 lg:grid-cols-12">
          <div className="absolute -right-2 -top-3 z-20">
            <CuteCardSticker variant="flask" size="md" />
          </div>
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-extrabold tracking-wide text-sky-800">
              Bahan Ajar Visual Interaktif
            </p>
            <h1 className="font-display text-2xl font-extrabold leading-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Mengenal Wujud Benda &amp; Cara Berubahnya
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Sentuh tab wujud benda di bawah ini untuk melihat susunan partikel penyusunnya, lalu amati enam proses perubahan wujud beserta pengaruh panas dan dingin.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-bold text-slate-500">
              <span>3 Wujud Zat</span>
              <span aria-hidden="true">·</span>
              <span>6 Perubahan Wujud</span>
              <span aria-hidden="true">·</span>
              <span>Pertanyaan Singkat</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-video w-full overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-100 via-sky-50 to-amber-50">
              {!bannerImgFailed ? (
                <img
                  src="/src/assets/images/banner_materials_showcase_1797256675369.jpg"
                  alt="Ilustrasi meja laboratorium sains dengan es mencair, air mendidih menguap, dan gelas berembun"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                  <FlaskConical className="h-10 w-10 text-sky-600" aria-hidden="true" />
                  <span className="font-display text-sm font-extrabold text-slate-800">
                    Laboratorium Wujud Zat
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Interactive Stage 1: 3 States of Matter + Live Particle Visualizer */}
        <section className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Particle Chamber */}
          <div className="relative flex min-w-0 flex-col justify-between rounded-3xl border border-sky-200 bg-white/95 p-4 shadow-sm sm:p-6 lg:col-span-7">
            <div className="absolute -right-2 -top-2.5 z-20">
              <CuteCardSticker variant="atom" size="sm" />
            </div>
            <div className="flex flex-col gap-2.5 pr-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="grid w-full grid-cols-3 gap-1 rounded-2xl bg-sky-50 p-1 sm:inline-flex sm:w-auto">
                {MATTER_STATES.map((m) => {
                  const isActive = m.id === selectedMatter;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleSelectMatter(m.id)}
                      className={`rounded-xl px-1.5 py-2 text-center text-xs font-bold transition-colors sm:px-4 sm:text-sm ${
                        isActive
                          ? 'bg-sky-600 text-white shadow-sm'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      {m.name}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-bold text-slate-500">Model Partikel Mikro</span>
            </div>

            {/* Animated SVG Particle Chamber */}
            <div className="my-4 flex items-center justify-center rounded-2xl border border-sky-100 bg-sky-50/70 p-2.5 sm:my-5 sm:p-4">
              <svg
                viewBox="0 0 360 190"
                className="h-36 w-full max-w-md sm:h-44"
                role="img"
                aria-label={`Visual partikel ${activeMatter.name}`}
              >
                <rect
                  x="45"
                  y="18"
                  width="270"
                  height="154"
                  rx="18"
                  fill="#FFFFFF"
                  stroke="#93C5FD"
                  strokeWidth="3"
                />

                {selectedMatter === 'padat' && (
                  <g fill="#F59E0B" stroke="#B45309" strokeWidth="1.5">
                    {[0, 1, 2, 3, 4].map((col) =>
                      [0, 1, 2].map((row) => (
                        <circle
                          key={`${col}-${row}`}
                          cx={116 + col * 32}
                          cy={88 + row * 28}
                          r="11"
                        >
                          <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0,0; 1.5,-1; -1,1.5; 0,0"
                            dur="0.8s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )),
                    )}
                  </g>
                )}

                {selectedMatter === 'cair' && (
                  <g>
                    <path
                      d="M49 92 Q115 84 180 92 T311 92 L311 168 Q311 170 300 170 L60 170 Q49 170 49 168 Z"
                      fill="#E0F2FE"
                    />
                    <g fill="#0284C7" stroke="#0369A1" strokeWidth="1.5">
                      {[
                        [84, 114],
                        [126, 128],
                        [166, 110],
                        [210, 130],
                        [250, 114],
                        [282, 132],
                        [98, 148],
                        [146, 150],
                        [192, 146],
                        [236, 152],
                        [274, 150],
                      ].map(([cx, cy], idx) => (
                        <circle key={idx} cx={cx} cy={cy} r="10.5">
                          <animate
                            attributeName="cx"
                            values={`${cx};${cx + (idx % 2 === 0 ? 12 : -12)};${cx}`}
                            dur={`${1.8 + (idx % 3) * 0.4}s`}
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="cy"
                            values={`${cy};${cy - 6};${cy}`}
                            dur={`${1.6 + (idx % 2) * 0.5}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                      ))}
                    </g>
                  </g>
                )}

                {selectedMatter === 'gas' && (
                  <g fill="#10B981" stroke="#047857" strokeWidth="1.5">
                    {[
                      [85, 52, 260, 140],
                      [270, 48, 95, 135],
                      [145, 138, 220, 45],
                      [230, 130, 110, 56],
                      [180, 72, 285, 110],
                      [105, 96, 245, 76],
                      [175, 120, 130, 42],
                    ].map(([x1, y1, x2, y2], idx) => (
                      <circle key={idx} cx={x1} cy={y1} r="9">
                        <animate
                          attributeName="cx"
                          values={`${x1};${x2};${x1}`}
                          dur={`${2.1 + idx * 0.25}s`}
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="cy"
                          values={`${y1};${y2};${y1}`}
                          dur={`${1.9 + idx * 0.3}s`}
                          repeatCount="indefinite"
                        />
                      </circle>
                    ))}
                  </g>
                )}
              </svg>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                {activeMatter.name}: {activeMatter.tagline}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                {activeMatter.particleBehavior}
              </p>
              <div className="flex flex-col gap-1.5 pt-1 text-xs font-semibold text-slate-600 sm:flex-row sm:flex-wrap sm:gap-4">
                <span>
                  Bentuk: <strong className="text-slate-900">{activeMatter.shapeRule}</strong>
                </span>
                <span className="hidden sm:inline" aria-hidden="true">
                  ·
                </span>
                <span>
                  Volume: <strong className="text-slate-900">{activeMatter.volumeRule}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Everyday Object Hotspots */}
          <div className="relative flex min-w-0 flex-col justify-between rounded-3xl border border-sky-200 bg-white/95 p-4 shadow-sm sm:p-6 lg:col-span-5">
            <div className="absolute -right-2 -top-2.5 z-20">
              <CuteCardSticker variant="droplet" size="sm" />
            </div>
            <div>
              <p className="pr-8 text-xs font-bold text-slate-500">Sentuh Benda di Sekitarmu</p>
              <h3 className="font-display mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                Contoh {activeMatter.name}
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeMatter.everydayObjects.map((obj, idx) => {
                  const isPicked = selectedExampleIdx === idx;
                  return (
                    <button
                      key={obj.name}
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedExampleIdx(idx);
                      }}
                      className={`min-w-0 rounded-2xl border p-3.5 text-left transition-all sm:p-4 ${
                        isPicked
                          ? 'border-sky-600 bg-sky-50 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-sky-300'
                      }`}
                    >
                      <p className="font-display text-sm font-extrabold text-slate-900 sm:text-base">
                        {obj.name}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-sky-700">
                        {isPicked ? 'Sedang diamati' : 'Sentuh untuk lihat'}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl bg-amber-50/90 p-3.5 text-sm leading-relaxed text-slate-800 sm:p-4">
                <strong className="font-bold text-amber-900">
                  {activeMatter.everydayObjects[selectedExampleIdx]?.name}:{' '}
                </strong>
                {activeMatter.everydayObjects[selectedExampleIdx]?.detail}
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 sm:mt-6">
              {matterLabUnlocked ? (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    onOpenLabStation(matterLabTarget);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-sky-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-sky-700"
                >
                  <FlaskConical className="h-4 w-4" aria-hidden="true" />
                  <span>Uji Langsung di Lab 3D</span>
                </button>
              ) : (
                <div className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-center text-xs font-bold text-slate-600">
                  <Lock className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  <span>
                    Lab {matterLabTarget.charAt(0).toUpperCase() + matterLabTarget.slice(1)} terbuka setelah Tantangan Kilat {matterLabPrev?.title}
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Interactive Stage 2: 6 Perubahan Wujud Explorer */}
        <section className="relative min-w-0 rounded-3xl border border-sky-200 bg-white/95 p-4 shadow-sm sm:p-8">
          <div className="absolute -right-2 -top-2.5 z-20">
            <CuteCardSticker variant="cloud" size="md" />
          </div>
          <div className="flex flex-col justify-between gap-3 pr-10 sm:flex-row sm:items-end sm:gap-4">
            <div>
              <h2 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                6 Proses Perubahan Wujud Benda
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Pilih salah satu tombol perubahan wujud untuk melihat contoh nyatanya dan pengaruh panas atau dingin.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold sm:gap-4">
              <span className="inline-flex items-center gap-1.5 text-orange-700">
                <Flame className="h-4 w-4" aria-hidden="true" />
                <span>Menyerap Panas</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-cyan-700">
                <Snowflake className="h-4 w-4" aria-hidden="true" />
                <span>Melepas Panas</span>
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {PHASE_CHANGE_STATIONS.map((s, idx) => {
              const active = s.id === selectedChangeId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    soundFX.playPhaseTransition(s.id, s.title);
                    setSelectedChangeId(s.id);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors sm:px-4 sm:text-sm ${
                    active
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300 hover:bg-white'
                  }`}
                >
                  <span>
                    {idx + 1}. {s.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid items-center gap-4 rounded-2xl bg-sky-50/70 p-4 sm:mt-6 sm:gap-6 sm:p-5 md:grid-cols-12">
            <div className="flex min-w-0 flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 md:col-span-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm sm:h-20 sm:w-20">
                <StationIllustration id={activeChange.id} className="h-12 w-12 sm:h-14 sm:w-14" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-500">
                  {activeChange.fromState.toUpperCase()} → {activeChange.toState.toUpperCase()} ·{' '}
                  {activeChange.heatLabel}
                </p>
                <h3 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {activeChange.title}
                </h3>
                <p className="mt-1 text-sm text-slate-700">{activeChange.shortDefinition}</p>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-5">
              {activeChange.everydayExamples.map((ex) => (
                <div key={ex.title} className="min-w-0 rounded-2xl bg-white p-3.5 shadow-xs">
                  <p className="text-sm font-bold text-slate-900">{ex.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{ex.explanation}</p>
                </div>
              ))}
            </div>

            <div className="min-w-0 md:col-span-2">
              {activeChangeUnlocked ? (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    onOpenLabStation(activeChange.id);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-sky-700"
                >
                  <span>Coba 3D</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <div className="flex min-h-[44px] w-full flex-col items-center justify-center gap-0.5 rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-center text-[11px] font-bold text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>Terkunci</span>
                  </span>
                  <span>Selesaikan {activeChangePrev?.title}</span>
                </div>
              )}
            </div>
          </div>

          <PhaseProcessVisualizer processId={activeChange.id} />

          <ProcessQuickCheck
            processId={activeChange.id}
            processTitle={activeChange.title}
            nextProcessTitle={nextStation ? nextStation.title : null}
            onNextProcess={() => {
              if (nextStation) setSelectedChangeId(nextStation.id);
            }}
          />
        </section>
      </div>
    </main>
  );
};
