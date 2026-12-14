import React, { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { LEARNING_MILESTONES, LEARNING_OUTCOME_CP } from '../../data/curriculum';
import { AppView } from '../../types/science';
import { CuteCardSticker, CuteStickerVariant } from '../common/CuteCardSticker';

interface LearningGoalsViewProps {
  onNavigate?: (view: AppView) => void;
}

const TP_VISUALS: Record<
  string,
  { src: string; alt: string; sticker: CuteStickerVariant }
> = {
  'tp-1': {
    src: '/src/assets/images/tp1_identify_examples_1797257193063.jpg',
    alt: 'Ilustrasi es loli meleleh, cokelat hangat menguap, dan es batu di nampan',
    sticker: 'ice',
  },
  'tp-2': {
    src: '/src/assets/images/tp2_compare_phenomena_1797257192553.jpg',
    alt: 'Ilustrasi perbandingan es mencair dan kristal membeku dengan timbangan sains',
    sticker: 'droplet',
  },
  'tp-3': {
    src: '/src/assets/images/tp3_heat_kalor_1797257195285.jpg',
    alt: 'Ilustrasi energi panas dan dingin memengaruhi termometer dan gelas ukur',
    sticker: 'flame',
  },
  'tp-4': {
    src: '/src/assets/images/tp4_evidence_observation_1797257192342.jpg',
    alt: 'Ilustrasi kaca pembesar mengamati tetesan embun dan kristal salju di buku catatan',
    sticker: 'flask',
  },
  'tp-5': {
    src: '/src/assets/images/tp5_scientific_proof_1797257195332.jpg',
    alt: 'Ilustrasi lampu ide sains, papan catatan, pensil, dan labu Erlenmeyer',
    sticker: 'cloud',
  },
};

export const LearningGoalsView: React.FC<LearningGoalsViewProps> = () => {
  const cp = LEARNING_OUTCOME_CP.student;
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  return (
    <main className="lab-sky-canvas relative z-10 min-h-[calc(100vh-61px)] px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Clean Header */}
        <section>
          <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Tujuan &amp; Capaian Belajar
          </h1>
        </section>

        {/* Capaian Pembelajaran Card with 3D Science Book Illustration + Cute Corner Buddy */}
        <section className="relative rounded-3xl border border-sky-200/80 bg-white/95 p-5 shadow-sm sm:p-6">
          <div className="absolute -right-2 -top-3 z-20 sm:-right-3 sm:-top-3">
            <CuteCardSticker variant="atom" size="md" />
          </div>

          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {cp.heading}
                </h2>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
                  {cp.summary}
                </p>
              </div>
            </div>

            <div className="aspect-[4/3] w-32 shrink-0 overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-100 via-sky-50 to-amber-50 sm:w-36">
              {!failedImgs['cp'] ? (
                <img
                  src="/src/assets/images/card_learning_goals_science_1797256907018.jpg"
                  alt="Ilustrasi buku sains terbuka dengan es batu, tetesan air, labu kaca, dan bintang capaian"
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImgs((p) => ({ ...p, cp: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-3 text-center">
                  <BookOpen className="h-8 w-8 text-sky-600" aria-hidden="true" />
                  <span className="font-display text-xs font-extrabold text-slate-800">
                    Capaian Sains
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Centered Tujuan Pembelajaran Cards (TP 1 - TP 5), Each With Illustration */}
        <section aria-labelledby="tp-pathway-heading" className="space-y-5">
          <h2
            id="tp-pathway-heading"
            className="font-display text-center text-xl font-extrabold text-slate-900 sm:text-left sm:text-2xl"
          >
            Tujuan Pembelajaran
          </h2>

          <div className="flex flex-wrap justify-center gap-5">
            {LEARNING_MILESTONES.map((step) => {
              const visual = TP_VISUALS[step.id];
              const failed = Boolean(failedImgs[step.id]);

              return (
                <article
                  key={step.id}
                  className="relative flex w-full flex-col rounded-3xl border border-sky-200/80 bg-white/95 p-5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)]"
                >
                  {visual && (
                    <div className="absolute -right-2 -top-2.5 z-20">
                      <CuteCardSticker variant={visual.sticker} size="sm" />
                    </div>
                  )}

                  {visual && (
                    <div className="mx-auto mb-3.5 aspect-[4/3] w-36 overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-100 via-sky-50 to-amber-50">
                      {!failed ? (
                        <img
                          src={visual.src}
                          alt={visual.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImgs((prev) => ({ ...prev, [step.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-3">
                          <BookOpen className="h-7 w-7 text-sky-600" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  )}

                  <h3 className="font-display text-lg font-extrabold text-sky-600 sm:text-xl">
                    {step.code}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {step.studentSummary}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};
