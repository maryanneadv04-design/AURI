/**
 * Web Audio API synthesizer engine for AURI.
 * Produces delicate, ambient, acoustic, and lo-fi chords and arpeggios
 * with real frequency analysis for live soundwave visualization.
 */

class AuriAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private isSynthesizing: boolean = false;
  private timerId: number | null = null;
  private activeOscillators: OscillatorNode[] = [];
  private currentVolume: number = 0.7;

  private init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.currentVolume, this.ctx.currentTime);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(vol: number) {
    this.currentVolume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.linearRampToValueAtTime(this.currentVolume, this.ctx.currentTime + 0.05);
    }
  }

  public startTrackSynthesizer(frequencies: number[] = [220, 277.18, 329.63, 440]) {
    this.init();
    this.stopSynthesizer();

    if (!this.ctx || !this.masterGain) return;

    this.isSynthesizing = true;
    let step = 0;

    // Harmonious chord progressions & arpeggios tailored to delicate midnight music
    const playNote = () => {
      if (!this.isSynthesizing || !this.ctx || !this.masterGain) return;

      const baseFreq = frequencies[step % frequencies.length];
      step++;

      // Create warm harmonic chord
      const chord = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 2];
      chord.forEach((freq, idx) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        // Warm lowpass filter for gentle midnight sound
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800 + idx * 250, this.ctx.currentTime);
        filter.Q.setValueAtTime(2, this.ctx.currentTime);

        // Sine/Triangle combination for warm acoustic/ambient Rhodes vibe
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        // Delicate envelope
        const now = this.ctx.currentTime;
        const attack = 0.15;
        const decay = 1.2;
        noteGain.gain.setValueAtTime(0.001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.18 / (idx + 1), now + attack);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

        osc.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + decay);
        this.activeOscillators.push(osc);
      });

      this.timerId = window.setTimeout(playNote, 1400);
    };

    playNote();
  }

  public stopSynthesizer() {
    this.isSynthesizing = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.activeOscillators.forEach(osc => {
      try {
        osc.stop();
      } catch {
        // already stopped
      }
    });
    this.activeOscillators = [];
  }

  public getVisualizerData(): number[] {
    if (!this.analyser) {
      return Array(16).fill(12);
    }
    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    this.analyser.getByteFrequencyData(dataArray);

    // Sample 16 discrete bars for soundwave rendering
    const bars: number[] = [];
    const step = Math.floor(bufferLength / 16);
    for (let i = 0; i < 16; i++) {
      const val = dataArray[i * step] || 0;
      // map from 0-255 to min 12px - max 56px height
      bars.push(Math.max(10, Math.floor((val / 255) * 56)));
    }
    return bars;
  }
}

export const auriAudio = new AuriAudioEngine();
