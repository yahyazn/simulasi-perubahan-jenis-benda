import React, { useState, useEffect } from 'react';
import { Award, CheckCircle2, HelpCircle, X, ArrowRight } from 'lucide-react';
import { PhaseChangeId, PhaseChangeStation } from '../../types/science';
import { soundFX } from '../../utils/soundEffects';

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
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'hint'; message: string } | null>(null);
  const [quest1Done, setQuest1Done] = useState(isStationCompleted);
  const [quest2Done, setQuest2Done] = useState(isStationCompleted);

  useEffect(() => {
    setStepIndex(0);
    setSelectedOption(null);
    setFeedback(null);
    setQuest1Done(isStationCompleted);
    setQuest2Done(isStationCompleted);
  }, [station.id, isStationCompleted]);

  const activeQuest = station.quests[stepIndex];

  const handleCheckSliderQuest = () => {
    if (activeQuest.kind !== 'slider-target') return;
    if (currentTemp >= activeQuest.targetMin && currentTemp <= activeQuest.targetMax) {
      soundFX.playSuccess();
      setQuest1Done(true);
      setFeedback({ type: 'success', message: activeQuest.successFeedback });
      if (quest2Done) {
        onCompleteStation();
      }
    } else {
      soundFX.playHint();
      setFeedback({ type: 'hint', message: activeQuest.hintFeedback });
    }
  };

  const handleSelectChoice = (optionId: string) => {
    if (activeQuest.kind !== 'situation-choice') return;
    setSelectedOption(optionId);
    if (optionId === activeQuest.correctId) {
      soundFX.playSuccess();
      setQuest2Done(true);
      setFeedback({ type: 'success', message: activeQuest.successFeedback });
      if (quest1Done) {
        onCompleteStation();
      }
    } else {
      soundFX.playHint();
      setFeedback({ type: 'hint', message: activeQuest.hintFeedback });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Tantangan Kilat ${station.title}`}
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-sky-200 bg-white p-5 shadow-xl sm:p-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-sky-700">
            Misi Detektif Sains · Stasiun {station.title}
          </p>
          <h3 className="font-display mt-0.5 text-lg font-extrabold text-slate-900">
            {activeQuest.prompt}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup tantangan"
          className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Step selector tabs */}
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => {
            setStepIndex(0);
            setFeedback(null);
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
            stepIndex === 0
              ? 'bg-sky-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {quest1Done && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>Misi 1: Uji Lab</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setStepIndex(1);
            setFeedback(null);
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
            stepIndex === 1
              ? 'bg-sky-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {quest2Done && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>Misi 2: Misteri Harian</span>
        </button>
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
                  {currentTemp}{activeQuest.unit}
                </span>
              </div>
              <input
                type="range"
                min={station.minTemp}
                max={station.maxTemp}
                value={currentTemp}
                onChange={(e) => onAdjustTemp(Number(e.target.value))}
                aria-label="Atur suhu lab untuk misi"
                className="science-range mt-3 w-full bg-sky-200"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-bold text-slate-500 font-mono-tabular">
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

              {quest1Done && (
                <button
                  type="button"
                  onClick={() => {
                    setStepIndex(1);
                    setFeedback(null);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-bold text-sky-800 hover:bg-sky-100"
                >
                  <span>Lanjut Misi 2</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            {activeQuest.options.map((opt) => {
              const isPicked = selectedOption === opt.id;
              const isCorrect = opt.id === activeQuest.correctId;
              let btnStyle = 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 hover:bg-white';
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
          className={`mt-4 flex items-start gap-2.5 rounded-2xl p-3.5 text-sm font-medium ${
            feedback.type === 'success'
              ? 'bg-emerald-50 text-emerald-900'
              : 'bg-amber-50 text-amber-900'
          }`}
        >
          {feedback.type === 'success' ? (
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          ) : (
            <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          )}
          <div>
            <p>{feedback.message}</p>
            {quest1Done && quest2Done && (
              <div className="mt-2 space-y-2.5">
                <p className="font-bold text-emerald-700">
                  Lencana &ldquo;{station.badgeTitle}&rdquo; berhasil kamu buka!
                  {nextStation
                    ? ` Stasiun ${nextStation.orderNumber}. ${nextStation.title} sekarang sudah terbuka!`
                    : ' Semua 6 stasiun perubahan wujud telah kamu kuasai!'}
                </p>
                {nextStation && (
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playTap();
                      onGoToNextStation();
                    }}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-emerald-700 sm:text-sm"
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
      )}
      </div>
    </div>
  );
};
