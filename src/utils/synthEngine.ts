export interface SynthTrack {
  id: string;
  title: string;
  artist: string;
  style: string;
  durationSec: number;
  bpm: number;
  baseNotes: number[];
  waveform: OscillatorType;
  bassWaveform: OscillatorType;
  accentFrom: string;
  accentTo: string;
}

export const SYNTH_TRACKS: SynthTrack[] = [
  {
    id: 'trk-electro',
    title: 'Pulse 2026 (Hi-Res Mix)',
    artist: 'Studio Alphabette',
    style: 'Électro',
    durationSec: 165,
    bpm: 124,
    baseNotes: [220, 261.63, 329.63, 392, 329.63, 293.66, 261.63, 246.94],
    waveform: 'sawtooth',
    bassWaveform: 'triangle',
    accentFrom: '#2563eb',
    accentTo: '#4f46e5',
  },
  {
    id: 'trk-lofi',
    title: 'Pluie sur Modem 56k',
    artist: 'Nuit Claire',
    style: 'Lo-Fi',
    durationSec: 148,
    bpm: 84,
    baseNotes: [261.63, 311.13, 392, 466.16, 392, 349.23, 311.13, 293.66],
    waveform: 'sine',
    bassWaveform: 'sine',
    accentFrom: '#0d9488',
    accentTo: '#0f766e',
  },
  {
    id: 'trk-synthwave',
    title: 'Autoroute Fibre Optique',
    artist: 'Néon 1999',
    style: 'Synthwave',
    durationSec: 192,
    bpm: 112,
    baseNotes: [196, 246.94, 293.66, 392, 349.23, 293.66, 246.94, 220],
    waveform: 'square',
    bassWaveform: 'sawtooth',
    accentFrom: '#9333ea',
    accentTo: '#db2777',
  },
  {
    id: 'trk-acoustique',
    title: 'Carnet de Lycée (Unplugged)',
    artist: 'Claire & Les Cordes',
    style: 'Acoustique rétro',
    durationSec: 174,
    bpm: 96,
    baseNotes: [293.66, 369.99, 440, 587.33, 440, 369.99, 329.63, 293.66],
    waveform: 'triangle',
    bassWaveform: 'sine',
    accentFrom: '#d97706',
    accentTo: '#b45309',
  },
  {
    id: 'trk-beats90',
    title: 'Boom-Bap Cassette 98',
    artist: 'Collectif Planète',
    style: 'Beats 90s',
    durationSec: 158,
    bpm: 92,
    baseNotes: [174.61, 207.65, 261.63, 233.08, 174.61, 196, 233.08, 155.56],
    waveform: 'triangle',
    bassWaveform: 'triangle',
    accentFrom: '#dc2626',
    accentTo: '#991b1b',
  },
];

export interface EqSettings {
  bass: number; // -12 to +12 dB
  mid: number; // -12 to +12 dB
  treble: number; // -12 to +12 dB
}

class RetroSynthController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bassFilter: BiquadFilterNode | null = null;
  private midFilter: BiquadFilterNode | null = null;
  private trebleFilter: BiquadFilterNode | null = null;
  private analyser: AnalyserNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private currentTrack: SynthTrack | null = null;
  private playing = false;
  private eq: EqSettings = { bass: 0, mid: 0, treble: 0 };

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx || this.ctx.state === 'closed') {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.22;

      const bass = ctx.createBiquadFilter();
      bass.type = 'lowshelf';
      bass.frequency.value = 140;
      bass.gain.value = this.eq.bass;

      const mid = ctx.createBiquadFilter();
      mid.type = 'peaking';
      mid.frequency.value = 1000;
      mid.Q.value = 1.0;
      mid.gain.value = this.eq.mid;

      const treble = ctx.createBiquadFilter();
      treble.type = 'highshelf';
      treble.frequency.value = 4200;
      treble.gain.value = this.eq.treble;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.78;

      masterGain.connect(bass);
      bass.connect(mid);
      mid.connect(treble);
      treble.connect(analyser);
      analyser.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = masterGain;
      this.bassFilter = bass;
      this.midFilter = mid;
      this.trebleFilter = treble;
      this.analyser = analyser;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  public play(track: SynthTrack) {
    this.stop();
    this.currentTrack = track;
    this.playing = true;
    this.step = 0;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const intervalMs = Math.round((60 / track.bpm / 2) * 1000);
    this.triggerStep();
    this.timerId = window.setInterval(() => {
      if (!this.playing) return;
      this.triggerStep();
    }, intervalMs);
  }

  private triggerStep() {
    if (!this.ctx || !this.masterGain || !this.currentTrack) return;
    const now = this.ctx.currentTime;
    const track = this.currentTrack;
    const freq = track.baseNotes[this.step % track.baseNotes.length];

    // Lead voice
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = track.waveform;
    osc.frequency.setValueAtTime(freq, now);
    env.gain.setValueAtTime(0.001, now);
    env.gain.exponentialRampToValueAtTime(0.28, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.26);

    // Bass voice on even steps
    if (this.step % 2 === 0) {
      const bassOsc = this.ctx.createOscillator();
      const bassEnv = this.ctx.createGain();
      bassOsc.type = track.bassWaveform;
      bassOsc.frequency.setValueAtTime(freq / 2, now);
      bassEnv.gain.setValueAtTime(0.001, now);
      bassEnv.gain.exponentialRampToValueAtTime(0.32, now + 0.015);
      bassEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      bassOsc.connect(bassEnv);
      bassEnv.connect(this.masterGain);
      bassOsc.start(now);
      bassOsc.stop(now + 0.34);
    }

    this.step += 1;
  }

  public setEq(next: EqSettings) {
    this.eq = next;
    if (this.bassFilter) this.bassFilter.gain.value = next.bass;
    if (this.midFilter) this.midFilter.gain.value = next.mid;
    if (this.trebleFilter) this.trebleFilter.gain.value = next.treble;
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public stop() {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend().catch(() => {});
    }
  }
}

export const retroAudioEngine = new RetroSynthController();

export function stopAllRetroAudio() {
  retroAudioEngine.stop();
}
