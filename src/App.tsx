import { useState, useEffect } from 'react';
import { PhysicsBackdrop } from './components/common/PhysicsBackdrop';
import { TetesMascot } from './components/common/TetesMascot';
import { TopNav } from './components/common/TopNav';
import { BadgesModal } from './components/modals/BadgesModal';
import { DeveloperProfileModal } from './components/modals/DeveloperProfileModal';
import { UsageGuideModal } from './components/modals/UsageGuideModal';
import { ExpeditionMapView } from './components/views/ExpeditionMapView';
import { InteractiveMaterialsView } from './components/views/InteractiveMaterialsView';
import { LearningGoalsView } from './components/views/LearningGoalsView';
import { SimulationLabView } from './components/views/SimulationLabView';
import { getNextUnlockedStationId, isStationUnlocked } from './data/phaseChanges';
import { AppView, PhaseChangeId } from './types/science';

const STORAGE_KEY = 'ekspedisi_wujud_benda_progress_v1';

interface SavedProgress {
  completedStations: PhaseChangeId[];
  totalPoints: number;
}

function loadProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedStations: [], totalPoints: 0 };
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      completedStations: Array.isArray(parsed.completedStations) ? parsed.completedStations : [],
      totalPoints: typeof parsed.totalPoints === 'number' ? parsed.totalPoints : 0,
    };
  } catch {
    return { completedStations: [], totalPoints: 0 };
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('beranda');
  const [activeStationId, setActiveStationId] = useState<PhaseChangeId>('mencair');
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const handleEnterStation = (id: PhaseChangeId) => {
    const targetId = isStationUnlocked(id, progress.completedStations)
      ? id
      : getNextUnlockedStationId(progress.completedStations);
    setActiveStationId(targetId);
    setActiveView('lab');
  };

  const handleCompleteStation = (id: PhaseChangeId) => {
    setProgress((prev) => {
      if (prev.completedStations.includes(id)) return prev;
      return {
        ...prev,
        completedStations: [...prev.completedStations, id],
        totalPoints: prev.totalPoints + 50,
      };
    });
  };

  return (
    <div className="lab-sky-base relative min-h-screen text-slate-900">
      {activeView !== 'lab' && <PhysicsBackdrop />}

      <TopNav
        activeView={activeView}
        onNavigate={(view) => setActiveView(view)}
        onOpenBadges={() => setBadgesOpen(true)}
        onOpenUsageGuide={() => setGuideOpen(true)}
        onOpenDeveloperProfile={() => setProfileOpen(true)}
      />

      {activeView === 'beranda' && (
        <ExpeditionMapView
          completedStations={progress.completedStations}
          totalPoints={progress.totalPoints}
          onEnterStation={handleEnterStation}
          onNavigate={setActiveView}
          onOpenBadges={() => setBadgesOpen(true)}
        />
      )}

      {activeView === 'capaian' && <LearningGoalsView onNavigate={setActiveView} />}

      {activeView === 'materi' && (
        <InteractiveMaterialsView
          completedStations={progress.completedStations}
          onOpenLabStation={handleEnterStation}
        />
      )}

      {activeView === 'lab' && (
        <SimulationLabView
          stationId={
            isStationUnlocked(activeStationId, progress.completedStations)
              ? activeStationId
              : getNextUnlockedStationId(progress.completedStations)
          }
          completedStations={progress.completedStations}
          onChangeStation={(id) => {
            if (isStationUnlocked(id, progress.completedStations)) {
              setActiveStationId(id);
            }
          }}
          onCompleteStation={handleCompleteStation}
        />
      )}

      {/* Floating Tetes Mascot on non-lab pages (Lab uses inline Tetes inside its dedicated panel) */}
      {activeView !== 'lab' && !badgesOpen && !profileOpen && !guideOpen && (
        <TetesMascot activeView={activeView} variant="floating" />
      )}

      <BadgesModal
        isOpen={badgesOpen}
        completedStations={progress.completedStations}
        totalPoints={progress.totalPoints}
        onClose={() => setBadgesOpen(false)}
        onSelectStation={handleEnterStation}
      />

      <DeveloperProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
      />

      <UsageGuideModal isOpen={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
