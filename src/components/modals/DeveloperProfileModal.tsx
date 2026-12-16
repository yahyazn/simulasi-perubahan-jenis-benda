import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, IdCard, Mail, MessageSquareHeart, Sparkles, User, X } from 'lucide-react';
import { soundFX } from '../../utils/soundEffects';
import { CuteCardSticker } from '../common/CuteCardSticker';

const GMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=aangkunaifi.23027@unesa.ac.id';

interface DeveloperProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeveloperProfileModal: React.FC<DeveloperProfileModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; rz: number; active: boolean }>({
    rx: 0,
    ry: 0,
    rz: 0,
    active: false,
  });
  const [isWobbling, setIsWobbling] = useState(false);
  const photoCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateTiltFromPoint = (clientX: number, clientY: number) => {
    const el = photoCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const ny = ((clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    setTilt({
      rx: -clampedY * 12,
      ry: clampedX * 14,
      rz: clampedX * 3.5,
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, rz: 0, active: false });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dev-profile-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-sky-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Distinctive ADVEN MATTER Header Band */}
        <div className="relative flex items-center justify-between gap-4 border-b border-sky-100 bg-gradient-to-r from-sky-50 via-white to-amber-50/80 px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-sm">
              <User className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="dev-profile-modal-title"
                className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl"
              >
                Profil Peneliti
              </h2>
              <p className="text-xs font-bold text-sky-700 sm:text-sm">
                ADVEN MATTER · Perubahan Wujud Benda
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <CuteCardSticker variant="flask" size="sm" />
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onClose();
              }}
              aria-label="Tutup jendela profil peneliti"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Content Body */}
        <div className="space-y-5 p-5 sm:p-7">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-stretch">
            {/* Left Column: Interactive 3D Tilting Photo Frame */}
            <div className="flex shrink-0 flex-col items-center justify-center gap-2.5">
              <div
                ref={photoCardRef}
                onPointerEnter={(e) => updateTiltFromPoint(e.clientX, e.clientY)}
                onPointerMove={(e) => updateTiltFromPoint(e.clientX, e.clientY)}
                onPointerLeave={resetTilt}
                onTouchMove={(e) => {
                  const t = e.touches[0];
                  if (t) updateTiltFromPoint(t.clientX, t.clientY);
                }}
                onTouchEnd={resetTilt}
                onClick={() => {
                  soundFX.playTiltWhoosh();
                  resetTilt();
                  setIsWobbling(false);
                  requestAnimationFrame(() => setIsWobbling(true));
                }}
                onAnimationEnd={() => setIsWobbling(false)}
                style={{
                  transform: tilt.active
                    ? `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotateZ(${tilt.rz}deg) scale(1.035)`
                    : 'perspective(700px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1)',
                  transition: tilt.active
                    ? 'transform 90ms ease-out, box-shadow 150ms ease'
                    : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease',
                  transformStyle: 'preserve-3d',
                }}
                className={`group relative cursor-pointer select-none rounded-[26px] bg-gradient-to-br from-sky-400 via-cyan-300 to-amber-400 p-[5px] shadow-lg hover:shadow-xl ${
                  isWobbling && !tilt.active ? 'animate-photo-wobble' : ''
                }`}
                title="Sentuh atau arahkan kursor untuk memiringkan foto"
              >
                <div className="relative aspect-[3/4] w-44 overflow-hidden rounded-[21px] border-2 border-white bg-white sm:w-48">
                  {!photoFailed ? (
                    <img
                      src="/assets/aistudio/image_615b291c.png"
                      alt="Foto profil peneliti Aang Kunaifi"
                      draggable={false}
                      onError={() => setPhotoFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-sky-50 p-3 text-center">
                      <User className="h-10 w-10 text-sky-600" aria-hidden="true" />
                      <span className="text-xs font-bold text-slate-600">Aang Kunaifi</span>
                    </div>
                  )}

                  {/* Soft moving glossy sheen on touch/hover */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle at ${50 + tilt.ry * 2}% ${50 - tilt.rx * 2}%, rgba(255,255,255,0.28) 0%, transparent 60%)`,
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-700">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                <span>Sentuh foto untuk efek miring</span>
              </span>
            </div>

            {/* Right Column: Distinctive Bento Info Cards */}
            <div className="grid w-full min-w-0 flex-1 gap-3">
              {/* Name Card */}
              <div className="rounded-2xl border border-sky-200/80 bg-sky-50/65 px-4 py-3.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
                  Nama Peneliti
                </p>
                <h3 className="font-display mt-0.5 text-xl font-extrabold text-slate-900">
                  AANG KUNAIFI
                </h3>
              </div>

              {/* 2-Column Row: NIM & Program Studi */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 px-4 py-3">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    <IdCard className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                    <span>NIM</span>
                  </p>
                  <p className="font-mono-tabular mt-1 text-base font-extrabold text-slate-900">
                    23010644027
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 px-4 py-3">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    <GraduationCap className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                    <span>Program Studi</span>
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-slate-900">
                    S-2 Pendidikan Dasar
                  </p>
                </div>
              </div>

              {/* Full-Width Email Card (Guaranteed Single Line Without Clipping) */}
              <div className="rounded-2xl border border-sky-200/80 bg-white px-4 py-3.5 shadow-xs">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  <Mail className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                  <span>E-mail</span>
                </p>
                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick()}
                  className="mt-1 block text-xs font-extrabold text-sky-700 underline decoration-sky-300 underline-offset-2 hover:text-sky-900 sm:text-sm sm:whitespace-nowrap"
                >
                  aangkunaifi.23027@unesa.ac.id
                </a>
              </div>
            </div>
          </div>

          {/* Warm Amber/Terracotta Footer Note (Distinct from Blue Reference Box) */}
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/75 px-4 py-3.5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-amber-950 sm:items-center sm:text-sm">
              <MessageSquareHeart
                className="mt-0.5 h-4 w-4 shrink-0 text-orange-600 sm:mt-0"
                aria-hidden="true"
              />
              <span>
                Ada saran, masukan, atau kendala saat menjelajahi simulasi? Silakan hubungi peneliti.
              </span>
            </div>
            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFX.playClick()}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-orange-500 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-orange-600 whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kirim E-mail</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
