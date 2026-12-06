import React, { useState } from 'react';
import { ArrowRight, GraduationCap, Sparkles, Compass } from 'lucide-react';
import { LEARNING_MILESTONES, LEARNING_OUTCOME_CP } from '../../data/curriculum';
import { AppView } from '../../types/science';

interface LearningGoalsViewProps {
  onNavigate: (view: AppView) => void;
}

export const LearningGoalsView: React.FC<LearningGoalsViewProps> = ({ onNavigate }) => {
  const [audienceMode, setAudienceMode] = useState<'student' | 'teacher'>('student');
  const cp = audienceMode === 'student' ? LEARNING_OUTCOME_CP.student : LEARNING_OUTCOME_CP.teacher;

  return (
    <main className="lab-sky-canvas min-h-[calc(100vh-61px)] px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Header + Segmented Toggle */}
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-sm font-bold text-sky-900">Kurikulum IPAS Kelas 4 SD/MI</p>
            <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Tujuan &amp; Capaian Belajar
            </h1>
          </div>

          <div
            className="inline-flex rounded-2xl border border-sky-200 bg-white p-1.5 shadow-sm self-start sm:self-auto"
            role="tablist"
            aria-label="Pilih gaya bahasa"
          >
            <button
              type="button"
              role="tab"
              aria-selected={audienceMode === 'student'}
              onClick={() => setAudienceMode('student')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap ${
                audienceMode === 'student'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Bahasa Siswa</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={audienceMode === 'teacher'}
              onClick={() => setAudienceMode('teacher')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap ${
                audienceMode === 'teacher'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Ringkasan Guru</span>
            </button>
          </div>
        </section>

        {/* Visual Capaian Pembelajaran Banner */}
        <section className="rounded-3xl border border-sky-200 bg-white/95 p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500">
                {audienceMode === 'student' ? 'Capaian Utama' : 'Capaian Pembelajaran (CP)'}
              </p>
              <h2 className="font-display mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {cp.heading}
              </h2>
              <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-700">
                {cp.summary}
              </p>
            </div>
          </div>
        </section>

        {/* Visual Milestone Pathway (TP 1 - TP 3) */}
        <section aria-labelledby="tp-pathway-heading" className="space-y-5">
          <h2 id="tp-pathway-heading" className="font-display text-2xl font-extrabold text-slate-900">
            Alur Langkah Pembelajaran
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            {LEARNING_MILESTONES.map((step, idx) => (
              <div
                key={step.id}
                className="flex flex-col justify-between rounded-3xl border border-sky-200/80 bg-white/95 p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold text-sky-600 font-mono-tabular">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{step.code}</span>
                  </div>

                  <h3 className="font-display mt-3 text-lg font-extrabold text-slate-900">
                    {audienceMode === 'student' ? step.studentTitle : step.teacherTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {audienceMode === 'student' ? step.studentSummary : step.teacherSummary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(step.targetView)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky-700 hover:text-sky-900"
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
