import { TrackSynthRecipe } from '../data/portfolioData';

const semitoneToHz = (rootHz: number, semitones: number): number =>
  rootHz * Math.pow(2, semitones / 12);

/**
 * Lightweight Web Audio API groove synthesizer for built-in portfolio loops.
 * Generates warm polyphonic chords, basslines, subtle percussion, and exposes
 * an AnalyserNode for real-time frequency bars without relying on fragile URLs.
 */
export class SynthAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private schedulerTimer: number | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private isPlaying = false;
  private recipe: TrackSynthRecipe | null = null;
  private stepIndex = 0;
  private volume = 0.72;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.78;
      this.masterGain.gain.value = this.muted ? 0 : this.volume * 0.45;
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      // Pre-generate 0.5s soft white noise buffer for snare/hi-hat hits.
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.5);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  public setVolume(vol: number, muted: boolean): void {
    this.volume = Math.min(1, Math.max(0, vol));
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      const target = this.muted ? 0 : this.volume * 0.45;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.04);
    }
  }

  public getFrequencyData(targetArray: Uint8Array<ArrayBuffer>): boolean {
    if (!this.analyser || !this.isPlaying) return false;
    this.analyser.getByteFrequencyData(targetArray);
    return true;
  }

  public start(recipe: TrackSynthRecipe, resetStep = false): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    this.recipe = recipe;
    if (resetStep) {
      this.stepIndex = 0;
    }

    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    this.isPlaying = true;
    const eighthNoteMs = (60 / recipe.bpm / 2) * 1000;

    // Fire the first beat immediately for snappy tactile response.
    this.triggerStep();
    this.schedulerTimer = window.setInterval(() => {
      this.triggerStep();
    }, eighthNoteMs);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
  }

  public seekBySeconds(seconds: number, bpm: number): void {
    const eighthDuration = 60 / bpm / 2;
    this.stepIndex = Math.max(0, Math.floor(seconds / eighthDuration)) % 32;
  }

  private triggerStep(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    const recipe = this.recipe;
    if (!ctx || !master || !recipe || !this.isPlaying) return;

    const now = ctx.currentTime;
    const step = this.stepIndex % 32; // 4 bars of 8 eighth notes
    const barIndex = Math.floor(step / 8);
    const beatInBar = step % 8;
    const chordDuration = (60 / recipe.bpm) * 4;

    // Play warm chord pad on beat 1 of each bar.
    if (beatInBar === 0) {
      const chord = recipe.chords[barIndex % recipe.chords.length];
      chord.forEach((semi, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const env = ctx.createGain();
        osc.type = recipe.waveform;
        osc.frequency.setValueAtTime(semitoneToHz(recipe.keyRootHz, semi), now);
        // Subtle chorus detune for analog warmth.
        osc.detune.setValueAtTime((idx - 1.5) * 4, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(recipe.filterCutoffHz, now);
        filter.frequency.exponentialRampToValueAtTime(
          Math.max(240, recipe.filterCutoffHz * 0.48),
          now + chordDuration
        );

        const peak = 0.085 / Math.max(1, chord.length * 0.65);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(peak, now + 0.06);
        env.gain.exponentialRampToValueAtTime(0.0001, now + chordDuration * 0.96);

        osc.connect(filter);
        filter.connect(env);
        env.connect(master);
        osc.start(now);
        osc.stop(now + chordDuration);
      });

      // Sparse top piano motif for orchestral Ye vibe.
      if (recipe.drumStyle === 'orchestral') {
        this.playPianoPing(semitoneToHz(recipe.keyRootHz, 12 + (barIndex === 1 ? 3 : 0)), now, 1.3);
      }
    }

    // Gentle melodic accent on off-beat for atmospheric sparkle.
    if (beatInBar === 4 && recipe.drumStyle === 'orchestral') {
      const offset = barIndex % 2 === 0 ? 15 : 19;
      this.playPianoPing(semitoneToHz(recipe.keyRootHz, offset), now, 0.9);
    }

    // Sub/bassline pulse.
    if (beatInBar === 0 || (recipe.drumStyle === 'anthem' && beatInBar === 3) || (recipe.drumStyle === 'minimal' && beatInBar === 6)) {
      const bassSemi = recipe.bassPattern[barIndex % recipe.bassPattern.length];
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = recipe.drumStyle === 'minimal' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(semitoneToHz(recipe.keyRootHz, bassSemi), now);
      const len = beatInBar === 0 ? (60 / recipe.bpm) * 1.8 : 0.32;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(recipe.drumStyle === 'minimal' ? 0.28 : 0.22, now + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, now + len);
      osc.connect(env);
      env.connect(master);
      osc.start(now);
      osc.stop(now + len + 0.05);
    }

    // Drum pattern per style.
    const kickHits =
      recipe.drumStyle === 'anthem'
        ? [0, 3, 4]
        : recipe.drumStyle === 'boom-bap'
        ? [0, 3, 5]
        : recipe.drumStyle === 'minimal'
        ? [0, 2, 6]
        : [0, 5];

    if (kickHits.includes(beatInBar)) {
      this.playKick(now, recipe.drumStyle === 'lofi' ? 0.24 : 0.32);
    }

    if (beatInBar === 2 || beatInBar === 6) {
      if (recipe.drumStyle !== 'orchestral' || barIndex % 2 === 1) {
        this.playSnare(now, recipe.drumStyle === 'lofi' ? 0.08 : 0.13);
      }
    }

    // Soft brushed hi-hat on eighth notes.
    if (recipe.drumStyle !== 'orchestral' && beatInBar % 2 === 1) {
      this.playHat(now, recipe.drumStyle === 'minimal' ? 0.06 : 0.045);
    }

    this.stepIndex += 1;
  }

  private playPianoPing(freq: number, time: number, dur: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.11, time + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + dur + 0.04);
  }

  private playKick(time: number, level: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(128, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.12);
    env.gain.setValueAtTime(level, time);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.24);
  }

  private playSnare(time: number, level: number): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1500, time);
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(level, time);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);
    src.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    src.start(time);
    src.stop(time + 0.16);
  }

  private playHat(time: number, level: number): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6500, time);
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(level, time);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
    src.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    src.start(time);
    src.stop(time + 0.06);
  }
}
