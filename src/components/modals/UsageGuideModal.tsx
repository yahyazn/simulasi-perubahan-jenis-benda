import React, { useEffect } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  FlaskConical,
  Lightbulb,
  MousePointerClick,
  X,
} from 'lucide-react';
import { soundFX } from '../../utils/soundEffects';

interface UsageGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GUIDE_STEPS: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  accentClass: string;
}[] = [
  {
    title: 'Kenali Navigasi Utama',
    description:
      'Gunakan bilah atas untuk berpindah antara Beranda, Bahan Ajar, Lab 3D, dan Capaian. Menu tiga titik (⋮) di kanan atas berisi Lencana Sains, Petunjuk Penggunaan, dan Profil Peneliti.',
    icon: Compass,
    accentClass: 'bg-sky-100 text-sky-700',
  },
  {
    title: 'Mulai dari Beranda',
    description:
      'Peta Ekspedisi menampilkan 6 stasiun perubahan wujud. Stasiun dibuka secara berurutan: selesaikan Tantangan Kilat di satu stasiun untuk membuka stasiun berikutnya.',
    icon: MousePointerClick,
    accentClass: 'bg-amber-100 text-amber-700',
  },
  {
    title: 'Pelajari Bahan Ajar',
    description:
      'Di tab Bahan Ajar, pilih wujud benda (padat, cair, gas) untuk melihat model partikel, karakteristik, dan contoh benda. Lalu pilih salah satu dari 6 proses perubahan wujud untuk membaca penjelasan ilmiah, fakta sains, miskonsepsi vs fakta, penerapan, serta tabel ringkasan.',
    icon: BookOpen,
    accentClass: 'bg-emerald-100 text-emerald-700',
  },
  {
    title: 'Praktikkan di Lab 3D',
    description:
      'Buka stasiun di Lab 3D, geser pengatur suhu, lalu amati perubahan wujud partikel. Sentuh titik informasi pada objek 3D untuk melihat petunjuk. Jika perangkat tidak mendukung tampilan 3D, media otomatis memakai tampilan 2D.',
    icon: FlaskConical,
    accentClass: 'bg-violet-100 text-violet-700',
  },
  {
    title: 'Selesaikan Tantangan Kilat',
    description:
      'Jawab pertanyaan pada Tantangan Kilat di setiap stasiun untuk menuntaskan stasiun, menambah poin, dan membuka lencana. Progres belajar tersimpan otomatis di peramban perangkatmu.',
    icon: Award,
    accentClass: 'bg-rose-100 text-rose-700',
  },
  {
    title: 'Cek Capaian & Lencana',
    description:
      'Buka tab Capaian untuk melihat tujuan pembelajaran yang ingin dicapai. Buka menu tiga titik → Lencana Sains untuk melihat koleksi lencana dan total poin yang sudah dikumpulkan.',
    icon: Lightbulb,
    accentClass: 'bg-cyan-100 text-cyan-700',
  },
];

export const UsageGuideModal: React.FC<UsageGuideModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="usage-guide-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-sky-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Band */}
        <div className="relative flex items-center justify-between gap-4 border-b border-sky-100 bg-gradient-to-r from-sky-50 via-white to-amber-50/80 px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-sm">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="usage-guide-modal-title"
                className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl"
              >
                Petunjuk Penggunaan Media
              </h2>
              <p className="text-xs font-bold text-sky-700 sm:text-sm">
                ADVEN MATTER · Ekspedisi Wujud Benda
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
            aria-label="Tutup jendela petunjuk penggunaan"
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Steps */}
        <div className="space-y-4 p-5 sm:p-7">
          <p className="rounded-2xl bg-sky-50 px-4 py-3 text-xs font-semibold leading-relaxed text-sky-900 sm:text-sm">
            Ikuti langkah-langkah berikut agar kamu dapat menjelajahi seluruh materi dan simulasi
            perubahan wujud benda dengan mudah.
          </p>

          <ol className="space-y-3">
            {GUIDE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-sky-100 bg-white p-3.5 shadow-xs sm:p-4"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${step.accentClass}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-extrabold text-slate-900 sm:text-base">
                      <span className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-600 align-middle text-[11px] font-extrabold text-white">
                        {idx + 1}
                      </span>
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/75 px-4 py-3.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
            <span>
              <strong className="font-extrabold">Tips:</strong> aktifkan suara perangkat untuk
              mendengar efek suara, gunakan peramban modern, dan selesaikan stasiun secara
              berurutan. Progres belajar tersimpan otomatis di peramban yang sama.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
