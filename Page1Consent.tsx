// Web Audio API synthesized romantic music box & audio effects engine

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlayingMusic = false;
  private userMuted = false;
  private musicTimer: number | null = null;
  private noteIndex = 0;

  // Romantic music box melody notes (frequencies in Hz)
  private melodyNotes = [
    // C Major 7 / Am7 Romantic Arpeggio pattern
    261.63, 329.63, 392.00, 493.88, 523.25, 392.00, 329.63,
    220.00, 261.63, 329.63, 392.00, 440.00, 329.63, 261.63,
    174.61, 220.00, 261.63, 349.23, 392.00, 261.63, 220.00,
    196.00, 246.94, 293.66, 392.00, 493.88, 392.00, 293.66,
    523.25, 659.25, 783.99, 659.25, 523.25, 392.00, 329.63
  ];

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMusic(): boolean {
    if (this.isPlayingMusic) {
      this.stopMusic();
      return false;
    } else {
      return this.startMusic();
    }
  }

  public startMusic(): boolean {
    this.userMuted = false;
    this.initCtx();
    if (!this.ctx) return false;

    if (!this.isPlayingMusic) {
      this.isPlayingMusic = true;
      this.noteIndex = 0;
      this.playNextNote();
    } else if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  public tryAutoStart(): boolean {
    if (this.userMuted) return false;
    return this.startMusic();
  }

  public isMutedByUser(): boolean {
    return this.userMuted;
  }

  public isMusicPlaying(): boolean {
    return this.isPlayingMusic;
  }

  public stopMusic() {
    this.userMuted = true;
    this.isPlayingMusic = false;
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private playNextNote = () => {
    if (!this.isPlayingMusic || !this.ctx) return;

    const freq = this.melodyNotes[this.noteIndex % this.melodyNotes.length];
    this.playMusicBoxNote(freq, 0.9);

    this.noteIndex++;
    // Tempo ~320ms per note for soothing music box pace
    this.musicTimer = window.setTimeout(this.playNextNote, 340);
  };

  private playMusicBoxNote(freq: number, duration: number) {
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Sine with subtle triangle overtone for bell-like music box tone
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, now);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  // Sound Effect: Tap Button Pop
  public playPop() {
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.08);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.09);
  }

  // Sound Effect: Runaway button flee
  public playFleeSwoosh() {
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + 0.12);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.13);
  }

  // Sound Effect: Heart Sparkle / Selection
  public playHeartSparkle() {
    this.initCtx();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const now = this.ctx.currentTime + idx * 0.05;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.26);
    });
  }

  // Sound Effect: Victory Fanfare
  public playVictoryFanfare() {
    this.initCtx();
    if (!this.ctx) return;

    const fanfare = [
      { f: 523.25, d: 0.15, t: 0 },
      { f: 659.25, d: 0.15, t: 0.15 },
      { f: 783.99, d: 0.15, t: 0.30 },
      { f: 1046.50, d: 0.60, t: 0.45 },
    ];

    fanfare.forEach(n => {
      if (!this.ctx) return;
      const now = this.ctx.currentTime + n.t;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f, now);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.d);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + n.d + 0.05);
    });
  }
}

export const romanticAudio = new RomanticAudioEngine();
