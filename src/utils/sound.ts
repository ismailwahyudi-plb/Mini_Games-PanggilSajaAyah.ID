/**
 * Cozy Web Audio API sound & gentle background music-box chime synthesizer.
 * Zero external audio dependencies; unlocks cleanly on first user interaction.
 */

class StorybookSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private bgmTimer: number | null = null;
  private bgmStep = 0;
  private bgmPlaying = false;

  // Cheerful C-major pentatonic music box lullaby melody (Hz)
  private readonly melodyNotes: (number | null)[] = [
    523.25, null, 659.25, 587.33, 523.25, null, 392.0, null,
    440.0, 523.25, 659.25, null, 587.33, null, null, null,
    523.25, null, 783.99, 659.25, 587.33, 523.25, 440.0, null,
    392.0, 440.0, 523.25, null, 523.25, null, null, null,
  ];

  private readonly bassNotes: (number | null)[] = [
    261.63, null, null, null, 196.0, null, null, null,
    220.0, null, null, null, 196.0, null, null, null,
    261.63, null, null, null, 220.0, null, null, null,
    174.61, null, 196.0, null, 261.63, null, null, null,
  ];

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore autoplay restrictions until next gesture
      });
    }

    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (mute) {
      this.stopBackgroundChimes();
    } else {
      this.ensureContext();
      this.startBackgroundChimes();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public startBackgroundChimes(): void {
    if (this.muted || this.bgmPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.bgmPlaying = true;
    const playStep = () => {
      if (this.muted || !this.bgmPlaying || !this.ctx) return;
      if (this.ctx.state !== 'running') return;

      const idx = this.bgmStep % this.melodyNotes.length;
      const melody = this.melodyNotes[idx];
      const bass = this.bassNotes[idx];

      if (melody) {
        this.playTone(melody, 'sine', 0.032, 0.42, 0.015);
      }
      if (bass) {
        this.playTone(bass, 'triangle', 0.018, 0.55, 0.02);
      }

      this.bgmStep += 1;
    };

    this.bgmTimer = window.setInterval(playStep, 430);
  }

  public stopBackgroundChimes(): void {
    this.bgmPlaying = false;
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private playTone(
    freq: number,
    type: OscillatorType,
    volume: number,
    duration: number,
    attack = 0.01,
    delay = 0,
    slideToFreq?: number
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, now + duration * 0.8);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Soft bubbly cartoon pop for UI buttons and object taps */
  public playPop(): void {
    this.startBackgroundChimes();
    this.playTone(420, 'sine', 0.11, 0.11, 0.006, 0, 680);
  }

  /** Playful POV switch whoosh-chime */
  public playSwitchPOV(pov: 'razetta' | 'razeline'): void {
    this.startBackgroundChimes();
    if (pov === 'razetta') {
      this.playTone(523.25, 'triangle', 0.09, 0.14, 0.008, 0);
      this.playTone(659.25, 'sine', 0.09, 0.18, 0.008, 0.07);
    } else {
      this.playTone(587.33, 'sine', 0.09, 0.13, 0.008, 0);
      this.playTone(783.99, 'triangle', 0.09, 0.18, 0.008, 0.07);
    }
  }

  /** Shimmering sparkle arpeggio when discovering a clue */
  public playSparkle(): void {
    this.startBackgroundChimes();
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((freq, i) => {
      this.playTone(freq, 'sine', 0.1, 0.24, 0.008, i * 0.065);
    });
  }

  /** Playful imaginative bubble chirp when an inanimate object speaks in Razeline POV */
  public playImagination(): void {
    this.startBackgroundChimes();
    this.playTone(480, 'sine', 0.09, 0.1, 0.006, 0, 620);
    this.playTone(660, 'sine', 0.09, 0.14, 0.006, 0.09, 840);
  }

  /** Gentle, warm non-punishing wooden boop for wrong sequence or empty tap */
  public playGentleBoop(): void {
    this.startBackgroundChimes();
    this.playTone(310, 'sine', 0.09, 0.16, 0.01, 0, 235);
  }

  /** Friendly chime when calling "Panggil Saja Ayah!" */
  public playAyahHint(): void {
    this.startBackgroundChimes();
    this.playTone(523.25, 'triangle', 0.11, 0.22, 0.01, 0);
    this.playTone(659.25, 'triangle', 0.11, 0.22, 0.01, 0.11);
    this.playTone(783.99, 'sine', 0.12, 0.34, 0.01, 0.22);
  }

  /** Playful pop-open sound for lifting martabak box or opening fridge door */
  public playOpen(): void {
    this.startBackgroundChimes();
    this.playTone(280, 'triangle', 0.09, 0.16, 0.01, 0, 520);
    this.playTone(560, 'sine', 0.08, 0.2, 0.01, 0.1, 740);
  }

  /** Cheerful celebratory fanfare + high-five chime on level completion */
  public playFanfare(): void {
    this.startBackgroundChimes();
    const melody = [
      { f: 523.25, d: 0.18, t: 0.0 },
      { f: 659.25, d: 0.18, t: 0.13 },
      { f: 783.99, d: 0.18, t: 0.26 },
      { f: 1046.5, d: 0.45, t: 0.4 },
      { f: 783.99, d: 0.16, t: 0.65 },
      { f: 1046.5, d: 0.65, t: 0.8 },
    ];
    melody.forEach(({ f, d, t }) => {
      this.playTone(f, 'triangle', 0.12, d, 0.01, t);
      this.playTone(f * 0.5, 'sine', 0.06, d, 0.015, t);
    });
  }
}

export const soundEngine = new StorybookSoundEngine();
