import React, { useState, useEffect } from 'react';
import { Award, CheckCircle2, HelpCircle, X, ArrowRight } from 'lucide-react';
import { PhaseChangeId, PhaseChangeStation, QuestChoiceOption } from '../../types/science';
import { soundFX } from '../../utils/soundEffects';

function shuffleOptions(options: QuestChoiceOption[]): QuestChoiceOption[] {
  const copy = [...options];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildShuffledOptionsMap(station: PhaseChangeStation): Record<number, QuestChoiceOption[]> {
  const map: Record<number, QuestChoiceOption[]> = {};
  station.quests.forEach((q, idx) => {
    if (q.kind === 'situation-choice') {
      map[idx] = shuffleOptions(q.options);
    }
  });
  return map;
}

interface MiniQuestOverlayProps {
  station: PhaseChangeStation;
  currentTemp: number;
  isStationCompleted: boolean;
  nextStation: { id: PhaseChangeId; title: string; orderNumber: number } | null;
  onAdjustTemp: (temp: number) => void;
  onCompleteStation: () => void;
  onGoToNextStation: () => void;
  onClose: () => void;
}

export const MiniQuestOverlay: React.FC<MiniQuestOverlayProps> = ({
  station,
  currentTemp,
  isStationCompleted,
  nextStation,
  onAdjustTemp,
  onCompleteStation,
  onGoToNextStation,
  onClose,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, string>>({});
  const [feedback, setFeedback] = useState<{ type: 'success' | 'hint'; message: string } | null>(null);
  const [completedSteps, setCompletedSteps] = useState<boolean[]>(() =>
    station.quests.map(() => isStationCompleted),
  );
  const [shuffledOptionsMap, setShuffledOptionsMap] = useState<Record<number, QuestChoiceOption[]>>(
    () => buildShuffledOptionsMap(station),
  );

  useEffect(() => {
    setStepIndex(0);
    setSelectedOptions({});
    setFeedback(null);
    setCompletedSteps(station.quests.map(() => isStationCompleted));
    setShuffledOptionsMap(buildShuffledOptionsMap(station));
    // Reset only when switching to a different station, not when completing the current one
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [station.id]);

  const activeQuest = station.quests[stepIndex] ?? station.quests[0];
  const displayOptions =
    activeQuest.kind === 'situation-choice'
      ? (shuffledOptionsMap[stepIndex] ?? activeQuest.options)
      : [];
  const allStepsDone = completedSteps.length > 0 && completedSteps.every(Boolean);
  const completedCount = completedSteps.filter(Boolean).length;
  const questionIndices = station.quests
    .map((q, idx) => (q.kind === 'situation-choice' ? idx : -1))
    .filter((idx) => idx !== -1);
  const questionDoneCount = questionIndices.filter((idx) => completedSteps[idx]).length;

  const markStepDone = (idx: number): boolean => {
    const next = [...completedSteps];
    next[idx] = true;
    setCompletedSteps(next);
    const completedAll = next.every(Boolean);
    if (completedAll) {
      onCompleteStation();
    }
    return completedAll;
  };

  const handleSelectStep = (idx: number) => {
    soundFX.playClick();
    setStepIndex(idx);
    setFeedback(null);
  };

  const handleCheckSliderQuest = () => {
    if (activeQuest.kind !== 'slider-target') return;
    if (currentTemp >= activeQuest.targetMin && currentTemp <= activeQuest.targetMax) {
      const completedAll = markStepDone(stepIndex);
      if (completedAll) {
        soundFX.playBadgeUnlock();
      } else {
        soundFX.playSuccess();
      }
      setFeedback({ type: 'success', message: activeQuest.successFeedback });
    } else {
      soundFX.playHint();
      setFeedback({ type: 'hint', message: activeQuest.hintFeedback });
    }
  };

  const handleSelectChoice = (optionId: string) => {
    if (activeQuest.kind !== 'situation-choice') return;
    setSelectedOptions((prev) => ({ ...prev, [stepIndex]: optionId }));
    if (optionId === activeQuest.correctId) {
      const completedAll = markStepDone(stepIndex);
      if (completedAll) {
        soundFX.playBadgeUnlock();
      } else {
        soundFX.playSuccess();
      }
      setFeedback({ type: 'success', message: activeQuest.successFeedback });
    } else {
      soundFX.playHint();
      setFeedback({ type: 'hint', message: activeQuest.hintFeedback });
    }
  };

  const nextIncompleteIdx = completedSteps.findIndex((done, idx) => !done && idx !== stepIndex);
  const nextSequentialIdx =
    stepIndex < station.quests.length - 1 ? stepIndex + 1 : nextIncompleteIdx;

  const getTabLabel = (idx: number, kind: string) => {
    if (kind === 'slider-target') return 'Simulasi Lab';
    const qNum = station.quests.slice(0, idx + 1).filter((q) => q.kind === 'situation-choice').length;
    return `Soal ${qNum}`;
  };

  const currentSelected = selectedOptions[stepIndex] ?? null;
  const isCurrentStepDone = Boolean(completedSteps[stepIndex]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Tantangan Kilat ${station.title}`}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-sky-200 bg-white p-5 shadow-xl sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-sky-700">
              <span>Tantangan Kilat · Stasiun {station.title}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular text-slate-600">
                {questionDoneCount}/{questionIndices.length} Soal · {completedCount}/{station.quests.length} Misi
              </span>
            </div>
            <h3 className="font-display mt-1 text-lg font-extrabold text-slate-900">
              {activeQuest.prompt}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
            aria-label="Tutup tantangan"
            className="shrink-0 rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Step selector tabs (1 Simulasi + 5 Soal) */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {station.quests.map((q, idx) => {
            const done = Boolean(completedSteps[idx]);
            const isActive = stepIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectStep(idx)}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-xs'
                    : done
                      ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                <span>{getTabLabel(idx, q.kind)}</span>
              </button>
            );
          })}
        </div>

        {/* Quest Body */}
        <div className="mt-4">
          {activeQuest.kind === 'slider-target' ? (
            <div className="space-y-4">
              <p className="text-sm font-medium text-slate-700">{activeQuest.instruction}</p>

              {/* Quick interactive temperature bar right inside quest */}
              <div className="rounded-2xl bg-sky-50 p-4">
                <div className="flex items-center justify-between text-sm font-bold text-slate-800">
                  <span>Suhu Lab Saat Ini</span>
                  <span className="font-mono-tabular text-lg text-sky-700">
                    {currentTemp}
                    {activeQuest.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={station.minTemp}
                  max={station.maxTemp}
                  value={currentTemp}
                  onChange={(e) => {
                    const nextTemp = Number(e.target.value);
                    onAdjustTemp(nextTemp);
                    soundFX.playThermalTick(
                      (nextTemp - station.minTemp) / (station.maxTemp - station.minTemp),
                    );
                  }}
                  aria-label="Atur suhu lab untuk misi"
                  className="science-range mt-3 w-full bg-sky-200"
                />
                <div className="font-mono-tabular mt-1.5 flex justify-between text-[11px] font-bold text-slate-500">
                  <span>{station.minTemp}°C</span>
                  <span>{station.maxTemp}°C</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCheckSliderQuest}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-sky-700"
                >
                  <span>Periksa Hasil Simulasi</span>
                </button>

                {isCurrentStepDone && nextSequentialIdx >= 0 && (
                  <button
                    type="button"
                    onClick={() => handleSelectStep(nextSequentialIdx)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-bold text-sky-800 hover:bg-sky-100"
                  >
                    <span>Lanjut {getTabLabel(nextSequentialIdx, station.quests[nextSequentialIdx].kind)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {displayOptions.map((opt) => {
                const isPicked = currentSelected === opt.id;
                const isCorrect = opt.id === activeQuest.correctId;
                let btnStyle =
                  'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 hover:bg-white';
                if (isPicked && isCorrect) {
                  btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                } else if (isPicked && !isCorrect) {
                  btnStyle = 'border-amber-400 bg-amber-50 text-amber-950';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectChoice(opt.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left text-sm font-semibold transition-colors ${btnStyle}`}
                  >
                    <span>{opt.label}</span>
                    {isPicked && isCorrect && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`mt-4 flex flex-col gap-3 rounded-2xl p-3.5 text-sm font-medium sm:flex-row sm:items-center sm:justify-between ${
              feedback.type === 'success'
                ? 'bg-emerald-50 text-emerald-900'
                : 'bg-amber-50 text-amber-900'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {feedback.type === 'success' ? (
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : (
                <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
              )}
              <p>{feedback.message}</p>
            </div>

            {feedback.type === 'success' && !allStepsDone && nextSequentialIdx >= 0 && (
              <button
                type="button"
                onClick={() => handleSelectStep(nextSequentialIdx)}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-emerald-700 whitespace-nowrap"
              >
                <span>
                  Lanjut {getTabLabel(nextSequentialIdx, station.quests[nextSequentialIdx].kind)}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Station Completed & Next Challenge CTA */}
        {allStepsDone && (
          <div className="mt-4 flex flex-col gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm">
            <div className="flex items-start gap-2.5">
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              <p className="font-bold text-emerald-800">
                Lencana &ldquo;{station.badgeTitle}&rdquo; berhasil kamu buka!
                {nextStation
                  ? ` Stasiun ${nextStation.orderNumber}. ${nextStation.title} sekarang sudah terbuka!`
                  : ' Semua 6 stasiun perubahan wujud telah kamu kuasai!'}
              </p>
            </div>
            {nextStation && (
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onGoToNextStation();
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs hover:bg-emerald-700 sm:w-auto sm:self-start sm:text-sm"
              >
                <span>
                  Lanjut ke {nextStation.orderNumber}. {nextStation.title}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
