import React from 'react';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { MATERIAL_QUIZZES } from '../../data/materialQuizzes';
import { PhaseChangeId } from '../../types/science';
import { soundFX } from '../../utils/soundEffects';

interface ProcessQuickCheckProps {
  processId: PhaseChangeId;
  processTitle: string;
  nextProcessTitle: string | null;
  onNextProcess: () => void;
}

export const ProcessQuickCheck: React.FC<ProcessQuickCheckProps> = ({
  processId,
  processTitle,
  nextProcessTitle,
  onNextProcess,
}) => {
  const questions = MATERIAL_QUIZZES[processId];

  return (
    <div className="mt-4 rounded-2xl border border-sky-200/90 bg-white/95 p-4 shadow-xs sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 64 70" className="h-11 w-11 shrink-0 animate-tetes-float" aria-hidden="true">
            <path
              d="M32 6 C32 6 12 30 12 45 C12 57 21 65 32 65 C43 65 52 57 52 45 C52 30 32 6 32 6 Z"
              fill="#0EA5E9"
              stroke="#0284C7"
              strokeWidth="2.5"
            />
            <circle cx="25" cy="40" r="5.5" fill="rgba(255,255,255,0.28)" stroke="#0F2942" strokeWidth="2" />
            <circle cx="39" cy="40" r="5.5" fill="rgba(255,255,255,0.28)" stroke="#0F2942" strokeWidth="2" />
            <path d="M30.5 40 H33.5" stroke="#0F2942" strokeWidth="2" />
            <circle cx="25" cy="40" r="2.2" fill="#0F2942" />
            <circle cx="39" cy="40" r="2.2" fill="#0F2942" />
            <path d="M27 50 Q32 54 37 50" fill="none" stroke="#0F2942" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <div>
            <p className="font-display text-sm font-extrabold text-sky-900 sm:text-base">
              Soal Singkat · {processTitle}
            </p>
            <p className="text-xs text-slate-600">
              Coba jawab pertanyaan singkat berikut bersama Tetes sebelum lanjut!
            </p>
          </div>
        </div>

        {nextProcessTitle && (
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onNextProcess();
            }}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-sky-700 sm:self-auto"
          >
            <span>Lanjut: {nextProcessTitle}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <ol className="mt-3.5 space-y-2.5">
        {questions.map((q, idx) => (
          <li
            key={q.id}
            className="flex items-start gap-2.5 rounded-xl bg-sky-50/70 px-3.5 py-2.5 text-xs font-bold leading-relaxed text-slate-900 sm:text-sm"
          >
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-600 text-[11px] font-extrabold text-white">
              {idx + 1}
            </span>
            <span className="flex-1">{q.prompt}</span>
            <HelpCircle className="mt-0.5 hidden h-4 w-4 shrink-0 text-sky-600 sm:block" aria-hidden="true" />
          </li>
        ))}
      </ol>
    </div>
  );
};
