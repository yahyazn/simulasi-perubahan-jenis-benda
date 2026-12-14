import React, { useEffect, useRef, useState } from 'react';
import {
  RotateCcw,
  Volume2,
  VolumeX,
  Trophy,
  Box,
  Layers,
  X,
  Flame,
  Snowflake,
  Sun,
  Lock,
} from 'lucide-react';
import {
  PHASE_CHANGE_STATIONS,
  STATION_MAP,
  getPreviousStation,
  isStationUnlocked,
} from '../../data/phaseChanges';
import { MatterStateId, PhaseChangeId } from '../../types/science';
import { PhaseStageKind, soundFX } from '../../utils/soundEffects';
import { CuteCardSticker } from '../common/CuteCardSticker';
import { TetesMascot } from '../common/TetesMascot';
import { LabCanvas3D } from '../lab3d/LabCanvas3D';
import { LabFallback2D } from '../lab3d/LabFallback2D';
import { MiniQuestOverlay } from '../lab3d/MiniQuestOverlay';
import { probeWebgl2Support } from '../lab3d/webglSupport';

interface SimulationLabViewProps {
  stationId: PhaseChangeId;
  completedStations: PhaseChangeId[];
  onChangeStation: (id: PhaseChangeId) => void;
  onCompleteStation: (id: PhaseChangeId) => void;
}

const STATE_LABEL: Record<string, string> = {
  padat: 'Padat',
  cair: 'Cair',
  gas: 'Gas',
};

export const SimulationLabView: React.FC<SimulationLabViewProps> = ({
  stationId,
  completedStations,
  onChangeStation,
  onCompleteStation,
}) => {
  const station = STATION_MAP[stationId];
  const [temperature, setTemperature] = useState<number>(station.defaultTemp);
  const [webglSupported] = useState<boolean>(() => probeWebgl2Support().supported);
  const [use2DFallback, setUse2DFallback] = useState<boolean>(() => !webglSupported);
  const [soundEnabled, setSoundEnabled] = useState(() => soundFX.enabled);
  const [resetSignal, setResetSignal] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [questOpen, setQuestOpen] = useState(false);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const observation = station.getStageObservation(temperature);
  const activeHotspot = station.hotspots.find((h) => h.id === activeHotspotId) || null;
  const isCompleted = completedStations.includes(station.id);
  const currentStationIndex = PHASE_CHANGE_STATIONS.findIndex((s) => s.id === station.id);
  const nextStationObj =
    currentStationIndex >= 0 && currentStationIndex < PHASE_CHANGE_STATIONS.length - 1
      ? PHASE_CHANGE_STATIONS[currentStationIndex + 1]
      : null;

  const normTemp = Math.max(
    0,
    Math.min(1, (temperature - station.minTemp) / (station.maxTemp - station.minTemp)),
  );
  const transitionRatio = station.heatFlow === 'menyerap' ? normTemp : 1 - normTemp;

  const getMatterStage = (
    id: PhaseChangeId,
    temp: number,
  ): { stage: PhaseStageKind; matter: MatterStateId } => {
    switch (id) {
      case 'mencair':
        if (temp <= 0) return { stage: 0, matter: 'padat' };
        if (temp < 22) return { stage: 1, matter: 'cair' };
        return { stage: 2, matter: 'cair' };
      case 'membeku':
        if (temp > 2) return { stage: 0, matter: 'cair' };
        if (temp > -5) return { stage: 1, matter: 'padat' };
        return { stage: 2, matter: 'padat' };
      case 'menguap':
        if (temp < 55) return { stage: 0, matter: 'cair' };
        if (temp < 95) return { stage: 1, matter: 'gas' };
        return { stage: 2, matter: 'gas' };
      case 'mengembun':
        if (temp > 15) return { stage: 0, matter: 'gas' };
        if (temp > 6) return { stage: 1, matter: 'cair' };
        return { stage: 2, matter: 'cair' };
      case 'menyublim':
        if (temp < 28) return { stage: 0, matter: 'padat' };
        if (temp < 45) return { stage: 1, matter: 'gas' };
        return { stage: 2, matter: 'gas' };
      case 'mengkristal':
        if (temp > 2) return { stage: 0, matter: 'gas' };
        if (temp > -8) return { stage: 1, matter: 'padat' };
        return { stage: 2, matter: 'padat' };
    }
  };

  const { stage: matterStage } = getMatterStage(station.id, temperature);

  const prevPhaseRef = useRef<{ stationId: PhaseChangeId; phaseLabel: string }>({
    stationId: station.id,
    phaseLabel: observation.phaseLabel,
  });

  useEffect(() => {
    soundFX.updateLabAmbience(station.id, transitionRatio, soundEnabled && !questOpen, matterStage);
  }, [station.id, transitionRatio, soundEnabled, questOpen, matterStage]);

  useEffect(() => {
    return () => {
      soundFX.stopLabAmbience();
    };
  }, []);

  useEffect(() => {
    const prev = prevPhaseRef.current;
    if (prev.stationId === station.id && prev.phaseLabel !== observation.phaseLabel) {
      soundFX.playPhaseTransition(station.id, observation.phaseLabel, matterStage);
    }
    prevPhaseRef.current = {
      stationId: station.id,
      phaseLabel: observation.phaseLabel,
    };
  }, [station.id, observation.phaseLabel, matterStage]);

  const handleStationSwitch = (nextId: PhaseChangeId) => {
    if (!isStationUnlocked(nextId, completedStations)) {
      soundFX.playLocked();
      const prev = getPreviousStation(nextId);
      const target = STATION_MAP[nextId];
      const targetOrder = PHASE_CHANGE_STATIONS.findIndex((s) => s.id === nextId) + 1;
      setLockedNotice(
        `Selesaikan Tantangan Kilat ${prev?.title ?? ''} dulu untuk membuka lencana & Stasiun ${targetOrder}. ${target.title}!`,
      );
      return;
    }
    soundFX.playClick();
    setLockedNotice(null);
    onChangeStation(nextId);
    setTemperature(STATION_MAP[nextId].defaultTemp);
    setActiveHotspotId(null);
    setQuestOpen(false);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFX.setEnabled(next);
    if (next) soundFX.playClick();
  };

  const sliderPercent = Math.round(
    ((temperature - station.minTemp) / (station.maxTemp - station.minTemp)) * 100,
  );

  const thermalZone =
    temperature <= 2
      ? {
          label: 'Suhu Dingin / Beku',
          textClass: 'text-sky-800',
          bgClass: 'bg-sky-100 border-sky-300',
          icon: <Snowflake className="h-4 w-4 text-sky-700" aria-hidden="true" />,
        }
      : temperature >= 35
        ? {
            label: 'Suhu Hangat / Panas',
            textClass: 'text-orange-900',
            bgClass: 'bg-orange-100 border-orange-300',
            icon: <Flame className="h-4 w-4 text-orange-700" aria-hidden="true" />,
          }
        : {
            label: 'Suhu Sejuk / Normal',
            textClass: 'text-slate-800',
            bgClass: 'bg-slate-100 border-slate-300',
            icon: <Sun className="h-4 w-4 text-amber-600" aria-hidden="true" />,
          };

  return (
    <main className="flex min-h-[calc(100vh-105px)] w-full flex-col bg-[#1f7ec0] lg:h-[calc(100vh-61px)] lg:flex-row lg:overflow-hidden">
      {/* Zone A: Dedicated 3D / 2D Stage with In-Stage Side Temperature Slider */}
      <section
        aria-label="Panggung Simulasi 3D"
        className="relative h-[56vh] min-h-[370px] w-full flex-1 overflow-hidden sm:h-[58vh] lg:h-full"
      >
        {use2DFallback ? (
          <LabFallback2D
            station={station}
            temperature={temperature}
            resetSignal={resetSignal}
            activeHotspotId={activeHotspotId}
            onSelectHotspot={(id) => {
              if (id) {
                soundFX.playHotspotSound(id);
              } else {
                soundFX.playClick();
              }
              setActiveHotspotId(id || null);
            }}
          />
        ) : (
          <LabCanvas3D
            station={station}
            temperature={temperature}
            resetSignal={resetSignal}
            activeHotspotId={activeHotspotId}
            onSelectHotspot={(id) => {
              if (id) {
                soundFX.playHotspotSound(id);
              } else {
                soundFX.playClick();
              }
              setActiveHotspotId(id || null);
            }}
            onWebglFallback={() => setUse2DFallback(true)}
          />
        )}

        {/* Top-Left Compact High-Contrast Status Readout */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 z-20 max-w-[calc(100%-156px)] sm:left-4 sm:top-4 sm:max-w-none">
          <div className="pointer-events-auto inline-flex max-w-full items-center gap-2 rounded-2xl border border-slate-300/90 bg-white/95 px-2.5 py-1.5 shadow-md sm:gap-3 sm:px-3.5 sm:py-2">
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold text-slate-600 sm:text-[11px]">
                Stasiun {currentStationIndex + 1}/6 · {station.title}
              </p>
              <p className="font-display truncate text-xs font-extrabold text-slate-900 sm:text-base">
                {observation.phaseLabel}
              </p>
            </div>
            <div className="h-6 w-px shrink-0 bg-slate-200 sm:h-7" aria-hidden="true" />
            <p className="font-mono-tabular shrink-0 text-sm font-extrabold text-sky-700 sm:text-xl">
              {temperature}°C
            </p>
          </div>
        </div>

        {/* Top-Right Compact Viewport Utilities */}
        <div className="absolute right-2.5 top-2.5 z-20 flex items-center gap-1.5 sm:right-4 sm:top-4 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setResetSignal((n) => n + 1);
            }}
            title="Atur ulang sudut kamera"
            className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white/95 text-xs font-extrabold text-slate-800 shadow-md hover:bg-sky-50 sm:h-10 sm:w-auto sm:px-3"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {webglSupported ? (
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setUse2DFallback((v) => !v);
              }}
              title="Ganti tampilan WebGL 3D atau 3D Ringan"
              className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-300 bg-white/95 px-2.5 text-xs font-extrabold text-slate-800 shadow-md hover:bg-sky-50 sm:h-10 sm:gap-1.5 sm:px-3"
            >
              {use2DFallback ? (
                <>
                  <Box className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span className="sm:hidden">WebGL</span>
                  <span className="hidden sm:inline">WebGL 3D</span>
                </>
              ) : (
                <>
                  <Layers className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span className="sm:hidden">Ringan</span>
                  <span className="hidden sm:inline">Mode Ringan</span>
                </>
              )}
            </button>
          ) : (
            <span
              title="Mode 3D Ringan (Canvas) aktif otomatis karena WebGL tidak aktif di browser ini"
              className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-300 bg-white/95 px-2.5 text-xs font-extrabold text-slate-700 shadow-md sm:h-10 sm:gap-1.5 sm:px-3"
            >
              <Layers className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <span className="sm:hidden">3D</span>
              <span className="hidden sm:inline">3D Ringan</span>
            </span>
          )}

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 bg-white/95 text-slate-800 shadow-md hover:bg-sky-50 sm:h-10 sm:w-10"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-500" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* In-Simulation Vertical Side Temperature Slider (always beside the 3D/2D object) */}
        <div className="pointer-events-none absolute bottom-2.5 right-2 top-14 z-20 flex items-center sm:bottom-3 sm:right-4 sm:top-16">
          <div className="pointer-events-auto flex flex-col items-center gap-1 rounded-2xl border border-slate-300/90 bg-white/95 px-1.5 py-2 shadow-lg sm:gap-1.5 sm:px-2 sm:py-2.5">
            <div className="flex flex-col items-center">
              <Flame className="h-3.5 w-3.5 text-orange-600 sm:h-4 sm:w-4" aria-hidden="true" />
              <span className="font-mono-tabular text-[10px] font-bold text-slate-600">
                {station.maxTemp}°
              </span>
            </div>

            <div className="relative flex h-28 w-7 items-center justify-center sm:h-44 sm:w-8">
              <input
                type="range"
                min={station.minTemp}
                max={station.maxTemp}
                value={temperature}
                onChange={(e) => {
                  const nextTemp = Number(e.target.value);
                  setTemperature(nextTemp);
                  const nextNorm = (nextTemp - station.minTemp) / (station.maxTemp - station.minTemp);
                  const nextMatter = getMatterStage(station.id, nextTemp).matter;
                  soundFX.playThermalTick(nextNorm, nextMatter);
                }}
                aria-label={`Pengatur suhu ${station.title}`}
                style={{
                  background: `linear-gradient(90deg, #0284C7 0%, #38BDF8 ${Math.max(15, sliderPercent * 0.5)}%, #F59E0B ${sliderPercent}%, #E2E8F0 ${sliderPercent}%)`,
                }}
                className="science-range w-28 shrink-0 -rotate-90 touch-none sm:w-44"
              />
            </div>

            <div className="flex flex-col items-center">
              <span className="font-mono-tabular text-[10px] font-bold text-slate-600">
                {station.minTemp}°
              </span>
              <Snowflake className="h-3.5 w-3.5 text-sky-600 sm:h-4 sm:w-4" aria-hidden="true" />
            </div>

            <span className="mt-0.5 rounded-lg bg-sky-50 px-1.5 py-0.5 font-mono-tabular text-[11px] font-extrabold text-sky-800 sm:text-xs">
              {temperature}°C
            </span>
          </div>
        </div>

        {/* Bottom-left subtle camera hint */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 hidden sm:block">
          <span className="rounded-xl border border-slate-300/80 bg-white/92 px-3 py-1.5 text-[11px] font-bold text-slate-700 shadow-xs">
            Geser layar untuk memutar 3D · Gulir untuk memperbesar
          </span>
        </div>

        {/* Hotspot Info Popover */}
        {activeHotspot && !questOpen && (
          <div className="pointer-events-auto absolute bottom-3 left-1/2 z-30 w-[92%] max-w-sm -translate-x-1/2 rounded-2xl border border-sky-300 bg-white p-4 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-extrabold text-sky-700">Bagian Alat Eksperimen</p>
                <h4 className="font-display text-base font-extrabold text-slate-900">
                  {activeHotspot.label}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{activeHotspot.hint}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setActiveHotspotId(null);
                }}
                aria-label="Tutup info bagian"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Zone B: Dedicated Non-Overlapping Control & Observation Panel */}
      <aside
        aria-label="Panel Kontrol Eksperimen"
        className="flex w-full shrink-0 flex-col justify-between gap-4 border-t border-sky-200 bg-white p-4 sm:p-5 lg:h-full lg:w-[400px] lg:overflow-y-auto lg:border-l lg:border-t-0 xl:w-[430px]"
      >
        <div className="space-y-4">
          {/* 1. Station Switcher (Sequential 1–6 Lock) */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-slate-600">
                Urutan Stasiun (1–6)
              </p>
              <span className="text-[11px] font-bold text-sky-700">
                {completedStations.length}/6 Lencana
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {PHASE_CHANGE_STATIONS.map((s, idx) => {
                const active = s.id === station.id;
                const done = completedStations.includes(s.id);
                const unlocked = isStationUnlocked(s.id, completedStations);
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-disabled={!unlocked}
                    onClick={() => handleStationSwitch(s.id)}
                    className={`inline-flex items-center justify-center gap-1 rounded-xl border px-1.5 py-2.5 text-[11px] font-extrabold transition-colors whitespace-nowrap sm:px-2 sm:text-xs ${
                      active
                        ? 'border-sky-700 bg-sky-600 text-white shadow-xs'
                        : unlocked
                          ? 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-300 hover:bg-sky-50'
                          : 'cursor-not-allowed border-slate-200 bg-slate-100/80 text-slate-400'
                    }`}
                  >
                    <span>
                      {idx + 1}. {s.title}
                    </span>
                    {done ? (
                      <span className={active ? 'text-amber-200' : 'text-emerald-600'}>✓</span>
                    ) : !unlocked ? (
                      <Lock className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>
            {lockedNotice && (
              <p
                role="status"
                className="mt-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] font-bold leading-snug text-amber-950"
              >
                {lockedNotice}
              </p>
            )}
          </div>

          {/* 2. Thermal Status & Quick Presets (Slider lives inside the simulation side rail) */}
          <div className="relative rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
            <div className="absolute -right-2 -top-2.5 z-10">
              <CuteCardSticker
                variant={temperature <= 2 ? 'ice' : temperature >= 35 ? 'flame' : 'droplet'}
                size="sm"
              />
            </div>
            <div className="flex items-center justify-between gap-2 pr-8">
              <div className="flex items-center gap-1.5">
                {thermalZone.icon}
                <span className="text-xs font-extrabold text-slate-800">Kondisi Suhu</span>
              </div>
              <span
                className={`rounded-lg border px-2.5 py-0.5 text-[11px] font-extrabold ${thermalZone.bgClass} ${thermalZone.textClass}`}
              >
                {thermalZone.label}
              </span>
            </div>

            <div className="mt-2.5 flex items-baseline justify-between">
              <span className="font-mono-tabular text-2xl font-extrabold text-slate-900">
                {temperature}°C
              </span>
              <span className="text-xs font-bold text-slate-600">
                Partikel: {observation.particleSpeedLabel}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {station.tempPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setTemperature(preset.temp);
                  }}
                  className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition-colors ${
                    temperature === preset.temp
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Real-Time Observation Box */}
          <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="absolute -right-2 -top-2.5 z-10">
              <CuteCardSticker variant="atom" size="sm" />
            </div>
            <div className="flex items-center justify-between pr-8 text-xs font-bold text-slate-600">
              <span>
                {STATE_LABEL[station.fromState]} → {STATE_LABEL[station.toState]}
              </span>
              <span
                className={
                  station.heatFlow === 'menyerap' ? 'text-orange-700' : 'text-sky-700'
                }
              >
                {station.heatLabel}
              </span>
            </div>
            <h3 className="font-display mt-1 text-base font-extrabold text-slate-900">
              {observation.phaseLabel}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              {observation.explanation}
            </p>
          </div>
        </div>

        {/* 4. Interactive Tetes Mascot + Tantangan Kilat CTA */}
        <div className="space-y-3 pt-1">
          <TetesMascot
            activeView="lab"
            stationId={station.id}
            temperature={temperature}
            variant="inline"
          />

          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setQuestOpen((o) => !o);
            }}
            className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold shadow-md transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-orange-500 text-white hover:bg-orange-600'
            }`}
          >
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span>
              {isCompleted
                ? `Misi ${station.title} Selesai · Ulangi`
                : `Buka Tantangan Kilat ${station.title}`}
            </span>
          </button>
        </div>
      </aside>

      {/* Mini-Quest Overlay Modal */}
      {questOpen && (
        <MiniQuestOverlay
          station={station}
          currentTemp={temperature}
          isStationCompleted={isCompleted}
          nextStation={
            nextStationObj
              ? {
                  id: nextStationObj.id,
                  title: nextStationObj.title,
                  orderNumber: currentStationIndex + 2,
                }
              : null
          }
          onAdjustTemp={(t) => setTemperature(t)}
          onCompleteStation={() => {
            setLockedNotice(null);
            onCompleteStation(station.id);
          }}
          onGoToNextStation={() => {
            if (!nextStationObj) return;
            setLockedNotice(null);
            onChangeStation(nextStationObj.id);
            setTemperature(nextStationObj.defaultTemp);
            setActiveHotspotId(null);
            setQuestOpen(false);
          }}
          onClose={() => setQuestOpen(false)}
        />
      )}
    </main>
  );
};
