import React from 'react';
import { Award, CheckCircle2, Lock, X, ArrowRight } from 'lucide-react';
import {
  PHASE_CHANGE_STATIONS,
  getPreviousStation,
  isStationUnlocked,
} from '../../data/phaseChanges';
import { PhaseChangeId } from '../../types/science';
import { soundFX } from '../../utils/soundEffects';
import { StationIllustration } from '../common/ScienceIcons';

interface BadgesModalProps {
  isOpen: boolean;
  completedStations: PhaseChangeId[];
  totalPoints: number;
  onClose: () => void;
  onSelectStation: (id: PhaseChangeId) => void;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({
  isOpen,
  completedStations,
  totalPoints,
  onClose,
  onSelectStation,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badges-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-sky-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 id="badges-modal-title" className="font-display text-2xl font-extrabold text-slate-900">
                Koleksi Lencana Detektif Sains
              </h2>
              <p className="text-sm text-slate-600">
                Poin Terkumpul: <strong className="font-mono-tabular text-sky-700">{totalPoints}</strong>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{completedStations.length} dari 6 Lencana Terbuka</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
            aria-label="Tutup jendela lencana"
            className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 rounded-xl bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-900">
          Selesaikan Tantangan Kilat di setiap stasiun secara berurutan (1 → 6) untuk membuka lencana dan stasiun perubahan wujud berikutnya.
        </p>

        <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
          {PHASE_CHANGE_STATIONS.map((station, idx) => {
            const badgeEarned = completedStations.includes(station.id);
            const stationPlayable = isStationUnlocked(station.id, completedStations);
            const prevStation = getPreviousStation(station.id);

            return (
              <button
                key={station.id}
                type="button"
                disabled={!stationPlayable}
                onClick={() => {
                  if (!stationPlayable) return;
                  soundFX.playClick();
                  onSelectStation(station.id);
                  onClose();
                }}
                className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${
                  badgeEarned
                    ? 'border-emerald-300 bg-emerald-50/70 hover:bg-emerald-50'
                    : stationPlayable
                      ? 'border-sky-300 bg-sky-50/50 hover:border-sky-400 hover:bg-white'
                      : 'cursor-not-allowed border-slate-200 bg-slate-100/80 opacity-75'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      badgeEarned
                        ? 'bg-white shadow-xs'
                        : stationPlayable
                          ? 'bg-white shadow-xs'
                          : 'bg-slate-200/70 opacity-65 grayscale'
                    }`}
                  >
                    <StationIllustration id={station.id} className="h-9 w-9" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-extrabold text-slate-900">
                      {station.badgeTitle}
                    </p>
                    <p className="text-xs font-semibold text-slate-500">
                      Urutan {idx + 1} · {station.title}
                    </p>
                  </div>
                </div>

                {badgeEarned ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Terbuka</span>
                  </span>
                ) : stationPlayable ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-700">
                    <span>Kerjakan</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{prevStation?.title}</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
