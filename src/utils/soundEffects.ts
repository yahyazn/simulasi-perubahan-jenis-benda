import { MatterStateId, PhaseChangeId } from '../types/science';

type TetesSoundMood = 'happy' | 'curious' | 'cold' | 'hot';

export type PhaseStageKind = 0 | 1 | 2;

interface AmbienceState {
  stationId: PhaseChangeId;
  ratio: number;
  stage: PhaseStageKind;
}

class SoundEffectsEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private ambienceTimer: number | null = null;
  private ambienceState: AmbienceState | null = null;
  private lastTickAt = 0;
  private tickCounter = 0;
  private unlockBound = false;
  public enabled = true;

  constructor() {
    if (typeof window !== 'undefined' && !this.unlockBound) {
      this.unlockBound = true;
      const unlock = () => {
        if (this.enabled) {
          this.ensureContext();
        }
      };
      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    }
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 1.5);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private playTone(
    ctx: AudioContext,
    options: {
      type?: OscillatorType;
      startFreq: number;
      endFreq?: number;
      gain: number;
      duration: number;
      delay?: number;
      attack?: number;
    },
  ) {
    const now = ctx.currentTime + (options.delay ?? 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = options.type ?? 'sine';
    osc.frequency.setValueAtTime(Math.max(40, options.startFreq), now);
    if (options.endFreq && options.endFreq !== options.startFreq) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, options.endFreq),
        now + options.duration,
      );
    }
    const attack = options.attack ?? 0.01;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(options.gain, now + Math.min(attack, options.duration * 0.4));
    gain.gain.exponentialRampToValueAtTime(0.0008, now + options.duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + options.duration + 0.02);
  }

  private playFilteredNoise(
    ctx: AudioContext,
    options: {
      filterType: BiquadFilterType;
      freq: number;
      q?: number;
      gain: number;
      duration: number;
      delay?: number;
    },
  ) {
    const now = ctx.currentTime + (options.delay ?? 0);
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = options.filterType;
    filter.frequency.setValueAtTime(options.freq, now);
    filter.Q.setValueAtTime(options.q ?? 1.2, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(options.gain, now + options.duration * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + options.duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    const offset = Math.random() * 0.8;
    src.start(now, offset, options.duration + 0.03);
    src.stop(now + options.duration + 0.04);
  }

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (!enabled) {
      this.stopLabAmbience();
    } else {
      this.ensureContext();
    }
  }

  public playClick() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playFilteredNoise(ctx, {
      filterType: 'bandpass',
      freq: 2400,
      q: 2.2,
      gain: 0.024,
      duration: 0.024,
    });
    this.playTone(ctx, {
      type: 'triangle',
      startFreq: 680,
      endFreq: 980,
      gain: 0.055,
      duration: 0.048,
      attack: 0.003,
    });
  }

  public playTap() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(ctx, {
      type: 'sine',
      startFreq: 520,
      endFreq: 760,
      gain: 0.065,
      duration: 0.095,
    });
  }

  public playSuccess() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(ctx, {
        type: 'triangle',
        startFreq: freq,
        gain: 0.075,
        duration: 0.24,
        delay: idx * 0.08,
      });
    });
  }

  public playBadgeUnlock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(ctx, {
        type: 'triangle',
        startFreq: freq,
        gain: 0.075,
        duration: idx === notes.length - 1 ? 0.42 : 0.22,
        delay: idx * 0.075,
      });
      if (idx >= 3) {
        this.playTone(ctx, {
          type: 'sine',
          startFreq: freq * 2,
          gain: 0.028,
          duration: 0.35,
          delay: idx * 0.075 + 0.02,
        });
      }
    });
  }

  public playHint() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(ctx, {
      type: 'sine',
      startFreq: 350,
      endFreq: 270,
      gain: 0.06,
      duration: 0.17,
    });
  }

  public playLocked() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(ctx, {
      type: 'triangle',
      startFreq: 230,
      endFreq: 185,
      gain: 0.055,
      duration: 0.08,
    });
    this.playTone(ctx, {
      type: 'triangle',
      startFreq: 190,
      endFreq: 150,
      gain: 0.05,
      duration: 0.11,
      delay: 0.09,
    });
  }

  public playThermalTick(normTemp: number, activeMatter?: MatterStateId) {
    const nowMs = performance.now();
    if (nowMs - this.lastTickAt < 75) return;
    this.lastTickAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx) return;
    const clamped = Math.max(0, Math.min(1, normTemp));

    if (activeMatter === 'padat') {
      // Crisp solid crystal/ice tick
      const freq = 580 + clamped * 320;
      this.playTone(ctx, {
        type: 'triangle',
        startFreq: freq,
        endFreq: freq * 0.88,
        gain: 0.036,
        duration: 0.042,
        attack: 0.003,
      });
    } else if (activeMatter === 'cair') {
      // Soft liquid droplet tick
      const freq = 360 + clamped * 340;
      this.playTone(ctx, {
        type: 'sine',
        startFreq: freq,
        endFreq: freq * 1.28,
        gain: 0.038,
        duration: 0.055,
        attack: 0.004,
      });
    } else if (activeMatter === 'gas') {
      // Airy vapor tick
      const freq = 640 + clamped * 440;
      this.playFilteredNoise(ctx, {
        filterType: 'bandpass',
        freq: 1400 + clamped * 800,
        q: 1.5,
        gain: 0.018,
        duration: 0.055,
      });
      this.playTone(ctx, {
        type: 'sine',
        startFreq: freq,
        endFreq: freq * 1.15,
        gain: 0.028,
        duration: 0.06,
        attack: 0.006,
      });
    } else {
      const baseFreq = 320 + clamped * 440;
      this.playTone(ctx, {
        type: clamped < 0.35 ? 'sine' : 'triangle',
        startFreq: baseFreq,
        endFreq: baseFreq * 1.12,
        gain: 0.034,
        duration: 0.045,
        attack: 0.005,
      });
    }
  }

  public playMatterState(stateId: MatterStateId) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (stateId === 'padat') {
      // Firm crystalline double-knock
      this.playTone(ctx, {
        type: 'triangle',
        startFreq: 340,
        endFreq: 250,
        gain: 0.075,
        duration: 0.095,
        attack: 0.004,
      });
      this.playTone(ctx, {
        type: 'triangle',
        startFreq: 510,
        endFreq: 380,
        gain: 0.055,
        duration: 0.09,
        delay: 0.06,
        attack: 0.004,
      });
    } else if (stateId === 'cair') {
      // Liquid droplet bloop
      this.playTone(ctx, {
        type: 'sine',
        startFreq: 390,
        endFreq: 760,
        gain: 0.075,
        duration: 0.14,
      });
      this.playTone(ctx, {
        type: 'sine',
        startFreq: 540,
        endFreq: 860,
        gain: 0.05,
        duration: 0.12,
        delay: 0.07,
      });
    } else {
      // Airy floating gas shimmer
      this.playFilteredNoise(ctx, {
        filterType: 'bandpass',
        freq: 1450,
        q: 1.5,
        gain: 0.03,
        duration: 0.28,
      });
      this.playTone(ctx, {
        type: 'sine',
        startFreq: 640,
        endFreq: 1120,
        gain: 0.05,
        duration: 0.24,
      });
    }
  }

  public playHotspotSound(hotspotId: string) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (
      hotspotId.includes('es') ||
      hotspotId.includes('kristal') ||
      hotspotId.includes('pelat') ||
      hotspotId.includes('tablet')
    ) {
      // Solid / crystal / ice object tap
      this.playTone(ctx, {
        type: 'triangle',
        startFreq: 980,
        endFreq: 720,
        gain: 0.055,
        duration: 0.09,
        attack: 0.003,
      });
      this.playTone(ctx, {
        type: 'sine',
        startFreq: 1480,
        gain: 0.035,
        duration: 0.14,
        delay: 0.03,
      });
      return;
    }

    if (hotspotId.includes('pemanas')) {
      // Warm heater hum pulse
      this.playTone(ctx, {
        type: 'triangle',
        startFreq: 180,
        endFreq: 260,
        gain: 0.06,
        duration: 0.16,
      });
      return;
    }

    if (hotspotId.includes('uap') || hotspotId.includes('gas')) {
      // Floating gas / steam puff
      this.playMatterState('gas');
      return;
    }

    if (hotspotId.includes('gelembung') || hotspotId.includes('cetakan')) {
      // Liquid water bubble / splash
      this.playMatterState('cair');
      return;
    }

    // Glass wall ping
    this.playTone(ctx, {
      type: 'sine',
      startFreq: 1180,
      endFreq: 1240,
      gain: 0.055,
      duration: 0.18,
      attack: 0.003,
    });
  }

  public playPhaseTransition(
    stationId: PhaseChangeId,
    phaseLabel: string,
    stage?: PhaseStageKind,
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const label = phaseLabel.toLowerCase();

    if (stationId === 'mencair') {
      // Padat -> Cair
      if (stage === 0 || label.includes('masih padat')) {
        // Re-hardened into solid ice block
        this.playTone(ctx, { type: 'triangle', startFreq: 660, endFreq: 420, gain: 0.06, duration: 0.11, attack: 0.003 });
        this.playTone(ctx, { type: 'sine', startFreq: 1280, gain: 0.04, duration: 0.16, delay: 0.04 });
      } else if (stage === 1 || label.includes('sedang')) {
        // Ice cracking + first melting water drop
        this.playFilteredNoise(ctx, { filterType: 'highpass', freq: 2800, gain: 0.035, duration: 0.07 });
        this.playTone(ctx, { type: 'sine', startFreq: 480, endFreq: 860, gain: 0.065, duration: 0.13, delay: 0.05 });
      } else {
        // Cair Sempurna: bright liquid ripple
        this.playMatterState('cair');
      }
      return;
    }

    if (stationId === 'membeku') {
      // Cair -> Padat
      if (stage === 0 || label.includes('masih cair')) {
        // Softened back to flowing water
        this.playMatterState('cair');
      } else if (stage === 1 || label.includes('mulai')) {
        // Cooling water crystallizing
        this.playTone(ctx, { type: 'sine', startFreq: 520, endFreq: 760, gain: 0.045, duration: 0.1 });
        this.playTone(ctx, { type: 'sine', startFreq: 1320, gain: 0.045, duration: 0.18, delay: 0.07 });
      } else {
        // Beku Padat: crisp frozen solid ice chimes + firm lock tap
        this.playTone(ctx, { type: 'triangle', startFreq: 380, endFreq: 280, gain: 0.06, duration: 0.09, attack: 0.003 });
        [1174.66, 1567.98, 2093].forEach((f, idx) => {
          this.playTone(ctx, {
            type: 'sine',
            startFreq: f,
            gain: 0.048,
            duration: 0.24,
            delay: 0.04 + idx * 0.055,
          });
        });
      }
      return;
    }

    if (stationId === 'menguap') {
      // Cair -> Gas
      if (stage === 0 || label.includes('pelan')) {
        // Calm liquid water
        this.playMatterState('cair');
      } else if (stage === 1 || label.includes('cepat')) {
        // Bubbles forming + gentle steam
        this.playTone(ctx, { type: 'sine', startFreq: 340, endFreq: 680, gain: 0.06, duration: 0.11 });
        this.playTone(ctx, { type: 'sine', startFreq: 460, endFreq: 880, gain: 0.05, duration: 0.11, delay: 0.08 });
        this.playFilteredNoise(ctx, { filterType: 'bandpass', freq: 1850, q: 1.4, gain: 0.032, duration: 0.24, delay: 0.04 });
      } else {
        // Mendidih & Menguap Hebat (Gas)
        this.playFilteredNoise(ctx, { filterType: 'bandpass', freq: 2300, q: 1.2, gain: 0.048, duration: 0.34 });
        [280, 410, 560].forEach((b, idx) => {
          this.playTone(ctx, {
            type: 'sine',
            startFreq: b,
            endFreq: b * 1.75,
            gain: 0.06,
            duration: 0.09,
            delay: idx * 0.06,
          });
        });
      }
      return;
    }

    if (stationId === 'mengembun') {
      // Gas -> Cair
      if (stage === 0 || label.includes('belum')) {
        // Warm airy gas around glass
        this.playMatterState('gas');
      } else if (stage === 1 || label.includes('mulai')) {
        // Mist turning into tiny dewdrop on glass
        this.playFilteredNoise(ctx, { filterType: 'bandpass', freq: 1200, q: 1.3, gain: 0.028, duration: 0.2 });
        this.playTone(ctx, { type: 'sine', startFreq: 840, endFreq: 1120, gain: 0.055, duration: 0.13, delay: 0.05 });
      } else {
        // Embun Mengalir Deras (Cair)
        [720, 880, 1020].forEach((d, idx) => {
          this.playTone(ctx, {
            type: 'sine',
            startFreq: d,
            endFreq: d * 1.35,
            gain: 0.055,
            duration: 0.11,
            delay: idx * 0.065,
          });
        });
      }
      return;
    }

    if (stationId === 'menyublim') {
      // Padat -> Gas
      if (stage === 0 || label.includes('lambat')) {
        // Solid camphor tablet
        this.playMatterState('padat');
      } else if (stage === 1 || label.includes('aktif')) {
        // Solid releasing fragrant gas
        this.playTone(ctx, { type: 'triangle', startFreq: 420, endFreq: 310, gain: 0.045, duration: 0.08 });
        this.playFilteredNoise(ctx, { filterType: 'bandpass', freq: 1650, q: 1.6, gain: 0.032, duration: 0.26, delay: 0.04 });
        this.playTone(ctx, { type: 'sine', startFreq: 660, endFreq: 990, gain: 0.045, duration: 0.2, delay: 0.05 });
      } else {
        // Menyublim Cepat (Gas penuh)
        this.playFilteredNoise(ctx, { filterType: 'bandpass', freq: 1850, q: 1.5, gain: 0.04, duration: 0.34 });
        [587.33, 880, 1174.66].forEach((f, idx) => {
          this.playTone(ctx, { type: 'sine', startFreq: f, gain: 0.045, duration: 0.26, delay: idx * 0.05 });
        });
      }
      return;
    }

    // mengkristal: Gas -> Padat
    if (stage === 0 || label.includes('gas')) {
      this.playMatterState('gas');
    } else if (stage === 1 || label.includes('tumbuh')) {
      this.playFilteredNoise(ctx, { filterType: 'bandpass', freq: 1400, q: 1.5, gain: 0.025, duration: 0.18 });
      [1396.91, 1760].forEach((f, idx) => {
        this.playTone(ctx, { type: 'sine', startFreq: f, gain: 0.048, duration: 0.22, delay: 0.04 + idx * 0.07 });
      });
    } else {
      // Kristal Mekar Penuh (Padat)
      this.playTone(ctx, { type: 'triangle', startFreq: 520, endFreq: 390, gain: 0.05, duration: 0.085, attack: 0.003 });
      [1567.98, 2093, 2637.02].forEach((f, idx) => {
        this.playTone(ctx, {
          type: 'sine',
          startFreq: f,
          gain: 0.045,
          duration: 0.26,
          delay: 0.04 + idx * 0.06,
        });
      });
    }
  }

  public playTetesChirp(mood: TetesSoundMood) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (mood === 'cold') {
      [0, 0.06, 0.12, 0.18].forEach((delay, idx) => {
        this.playTone(ctx, {
          type: 'sine',
          startFreq: idx % 2 === 0 ? 780 : 900,
          endFreq: idx % 2 === 0 ? 860 : 760,
          gain: 0.05,
          duration: 0.055,
          delay,
          attack: 0.005,
        });
      });
    } else if (mood === 'hot') {
      this.playFilteredNoise(ctx, {
        filterType: 'highpass',
        freq: 1800,
        gain: 0.025,
        duration: 0.16,
      });
      this.playTone(ctx, {
        type: 'triangle',
        startFreq: 520,
        endFreq: 980,
        gain: 0.065,
        duration: 0.14,
        delay: 0.03,
      });
    } else if (mood === 'curious') {
      this.playTone(ctx, { type: 'sine', startFreq: 440, endFreq: 680, gain: 0.06, duration: 0.09 });
      this.playTone(ctx, {
        type: 'sine',
        startFreq: 660,
        endFreq: 960,
        gain: 0.06,
        duration: 0.12,
        delay: 0.075,
      });
    } else {
      this.playTone(ctx, { type: 'sine', startFreq: 480, endFreq: 860, gain: 0.065, duration: 0.11 });
      this.playTone(ctx, {
        type: 'sine',
        startFreq: 860,
        endFreq: 1080,
        gain: 0.045,
        duration: 0.1,
        delay: 0.07,
      });
    }
  }

  public playTiltWhoosh() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playFilteredNoise(ctx, {
      filterType: 'bandpass',
      freq: 1350,
      q: 1.5,
      gain: 0.018,
      duration: 0.18,
    });
    this.playTone(ctx, {
      type: 'sine',
      startFreq: 460,
      endFreq: 690,
      gain: 0.035,
      duration: 0.15,
    });
  }

  public updateLabAmbience(
    stationId: PhaseChangeId,
    transitionRatio: number,
    active: boolean,
    stage: PhaseStageKind = 0,
  ) {
    if (!active || !this.enabled || typeof window === 'undefined') {
      this.stopLabAmbience();
      return;
    }

    const ratio = Math.max(0, Math.min(1, transitionRatio));
    this.ambienceState = { stationId, ratio, stage };

    if (this.ambienceTimer !== null) return;

    this.ambienceTimer = window.setInterval(() => {
      if (!this.enabled || !this.ambienceState) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      if (!this.ctx || this.ctx.state !== 'running') return;

      this.tickCounter += 1;
      this.emitAmbienceGrain(
        this.ctx,
        this.ambienceState.stationId,
        this.ambienceState.ratio,
        this.ambienceState.stage,
      );
    }, 240);
  }

  public stopLabAmbience() {
    if (this.ambienceTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.ambienceTimer);
      this.ambienceTimer = null;
    }
    this.ambienceState = null;
  }

  private emitSolidIceGrain(ctx: AudioContext, intensity = 0.6) {
    // Crisp solid ice/crystal resonance
    if (this.tickCounter % 2 === 0 || Math.random() < 0.45) {
      const freq = 1150 + Math.random() * 850;
      this.playTone(ctx, {
        type: 'triangle',
        startFreq: freq,
        endFreq: freq * 0.92,
        gain: 0.018 + intensity * 0.016,
        duration: 0.065,
        attack: 0.003,
      });
    }
    if (Math.random() < 0.35 * intensity) {
      this.playFilteredNoise(ctx, {
        filterType: 'highpass',
        freq: 3000,
        gain: 0.014 + intensity * 0.012,
        duration: 0.045,
        delay: 0.05,
      });
    }
  }

  private emitSolidBlockGrain(ctx: AudioContext, intensity = 0.5) {
    // Dry firm solid tablet pulse
    if (this.tickCounter % 2 === 0) {
      const f = 320 + Math.random() * 110;
      this.playTone(ctx, {
        type: 'triangle',
        startFreq: f,
        endFreq: f * 0.78,
        gain: 0.02 + intensity * 0.012,
        duration: 0.065,
        attack: 0.003,
      });
    }
  }

  private emitLiquidGrain(ctx: AudioContext, intensity = 0.6, lively = false) {
    // Fluid water droplet bloops & ripples
    const chance = lively ? 0.8 : 0.55;
    if (Math.random() < chance) {
      const base = lively ? 320 + Math.random() * 320 : 480 + Math.random() * 320;
      this.playTone(ctx, {
        type: 'sine',
        startFreq: base,
        endFreq: base * (1.42 + Math.random() * 0.35),
        gain: 0.024 + intensity * 0.022,
        duration: 0.085,
      });
      if (lively && Math.random() < 0.55) {
        const b2 = 380 + Math.random() * 300;
        this.playTone(ctx, {
          type: 'sine',
          startFreq: b2,
          endFreq: b2 * 1.55,
          gain: 0.02 + intensity * 0.016,
          duration: 0.075,
          delay: 0.1,
        });
      }
    }
  }

  private emitGasGrain(ctx: AudioContext, centerFreq = 1650, intensity = 0.6, bright = false) {
    // Airy floating gas wind/vapor hiss + weightless shimmer
    this.playFilteredNoise(ctx, {
      filterType: 'bandpass',
      freq: centerFreq + (Math.random() - 0.5) * 320,
      q: 1.35,
      gain: 0.015 + intensity * 0.022,
      duration: 0.25,
    });
    if (Math.random() < (bright ? 0.55 : 0.35)) {
      const notes = bright ? [659.25, 880, 1174.66, 1318.5] : [587.33, 739.99, 880];
      const pick = notes[Math.floor(Math.random() * notes.length)];
      this.playTone(ctx, {
        type: 'sine',
        startFreq: pick,
        endFreq: pick * 1.04,
        gain: 0.016 + intensity * 0.012,
        duration: 0.2,
      });
    }
  }

  private emitAmbienceGrain(
    ctx: AudioContext,
    stationId: PhaseChangeId,
    ratio: number,
    stage: PhaseStageKind,
  ) {
    const r = Math.max(0, Math.min(1, ratio));

    switch (stationId) {
      case 'mencair': {
        // Padat -> Cair
        if (stage === 0) {
          this.emitSolidIceGrain(ctx, 0.55);
        } else if (stage === 1) {
          // Melting: ice crackle + water drops
          if (this.tickCounter % 2 === 0) {
            this.emitSolidIceGrain(ctx, 0.4);
          }
          this.emitLiquidGrain(ctx, 0.4 + r * 0.4, false);
        } else {
          // Cair Sempurna: smooth flowing water ripples
          this.emitLiquidGrain(ctx, 0.65 + r * 0.35, true);
        }
        break;
      }

      case 'membeku': {
        // Cair -> Padat
        if (stage === 0) {
          this.emitLiquidGrain(ctx, 0.55, false);
        } else if (stage === 1) {
          // Cooling liquid locking into ice crystals
          if (this.tickCounter % 2 === 0) {
            this.emitLiquidGrain(ctx, 0.35, false);
          }
          this.emitSolidIceGrain(ctx, 0.65);
        } else {
          // Beku Padat: solid ice crystal resonance
          this.emitSolidIceGrain(ctx, 0.75 + r * 0.25);
        }
        break;
      }

      case 'menguap': {
        // Cair -> Gas
        if (stage === 0) {
          // Calm warm water
          this.emitLiquidGrain(ctx, 0.45, false);
        } else if (stage === 1) {
          // Rising bubbles + gentle steam hiss
          this.emitLiquidGrain(ctx, 0.7, true);
          this.emitGasGrain(ctx, 1850, 0.45, false);
        } else {
          // Mendidih & Menguap Hebat (Gas)
          this.emitLiquidGrain(ctx, 0.95, true);
          this.emitGasGrain(ctx, 2250, 0.85, false);
        }
        break;
      }

      case 'mengembun': {
        // Gas -> Cair
        if (stage === 0) {
          // Free-floating warm gas around glass
          this.emitGasGrain(ctx, 1300, 0.5, false);
        } else if (stage === 1) {
          // Cool mist condensing into water droplets on glass
          this.emitGasGrain(ctx, 1100, 0.4, false);
          this.emitLiquidGrain(ctx, 0.55, false);
        } else {
          // Embun Mengalir Deras (Cair)
          this.emitLiquidGrain(ctx, 0.8 + r * 0.2, true);
        }
        break;
      }

      case 'menyublim': {
        // Padat -> Gas
        if (stage === 0) {
          // Solid camphor block + faint scent
          this.emitSolidBlockGrain(ctx, 0.55);
          if (Math.random() < 0.35) {
            this.emitGasGrain(ctx, 1450, 0.25, true);
          }
        } else if (stage === 1) {
          // Solid shrinking into fragrant gas
          if (this.tickCounter % 3 === 0) {
            this.emitSolidBlockGrain(ctx, 0.35);
          }
          this.emitGasGrain(ctx, 1650, 0.6, true);
        } else {
          // Menyublim Cepat (Gas penuh)
          this.emitGasGrain(ctx, 1950, 0.85, true);
        }
        break;
      }

      case 'mengkristal': {
        // Gas -> Padat
        if (stage === 0) {
          // Free-floating gas inside cylinder
          this.emitGasGrain(ctx, 1450, 0.55, false);
        } else if (stage === 1) {
          // Gas freezing directly into growing frost crystals
          if (this.tickCounter % 2 === 0) {
            this.emitGasGrain(ctx, 1250, 0.35, false);
          }
          this.emitSolidIceGrain(ctx, 0.68);
        } else {
          // Kristal Mekar Penuh (Padat)
          this.emitSolidIceGrain(ctx, 0.85 + r * 0.15);
          if (Math.random() < 0.45) {
            const bell = 1760 + Math.random() * 900;
            this.playTone(ctx, {
              type: 'sine',
              startFreq: bell,
              gain: 0.018,
              duration: 0.18,
            });
          }
        }
        break;
      }
    }
  }
}

export const soundFX = new SoundEffectsEngine();
