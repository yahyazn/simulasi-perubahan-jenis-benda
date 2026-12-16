import React, { useEffect, useRef, useState } from 'react';
import { Award, BookOpen, MoreVertical, User } from 'lucide-react';
import { AppView } from '../../types/science';
import { soundFX } from '../../utils/soundEffects';

interface TopNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenBadges: () => void;
  onOpenUsageGuide: () => void;
  onOpenDeveloperProfile: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Bahan Ajar' },
  { id: 'lab', label: 'Lab 3D' },
  { id: 'capaian', label: 'Capaian' },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeView,
  onNavigate,
  onOpenBadges,
  onOpenUsageGuide,
  onOpenDeveloperProfile,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-sky-200/70 bg-white/94">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onNavigate('beranda');
          }}
          className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
        >
          ADVEN MATTER
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onNavigate(item.id);
                }}
                className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 ${
                  isActive ? 'text-sky-700' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-sky-600" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Three-dots menu (Lencana Sains, Petunjuk Penggunaan & Profil Peneliti) */}
        <div ref={menuRef} className="relative flex items-center shrink-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setMenuOpen((prev) => !prev);
            }}
            aria-label="Menu lainnya"
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-800 shadow-xs transition-colors hover:bg-sky-100 hover:text-sky-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <MoreVertical className="h-5 w-5" aria-hidden="true" />
          </button>

          {menuOpen && (
            <div
              role="menu"
              aria-label="Menu lencana, petunjuk penggunaan, dan profil peneliti"
              className="absolute right-0 top-full z-50 mt-2 w-56 origin-top-right rounded-2xl border border-sky-200 bg-white p-1.5 shadow-xl"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  soundFX.playClick();
                  setMenuOpen(false);
                  onOpenBadges();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-bold text-slate-800 transition-colors hover:bg-sky-50 hover:text-sky-800"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>Lencana Sains</span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  soundFX.playClick();
                  setMenuOpen(false);
                  onOpenDeveloperProfile();
                }}
                className="mt-0.5 flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-bold text-slate-800 transition-colors hover:bg-sky-50 hover:text-sky-800"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                  <User className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>Profil Peneliti</span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  soundFX.playClick();
                  setMenuOpen(false);
                  onOpenUsageGuide();
                }}
                className="mt-0.5 flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-bold text-slate-800 transition-colors hover:bg-sky-50 hover:text-sky-800"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>Petunjuk Penggunaan</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile compact nav row (only on < md screens) */}
      <nav
        className="flex items-center justify-around border-t border-sky-100 bg-sky-50/70 px-2 py-1.5 md:hidden"
        aria-label="Navigasi seluler"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundFX.playClick();
                onNavigate(item.id);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                isActive ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
