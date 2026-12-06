import React from 'react';
import { ArrowRight, Flame, Snowflake } from 'lucide-react';
import { PhaseChangeId } from '../../types/science';

interface PhaseProcessVisualizerProps {
  processId: PhaseChangeId;
}

interface ProcessStoryConfig {
  fromLabel: string;
  fromDesc: string;
  heatFlow: 'menyerap' | 'melepas';
  causeTitle: string;
  causeMechanism: string;
  toLabel: string;
  toDesc: string;
  summaryNote: string;
}

const PROCESS_STORIES: Record<PhaseChangeId, ProcessStoryConfig> = {
  mencair: {
    fromLabel: '1. Wujud Awal: Padat',
    fromDesc: 'Partikel es berbaris sangat rapat dan kaku sehingga bentuknya tetap kokoh.',
    heatFlow: 'menyerap',
    causeTitle: 'Menyerap Panas (+Kalor)',
    causeMechanism: 'Energi panas masuk membuat partikel bergetar kencang hingga ikatannya lepas.',
    toLabel: '3. Hasil: Menjadi Cair',
    toDesc: 'Partikel mulai bebas bergeser dan mengalir membentuk genangan air.',
    summaryNote: 'Es menyerap panas dari udara atau pemanas → ikatan partikel terlepas → berubah jadi cair.',
  },
  membeku: {
    fromLabel: '1. Wujud Awal: Cair',
    fromDesc: 'Partikel air cukup renggang sehingga bebas bergerak dan mengalir mengikuti wadah.',
    heatFlow: 'melepas',
    causeTitle: 'Melepas Panas (-Kalor)',
    causeMechanism: 'Suhu dingin menarik panas keluar sehingga gerak partikel melambat drastis.',
    toLabel: '3. Hasil: Menjadi Padat',
    toDesc: 'Partikel saling merapat dan terkunci rapi membentuk balok es yang keras.',
    summaryNote: 'Air melepaskan panas ke ruang dingin → partikel melambat & terkunci rapat → membeku jadi es.',
  },
  menguap: {
    fromLabel: '1. Wujud Awal: Cair',
    fromDesc: 'Partikel air masih berkumpul di dalam wadah dan bergerak saling bergeseran.',
    heatFlow: 'menyerap',
    causeTitle: 'Menyerap Panas (+Kalor)',
    causeMechanism: 'Panas tinggi memberi dorongan kuat agar partikel lepas dari permukaan air.',
    toLabel: '3. Hasil: Menjadi Gas (Uap)',
    toDesc: 'Partikel melompat bebas ke udara menjadi gelembung dan awan uap ringan.',
    summaryNote: 'Air menyerap banyak panas → partikel terlepas ke udara → berubah menjadi gas uap air.',
  },
  mengembun: {
    fromLabel: '1. Wujud Awal: Gas (Uap)',
    fromDesc: 'Partikel uap air melayang bebas dan cepat di udara sekitar kita.',
    heatFlow: 'melepas',
    causeTitle: 'Melepas Panas (-Kalor)',
    causeMechanism: 'Saat menyentuh permukaan dingin, uap melepas panas dan geraknya melambat.',
    toLabel: '3. Hasil: Menjadi Cair (Embun)',
    toDesc: 'Partikel uap yang melambat saling berkumpul menjadi titik-titik air di kaca.',
    summaryNote: 'Uap air menyentuh kaca dingin → melepas panas & merapat → berubah menjadi butiran air.',
  },
  menyublim: {
    fromLabel: '1. Wujud Awal: Padat',
    fromDesc: 'Partikel kapur barus tersusun padat, namun ikatan permukaannya mudah terlepas.',
    heatFlow: 'menyerap',
    causeTitle: 'Menyerap Panas (+Kalor)',
    causeMechanism: 'Panas udara membuat partikel di permukaan langsung melompat tanpa mencair dulu.',
    toLabel: '3. Hasil: Langsung Gas',
    toDesc: 'Kapur barus mengecil dan menyebar menjadi gas harum ke seluruh ruangan.',
    summaryNote: 'Padat menyerap panas → partikel langsung melompat ke udara → jadi gas tanpa fase cair.',
  },
  mengkristal: {
    fromLabel: '1. Wujud Awal: Gas (Uap)',
    fromDesc: 'Partikel uap air bergerak bebas di udara sebelum bertemu suhu beku.',
    heatFlow: 'melepas',
    causeTitle: 'Melepas Panas Cepat (-Kalor)',
    causeMechanism: 'Dingin ekstrem membuat gas langsung membeku seketika tanpa sempat jadi cair.',
    toLabel: '3. Hasil: Langsung Padat (Kristal)',
    toDesc: 'Partikel langsung tersusun simetris membentuk jarum kristal atau bunga es.',
    summaryNote: 'Gas bertemu suhu sangat dingin → melepas panas mendadak → langsung mengunci jadi kristal padat.',
  },
};

const MacroBeforeSvg: React.FC<{ id: PhaseChangeId }> = ({ id }) => {
  switch (id) {
    case 'mencair':
      return (
        <svg viewBox="0 0 120 76" className="h-16 w-28" aria-hidden="true">
          <rect x="20" y="54" width="80" height="10" rx="5" fill="#CBD5E1" />
          <rect x="34" y="24" width="28" height="28" rx="5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <rect x="56" y="18" width="28" height="34" rx="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          {/* Tight particles inside */}
          <circle cx="44" cy="34" r="3" fill="#0369A1" />
          <circle cx="52" cy="34" r="3" fill="#0369A1" />
          <circle cx="44" cy="42" r="3" fill="#0369A1" />
          <circle cx="52" cy="42" r="3" fill="#0369A1" />
        </svg>
      );
    case 'membeku':
    case 'menguap':
      return (
        <svg viewBox="0 0 120 76" className="h-16 w-28" aria-hidden="true">
          <rect x="32" y="14" width="56" height="50" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M35 34 Q48 29 60 34 T85 34 L85 61 L35 61 Z" fill="#38BDF8" />
          <circle cx="48" cy="48" r="3.5" fill="#FFFFFF" opacity="0.85">
            <animate attributeName="cx" values="48;54;48" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="64" cy="52" r="3.5" fill="#FFFFFF" opacity="0.85">
            <animate attributeName="cx" values="64;58;64" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="74" cy="45" r="3.5" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );
    case 'mengembun':
    case 'mengkristal':
      return (
        <svg viewBox="0 0 120 76" className="h-16 w-28" aria-hidden="true">
          <g fill={id === 'mengembun' ? '#0D9488' : '#2563EB'} opacity="0.85">
            <circle cx="34" cy="24" r="5">
              <animate attributeName="cy" values="24;16;24" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="60" cy="42" r="6">
              <animate attributeName="cx" values="60;70;60" dur="1.9s" repeatCount="indefinite" />
            </circle>
            <circle cx="88" cy="22" r="5">
              <animate attributeName="cy" values="22;32;22" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle cx="42" cy="54" r="4.5">
              <animate attributeName="cx" values="42;34;42" dur="2.1s" repeatCount="indefinite" />
            </circle>
            <circle cx="82" cy="54" r="5">
              <animate attributeName="cy" values="54;44;54" dur="1.7s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>
      );
    case 'menyublim':
      return (
        <svg viewBox="0 0 120 76" className="h-16 w-28" aria-hidden="true">
          <ellipse cx="60" cy="56" rx="38" ry="8" fill="#E2E8F0" />
          <ellipse cx="47" cy="44" rx="16" ry="9" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
          <ellipse cx="72" cy="46" rx="15" ry="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
          <ellipse cx="59" cy="36" rx="14" ry="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
        </svg>
      );
  }
};

const MacroAfterSvg: React.FC<{ id: PhaseChangeId }> = ({ id }) => {
  switch (id) {
    case 'mencair':
      return (
        <svg viewBox="0 0 120 76" className="h-16 w-28" aria-hidden="true">
          <path d="M18 52 Q38 44 60 50 T102 52 Q104 64 60 64 Q16 64 18 52 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <rect x="48" y="36" width="16" height="14" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" opacity="0.85" />
          <circle cx="36" cy="55" r="3" fill="#FFFFFF" opacity="0.85" />
          <circle cx="76" cy="56" r="3" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );
    case 'membeku':
      return (
        <svg viewBox="0 0 120 76" className="h-16 w-28" aria-hidden="true">
          <rect x="32" y="14" width="56" height="50" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <polygon points="46,32 54,18 62,32" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          <polygon points="62,32 70,16 78,32" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="36" y="32" width="48" height="28" rx="4" fill="#7DD3FC" />
          <circle cx="48" cy="42" r="3" fill="#0C4A6E" />
          <circle cx="60" cy="42" r="3" fill="#0C4A6E" />
          <circle cx="72" cy="42" r="3" fill="#0C4A6E" />
          <circle cx="48" cy="52" r="3" fill="#0C4A6E" />
          <circle cx="60" cy="52" r="3" fill="#0C4A6E" />
          <circle cx="72" cy="52" r="3" fill="#0C4A6E" />
        </svg>
      );
    case 'menguap':
      return (
        <svg viewBox="0 0 120 76" className="h-16 w-28" aria-hidden="true">
          <rect x="34" y="36" width="52" height="30" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <rect x="37" y="48" width="46" height="15" rx="3" fill="#0EA5E9" />
          {/* Rising steam puffs */}
          <g fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5">
            <circle cx="46" cy="24" r="7">
              <animate attributeName="cy" values="30;14;30" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="62" cy="18" r="9">
              <animate attributeName="cy" values="26;10;26" dur="2.6s" repeatCount="indefinite" />
            </circle>
            <circle cx="76" cy="26" r="6">
              <animate attributeName="cy" values="32;16;32" dur="2s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>
      );
    case 'mengembun':
      return (
        <svg viewBox="0 0 120 76" className="h-16 w-28" aria-hidden="true">
          <rect x="36" y="16" width="48" height="48" rx="8" fill="#E0F7FF" stroke="#0D9488" strokeWidth="2.5" />
          <rect x="40" y="30" width="40" height="30" rx="4" fill="#99F6E4" />
          {/* Outer condensation droplets */}
          <circle cx="32" cy="30" r="4" fill="#0284C7" />
          <circle cx="31" cy="44" r="4.5" fill="#0284C7" />
          <circle cx="33" cy="56" r="3.5" fill="#0284C7" />
          <circle cx="88" cy="32" r="4" fill="#0284C7" />
          <circle cx="89" cy="48" r="4.5" fill="#0284C7" />
        </svg>
      );
    case 'menyublim':
      return (
        <svg viewBox="0 0 120 76" className="h-16 w-28" aria-hidden="true">
          <ellipse cx="60" cy="58" rx="34" ry="7" fill="#E2E8F0" />
          <ellipse cx="60" cy="53" rx="9" ry="4" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
          <g fill="#C4B5FD" stroke="#7C3AED" strokeWidth="1.2">
            <circle cx="42" cy="32" r="7">
              <animate attributeName="cy" values="38;22;38" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="62" cy="22" r="9">
              <animate attributeName="cy" values="30;14;30" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="78" cy="34" r="6">
              <animate attributeName="cy" values="40;24;40" dur="1.9s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>
      );
    case 'mengkristal':
      return (
        <svg viewBox="0 0 120 76" className="h-16 w-28" aria-hidden="true">
          <rect x="26" y="14" width="68" height="10" rx="4" fill="#334155" />
          <polygon points="36,24 44,50 52,24" fill="#BAE6FD" stroke="#2563EB" strokeWidth="1.8" />
          <polygon points="52,24 60,58 68,24" fill="#E0F2FE" stroke="#2563EB" strokeWidth="1.8" />
          <polygon points="68,24 76,48 84,24" fill="#BAE6FD" stroke="#2563EB" strokeWidth="1.8" />
        </svg>
      );
  }
};

export const PhaseProcessVisualizer: React.FC<PhaseProcessVisualizerProps> = ({ processId }) => {
  const story = PROCESS_STORIES[processId];
  const isHeat = story.heatFlow === 'menyerap';

  return (
    <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/85 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-sm font-extrabold text-slate-900 sm:text-base">
          Bagaimana Proses Ini Terjadi?
        </p>
        <span
          className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-extrabold ${
            isHeat ? 'bg-orange-100 text-orange-900' : 'bg-sky-200/80 text-sky-900'
          }`}
        >
          {isHeat ? (
            <Flame className="h-3.5 w-3.5 text-orange-600" aria-hidden="true" />
          ) : (
            <Snowflake className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
          )}
          <span>{story.causeTitle}</span>
        </span>
      </div>

      {/* 3-Step Visual Cause-and-Effect Flow */}
      <div className="mt-3.5 grid items-stretch gap-3 md:grid-cols-11">
        {/* Step 1: Initial State */}
        <div className="flex flex-col items-center justify-between rounded-2xl border border-sky-200/80 bg-white p-3.5 text-center md:col-span-4">
          <span className="text-xs font-extrabold text-sky-800">{story.fromLabel}</span>
          <div className="my-2 flex items-center justify-center">
            <MacroBeforeSvg id={processId} />
          </div>
          <p className="text-xs leading-snug text-slate-700">{story.fromDesc}</p>
        </div>

        {/* Step 2: Energy Cause Bridge */}
        <div
          className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3.5 text-center md:col-span-3 ${
            isHeat
              ? 'border-orange-300 bg-orange-50 text-orange-950'
              : 'border-sky-300 bg-sky-100/80 text-sky-950'
          }`}
        >
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full shadow-xs ${
              isHeat ? 'bg-orange-500 text-white' : 'bg-sky-600 text-white'
            }`}
          >
            {isHeat ? (
              <Flame className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Snowflake className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <p className="font-display text-xs font-extrabold sm:text-sm">2. {story.causeTitle}</p>
          <p className="text-[11px] leading-snug sm:text-xs">{story.causeMechanism}</p>
          <div className="mt-0.5 flex items-center gap-1 text-[11px] font-extrabold opacity-80">
            <span>Berubah</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
        </div>

        {/* Step 3: Resulting State */}
        <div className="flex flex-col items-center justify-between rounded-2xl border border-sky-200/80 bg-white p-3.5 text-center md:col-span-4">
          <span className="text-xs font-extrabold text-emerald-800">{story.toLabel}</span>
          <div className="my-2 flex items-center justify-center">
            <MacroAfterSvg id={processId} />
          </div>
          <p className="text-xs leading-snug text-slate-700">{story.toDesc}</p>
        </div>
      </div>

      {/* Concise Visual Takeaway */}
      <p className="mt-3 rounded-xl bg-white/90 px-3.5 py-2 text-xs font-bold text-slate-800 sm:text-sm">
        Alur Singkat: <span className="text-sky-900">{story.summaryNote}</span>
      </p>
    </div>
  );
};
