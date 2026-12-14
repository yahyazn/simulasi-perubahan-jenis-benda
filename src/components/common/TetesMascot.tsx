import React, { useState, useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { AppView, PhaseChangeId } from '../../types/science';
import { soundFX } from '../../utils/soundEffects';

export type TetesMood = 'happy' | 'curious' | 'cold' | 'hot';

interface TetesMascotProps {
  activeView: AppView;
  stationId?: PhaseChangeId;
  temperature?: number;
  variant?: 'floating' | 'inline';
}

const VIEW_TIPS: Record<AppView, { mood: TetesMood; lines: string[] }> = {
  beranda: {
    mood: 'happy',
    lines: [
      'Halo, aku Tetes! Klik aku kapan saja kalau butuh tips sains seru!',
      'Tahukah kamu? Aku bisa jadi es batu saat dingin dan uap saat panas!',
      'Yuk pilih salah satu stasiun eksperimen di peta untuk mulai beraksi!',
    ],
  },
  materi: {
    mood: 'curious',
    lines: [
      'Coba sentuh tombol Padat, Cair, dan Gas untuk mengintip gerak partikelnya!',
      'Partikel padat berbaris rapat, sedangkan partikel gas melompat bebas ke mana-mana!',
      'Klik benda sehari-hari di kanan untuk tahu rahasia wujud bendanya.',
    ],
  },
  capaian: {
    mood: 'curious',
    lines: [
      'Di sini kamu bisa melihat capaian dan tujuan belajar kita di setiap misi!',
      'Selesaikan semua 6 stasiun di Lab 3D untuk mengumpulkan seluruh lencana!',
    ],
  },
  lab: {
    mood: 'happy',
    lines: [
      'Putar objek 3D dengan jarimu atau mouse, lalu geser pengatur suhunya!',
      'Sentuh titik bertanda tanya (?) pada alat lab untuk tahu fungsi tiap bagian.',
      'Sudah lihat perubahannya? Tekan tombol Tantangan Kilat untuk uji kemampuanmu!',
    ],
  },
};

function getStationTempReaction(
  stationId: PhaseChangeId | undefined,
  temperature: number | undefined,
): { mood: TetesMood; text: string } | null {
  if (temperature === undefined) return null;

  if (temperature <= 0) {
    return {
      mood: 'cold',
      text:
        stationId === 'mengkristal'
          ? 'Brrr, dingiiin! Lihat gasnya langsung membeku jadi jarum kristal es!'
          : 'Hiii, dingin sekali! Di suhu beku, partikel air merapat dan mengunci jadi es padat!',
    };
  }
  if (temperature >= 75) {
    return {
      mood: 'hot',
      text: 'Wuuush, panas sekali! Aku hampir ikut menguap terbang jadi gas ke udara!',
    };
  }
  if (temperature >= 35) {
    return {
      mood: 'hot',
      text:
        stationId === 'menyublim'
          ? 'Hangatnya pas! Keping kapur barus langsung menyublim jadi gas harum tanpa mencair!'
          : 'Suhu menghangat! Partikel menerima energi panas dan bergerak makin lincah!',
    };
  }
  return null;
}

export const TetesMascot: React.FC<TetesMascotProps> = ({
  activeView,
  stationId,
  temperature,
  variant = 'floating',
}) => {
  const [tipIndex, setTipIndex] = useState(0);
  const [manualMood, setManualMood] = useState<TetesMood | null>(null);
  const [bubbleOpen, setBubbleOpen] = useState(true);

  useEffect(() => {
    setTipIndex(0);
    setManualMood(null);
  }, [activeView, stationId]);

  const tempReaction = activeView === 'lab' ? getStationTempReaction(stationId, temperature) : null;
  const baseTips = VIEW_TIPS[activeView];

  const activeMood: TetesMood =
    manualMood ?? tempReaction?.mood ?? baseTips.mood;

  const activeText =
    manualMood !== null
      ? baseTips.lines[tipIndex % baseTips.lines.length]
      : tempReaction?.text ?? baseTips.lines[tipIndex % baseTips.lines.length];

  const handleInteract = () => {
    soundFX.playTetesChirp(activeMood);
    setBubbleOpen(true);
    setTipIndex((prev) => prev + 1);
    const cycle: TetesMood[] = ['happy', 'curious', 'cold', 'hot'];
    const currentIdx = cycle.indexOf(activeMood);
    if (tempReaction && manualMood === null) {
      setManualMood('curious');
    } else if (manualMood !== null) {
      setManualMood(null);
    } else {
      setManualMood(cycle[(currentIdx + 1) % 2]);
    }
  };

  const bodyFill =
    activeMood === 'hot'
      ? '#FB923C'
      : activeMood === 'cold'
        ? '#38BDF8'
        : '#0EA5E9';
  const bodyStroke =
    activeMood === 'hot'
      ? '#C2410C'
      : activeMood === 'cold'
        ? '#0369A1'
        : '#0284C7';

  const avatarSvg = (
    <svg
      viewBox="0 0 96 106"
      className={`h-full w-full drop-shadow-sm ${
        activeMood === 'cold' ? 'animate-tetes-shiver' : 'animate-tetes-float'
      }`}
      aria-hidden="true"
    >
      {/* Steam puffs when hot */}
      {activeMood === 'hot' && (
        <g stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.85">
          <path d="M34 15 Q30 9 35 4" />
          <path d="M48 12 Q44 6 49 1" />
          <path d="M62 15 Q58 9 63 4" />
        </g>
      )}

      {/* Frost crystal sparkles when cold */}
      {activeMood === 'cold' && (
        <g stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round">
          <path d="M16 26 V36 M11 31 H21" />
          <path d="M79 24 V34 M74 29 H84" />
        </g>
      )}

      {/* Waving left arm */}
      <path
        d="M22 63 Q10 52 13 41"
        fill="none"
        stroke={bodyStroke}
        strokeWidth="5"
        strokeLinecap="round"
        className="animate-tetes-wave"
      />
      {/* Right arm */}
      <path
        d="M74 63 Q84 70 80 79"
        fill="none"
        stroke={bodyStroke}
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Water Drop Body */}
      <path
        d="M48 12 C48 12 20 46 20 67 C20 84 32.5 96 48 96 C63.5 96 76 84 76 67 C76 46 48 12 48 12 Z"
        fill={bodyFill}
        stroke={bodyStroke}
        strokeWidth="3"
      />
      {/* Glossy highlight */}
      <path
        d="M32 58 C31 47 38 35 43 29"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Cozy scarf when cold */}
      {activeMood === 'cold' && (
        <g>
          <path d="M25 76 Q48 84 71 76 L69 84 Q48 91 27 84 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
          <rect x="52" y="80" width="9" height="14" rx="3" fill="#EA580C" />
        </g>
      )}

      {/* Eyes + Blinking */}
      <g className="animate-tetes-blink">
        <circle cx="38" cy="59" r="4.2" fill="#0F2942" />
        <circle cx="58" cy="59" r="4.2" fill="#0F2942" />
        <circle cx="39.3" cy="57.6" r="1.4" fill="#FFFFFF" />
        <circle cx="59.3" cy="57.6" r="1.4" fill="#FFFFFF" />
      </g>

      {/* Explorer Round Glasses */}
      <g
        transform={activeMood === 'curious' ? 'rotate(-5 48 59)' : undefined}
        fill="none"
        stroke="#0F2942"
        strokeWidth="2.8"
      >
        <circle cx="38" cy="59" r="8.5" fill="rgba(255,255,255,0.22)" />
        <circle cx="58" cy="59" r="8.5" fill="rgba(255,255,255,0.22)" />
        <path d="M46.5 59 H49.5" />
      </g>

      {/* Cheeks */}
      <circle
        cx="29"
        cy="68"
        r="4"
        fill={activeMood === 'cold' ? '#BAE6FD' : '#FCA5A5'}
        opacity="0.85"
      />
      <circle
        cx="67"
        cy="68"
        r="4"
        fill={activeMood === 'cold' ? '#BAE6FD' : '#FCA5A5'}
        opacity="0.85"
      />

      {/* Expressive Mouth */}
      {activeMood === 'happy' && (
        <path d="M41 72 Q48 79 55 72" fill="none" stroke="#0F2942" strokeWidth="2.8" strokeLinecap="round" />
      )}
      {activeMood === 'curious' && (
        <circle cx="49" cy="73" r="3" fill="#0F2942" />
      )}
      {activeMood === 'cold' && (
        <path
          d="M40 73 L44 70 L48 73 L52 70 L56 73"
          fill="none"
          stroke="#0F2942"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {activeMood === 'hot' && (
        <path
          d="M41 74 Q48 69 55 74"
          fill="none"
          stroke="#0F2942"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );

  if (variant === 'inline') {
    return (
      <div className="flex items-center gap-3.5 rounded-2xl border border-sky-200 bg-sky-50/90 p-3">
        <button
          type="button"
          onClick={handleInteract}
          aria-label="Sentuh Tetes untuk tips sains"
          className="h-16 w-16 shrink-0 rounded-2xl bg-white p-1.5 shadow-xs transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-sky-600"
        >
          {avatarSvg}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-xs font-extrabold text-sky-800">
              Tetes · Pemandu Sains
            </span>
            <button
              type="button"
              onClick={handleInteract}
              className="text-[11px] font-bold text-orange-700 hover:underline whitespace-nowrap"
            >
              Sapa Tetes
            </button>
          </div>
          <p className="mt-0.5 text-xs leading-snug text-slate-800">{activeText}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex max-w-xs items-end gap-2.5 sm:bottom-5 sm:right-5">
      {bubbleOpen && (
        <div className="pointer-events-auto relative rounded-2xl border border-sky-200 bg-white/95 p-3.5 pr-8 shadow-lg">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setBubbleOpen(false);
            }}
            aria-label="Tutup pesan Tetes"
            className="absolute right-2 top-2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <p className="font-display text-xs font-extrabold text-sky-700">Tetes Berkata:</p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-800">{activeText}</p>
        </div>
      )}

      <button
        type="button"
        onClick={handleInteract}
        aria-label="Sentuh Tetes untuk melihat reaksi dan tips"
        className="pointer-events-auto relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-sky-200 bg-white p-1.5 shadow-lg transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-sky-600 sm:h-18 sm:w-18"
      >
        {avatarSvg}
        {!bubbleOpen && (
          <span className="absolute -left-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-white shadow-xs">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
      </button>
    </div>
  );
};
