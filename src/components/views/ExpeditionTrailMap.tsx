import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Flag,
  Flame,
  Lock,
  MapPin,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import {
  PHASE_CHANGE_STATIONS,
  STATION_MAP,
  getNextUnlockedStationId,
  getPreviousStation,
  isStationUnlocked,
} from '../../data/phaseChanges';
import { PhaseChangeId } from '../../types/science';
import { CuteCardSticker } from '../common/CuteCardSticker';
import { StationIllustration } from '../common/ScienceIcons';

interface ExpeditionTrailMapProps {
  completedStations: PhaseChangeId[];
  lockedNotice: string | null;
  onSelectStation: (
    id: PhaseChangeId,
    unlocked: boolean,
    orderNumber: number,
    prevTitle?: string,
  ) => void;
}

const STATE_LABEL: Record<string, string> = {
  padat: 'Padat',
  cair: 'Cair',
  gas: 'Gas',
};

const WIDE_WAYPOINTS: Record<PhaseChangeId, { left: string; top: string }> = {
  mencair: { left: '25%', top: '34%' },
  membeku: { left: '51%', top: '30%' },
  menguap: { left: '75%', top: '33%' },
  mengembun: { left: '78%', top: '65%' },
  menyublim: { left: '54%', top: '71%' },
  mengkristal: { left: '26%', top: '71%' },
};

const TALL_WAYPOINTS: Record<
  PhaseChangeId,
  { left: string; top: string; labelSide: 'left' | 'right' }
> = {
  mencair: { left: '46%', top: '14%', labelSide: 'right' },
  membeku: { left: '50%', top: '28%', labelSide: 'left' },
  menguap: { left: '56%', top: '42%', labelSide: 'right' },
  mengembun: { left: '56%', top: '58%', labelSide: 'left' },
  menyublim: { left: '46%', top: '74%', labelSide: 'right' },
  mengkristal: { left: '49%', top: '89%', labelSide: 'left' },
};

export const ExpeditionTrailMap: React.FC<ExpeditionTrailMapProps> = ({
  completedStations,
  lockedNotice,
  onSelectStation,
}) => {
  const frontierId = getNextUnlockedStationId(completedStations);
  const [focusedId, setFocusedId] = useState<PhaseChangeId>(frontierId);

  const focusedStation = STATION_MAP[focusedId] || PHASE_CHANGE_STATIONS[0];
  const focusedIdx = PHASE_CHANGE_STATIONS.findIndex((s) => s.id === focusedStation.id);
  const focusedUnlocked = isStationUnlocked(focusedStation.id, completedStations);
  const focusedDone = completedStations.includes(focusedStation.id);
  const focusedPrev = getPreviousStation(focusedStation.id);

  const handlePinClick = (
    id: PhaseChangeId,
    unlocked: boolean,
    orderNumber: number,
    prevTitle?: string,
  ) => {
    setFocusedId(id);
    onSelectStation(id, unlocked, orderNumber, prevTitle);
  };

  return (
    <section
      aria-labelledby="peta-stasiun-heading"
      className="relative rounded-3xl border border-sky-200/90 bg-white/95 p-4 shadow-md sm:p-6"
    >
      <div className="absolute -right-2 -top-3 z-20">
        <CuteCardSticker variant="ice" size="md" />
      </div>
      {/* Header + Progress Pill */}
      <div className="flex flex-col justify-between gap-3 pb-4 pr-10 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-800">
            <MapPin className="h-4 w-4 text-orange-600" aria-hidden="true" />
            <span>Peta Jalur Petualangan Sains</span>
          </div>
          <h2
            id="peta-stasiun-heading"
            className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl"
          >
            Pulau Ekspedisi Perubahan Wujud
          </h2>
          <p className="text-sm text-slate-700 sm:text-base">
            Ketuk pos stasiun di peta berurutan dari 1 sampai 6. Selesaikan Tantangan Kilat untuk membuka lencana dan pos berikutnya.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5 self-start rounded-2xl border border-sky-200 bg-sky-50/90 px-3.5 py-2 sm:self-auto">
          <Award className="h-5 w-5 text-amber-600" aria-hidden="true" />
          <span className="text-xs font-extrabold text-slate-800">
            <strong className="font-mono-tabular text-sky-800">{completedStations.length}/6</strong>{' '}
            Lencana
          </span>
          <Flag className="h-4 w-4 text-emerald-600" aria-hidden="true" />
        </div>
      </div>

      {lockedNotice && (
        <p
          role="status"
          className="mb-4 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-950 shadow-xs sm:text-sm"
        >
          {lockedNotice}
        </p>
      )}

      {/* Desktop / Tablet Illustrated Landscape Adventure Map (md+) */}
      <div className="relative hidden overflow-hidden rounded-2xl border-2 border-sky-200 bg-sky-100 shadow-inner md:block">
        <img
          src="/src/assets/images/adventure_map_wide_1796610402741.jpg"
          alt="Peta pulau petualangan sains perubahan wujud benda dengan jalur 6 stasiun"
          referrerPolicy="no-referrer"
          className="block aspect-video w-full select-none object-cover"
        />

        {/* Interactive Waypoint Pins Positioned Along the Illustrated Trail */}
        <div className="absolute inset-0">
          {PHASE_CHANGE_STATIONS.map((station, index) => {
            const pos = WIDE_WAYPOINTS[station.id];
            const isDone = completedStations.includes(station.id);
            const unlocked = isStationUnlocked(station.id, completedStations);
            const isFrontier = unlocked && !isDone && station.id === frontierId;
            const prevStation = getPreviousStation(station.id);
            const isHeat = station.heatFlow === 'menyerap';

            return (
              <button
                key={station.id}
                type="button"
                aria-disabled={!unlocked}
                onMouseEnter={() => setFocusedId(station.id)}
                onFocus={() => setFocusedId(station.id)}
                onClick={() =>
                  handlePinClick(station.id, unlocked, index + 1, prevStation?.title)
                }
                style={{ left: pos.left, top: pos.top }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
              >
                {isFrontier && (
                  <span
                    className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-orange-400/45"
                    aria-hidden="true"
                  />
                )}

                <div className="relative flex flex-col items-center gap-1.5 transition-transform duration-200 group-hover:scale-105">
                  {/* Medallion Icon Node */}
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-full border-[3px] shadow-lg lg:h-16 lg:w-16 ${
                      isDone
                        ? 'border-emerald-500 bg-white'
                        : isFrontier
                          ? 'border-orange-500 bg-white ring-4 ring-orange-200/80'
                          : unlocked
                            ? 'border-sky-600 bg-white'
                            : 'border-slate-400 bg-slate-100/95'
                    }`}
                  >
                    <div className={unlocked ? '' : 'grayscale opacity-60'}>
                      <StationIllustration id={station.id} className="h-9 w-9 lg:h-10 lg:w-10" />
                    </div>

                    {/* Number Badge */}
                    <span
                      className={`font-mono-tabular absolute -left-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[11px] font-extrabold shadow-sm ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : isFrontier
                            ? 'bg-orange-500 text-white'
                            : unlocked
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-500 text-white'
                      }`}
                    >
                      {index + 1}
                    </span>

                    {/* Status Corner Icon */}
                    <span
                      className={`absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow-sm ${
                        isDone
                          ? 'bg-emerald-500 text-white'
                          : isFrontier
                            ? 'bg-orange-500 text-white'
                            : unlocked
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-600 text-white'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : isFrontier ? (
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : unlocked ? (
                        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Lock className="h-3 w-3" aria-hidden="true" />
                      )}
                    </span>
                  </div>

                  {/* Compact High-Contrast Pin Label */}
                  <span
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-xs font-extrabold shadow-md whitespace-nowrap ${
                      isDone
                        ? 'border-emerald-300 bg-white/95 text-emerald-950'
                        : isFrontier
                          ? 'border-orange-400 bg-orange-500 text-white'
                          : unlocked
                            ? 'border-sky-300 bg-white/95 text-slate-900'
                            : 'border-slate-300 bg-slate-100/95 text-slate-600'
                    }`}
                  >
                    {isHeat ? (
                      <Flame
                        className={`h-3.5 w-3.5 ${isFrontier ? 'text-amber-100' : 'text-orange-600'}`}
                        aria-hidden="true"
                      />
                    ) : (
                      <Snowflake
                        className={`h-3.5 w-3.5 ${isFrontier ? 'text-sky-100' : 'text-sky-600'}`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{station.title}</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Illustrated Portrait Adventure Map (< md) */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-sky-200 bg-sky-100 shadow-inner md:hidden">
        <img
          src="/src/assets/images/adventure_map_tall_1796610404006.jpg"
          alt="Peta pulau petualangan sains versi vertikal dengan 6 pos stasiun"
          referrerPolicy="no-referrer"
          className="block aspect-[3/4] w-full select-none object-cover"
        />

        <div className="absolute inset-0">
          {PHASE_CHANGE_STATIONS.map((station, index) => {
            const pos = TALL_WAYPOINTS[station.id];
            const isDone = completedStations.includes(station.id);
            const unlocked = isStationUnlocked(station.id, completedStations);
            const isFrontier = unlocked && !isDone && station.id === frontierId;
            const prevStation = getPreviousStation(station.id);
            const isHeat = station.heatFlow === 'menyerap';

            return (
              <button
                key={station.id}
                type="button"
                aria-disabled={!unlocked}
                onClick={() =>
                  handlePinClick(station.id, unlocked, index + 1, prevStation?.title)
                }
                style={{ left: pos.left, top: pos.top }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                {isFrontier && (
                  <span
                    className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-orange-400/45"
                    aria-hidden="true"
                  />
                )}

                <div className="relative flex items-center">
                  {/* Medallion */}
                  <div
                    className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[2.5px] shadow-md ${
                      isDone
                        ? 'border-emerald-500 bg-white'
                        : isFrontier
                          ? 'border-orange-500 bg-white ring-2 ring-orange-200'
                          : unlocked
                            ? 'border-sky-600 bg-white'
                            : 'border-slate-400 bg-slate-100/95'
                    }`}
                  >
                    <div className={unlocked ? '' : 'grayscale opacity-60'}>
                      <StationIllustration id={station.id} className="h-7 w-7" />
                    </div>
                    <span
                      className={`font-mono-tabular absolute -left-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-[10px] font-extrabold shadow-xs ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : isFrontier
                            ? 'bg-orange-500 text-white'
                            : unlocked
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-500 text-white'
                      }`}
                    >
                      {index + 1}
                    </span>
                  </div>

                  {/* Side Label Pill */}
                  <span
                    className={`absolute top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-xl border px-2 py-1 text-[11px] font-extrabold shadow-md whitespace-nowrap ${
                      pos.labelSide === 'right' ? 'left-full ml-1.5' : 'right-full mr-1.5'
                    } ${
                      isDone
                        ? 'border-emerald-300 bg-white/95 text-emerald-950'
                        : isFrontier
                          ? 'border-orange-400 bg-orange-500 text-white'
                          : unlocked
                            ? 'border-sky-300 bg-white/95 text-slate-900'
                            : 'border-slate-300 bg-slate-100/95 text-slate-600'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                    ) : !unlocked ? (
                      <Lock className="h-3 w-3 text-slate-500" aria-hidden="true" />
                    ) : isHeat ? (
                      <Flame
                        className={`h-3 w-3 ${isFrontier ? 'text-amber-100' : 'text-orange-600'}`}
                        aria-hidden="true"
                      />
                    ) : (
                      <Snowflake
                        className={`h-3 w-3 ${isFrontier ? 'text-sky-100' : 'text-sky-600'}`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{station.title}</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Active/Hovered Station Preview Strip Below Map */}
      <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50/85 p-3.5 sm:flex-row sm:items-center sm:p-4">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-200"
            style={{ backgroundColor: focusedStation.softBgHex }}
          >
            <StationIllustration id={focusedStation.id} className="h-9 w-9" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold text-sky-800">
              Pos {focusedIdx + 1}/6 · {STATE_LABEL[focusedStation.fromState]} →{' '}
              {STATE_LABEL[focusedStation.toState]} ({focusedStation.heatLabel})
            </p>
            <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
              {focusedIdx + 1}. {focusedStation.title}
            </h3>
            <p className="text-xs text-slate-700">{focusedStation.shortDefinition}</p>
          </div>
        </div>

        {focusedUnlocked ? (
          <button
            type="button"
            onClick={() =>
              onSelectStation(focusedStation.id, true, focusedIdx + 1, focusedPrev?.title)
            }
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-sky-700 sm:text-sm"
          >
            <span>{focusedDone ? 'Ulangi Simulasi 3D' : 'Buka Simulasi 3D'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <div className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-600">
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Selesaikan {focusedPrev?.title} dulu</span>
          </div>
        )}
      </div>
    </section>
  );
};
