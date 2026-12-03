/**
 * Wedding Ambient Audio Controller
 * --------------------------------
 * Mendukung 2 mode otomatis:
 * 1. File MP3 kustom (jika weddingData.music.customAudioUrl diisi)
 * 2. Melodi lembut bergaya Gending Jawa Pelog (Web Audio API) — langsung jalan tanpa file eksternal!
 */

// Frekuensi lembut terinspirasi laras Pelog Jawa (dalam Hz)
const PELOG_MELODY = [
  { note: 293.66, dur: 1.4 }, // D4
  { note: 329.63, dur: 1.0 }, // E4
  { note: 349.23, dur: 1.4 }, // F4
  { note: 440.0, dur: 1.8 },  // A4
  { note: 466.16, dur: 1.2 }, // Bb4
  { note: 440.0, dur: 1.4 },  // A4
  { note: 349.23, dur: 1.2 }, // F4
  { note: 329.63, dur: 1.6 }, // E4
  { note: 293.66, dur: 2.0 }, // D4
  { note: 261.63, dur: 1.4 }, // C4
  { note: 329.63, dur: 1.2 }, // E4
  { note: 349.23, dur: 1.8 }, // F4
  { note: 440.0, dur: 2.2 },  // A4
  { note: 349.23, dur: 1.4 }, // F4
  { note: 293.66, dur: 2.2 }, // D4
];

class WeddingAudioPlayer {
  constructor(customUrl = '') {
    this.customUrl = customUrl;
    this.audioEl = null;
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.stepIndex = 0;
    this.timerId = null;
  }

  async play() {
    if (this.isPlaying) return true;

    // Mode 1: Custom audio URL (e.g. /music/sampai-jadi-debu.mp3)
    if (this.customUrl) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(this.customUrl);
          this.audioEl.loop = true;
          this.audioEl.preload = 'auto';
          this.audioEl.volume = 0.65;
        }
        await this.audioEl.play();
        this.isPlaying = true;
        return true;
      } catch {
        // Fallback ke synthesizer lembut jika file MP3 belum ditaruh di public/music/
      }
    }

    // Mode 2: Soft Pelog Javanese ambient synthesizer
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.001;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.18, now, 0.6);

      this.isPlaying = true;
      this.scheduleNextNote();
      return true;
    } catch {
      return false;
    }
  }

  scheduleNextNote() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;

    const { note, dur } = PELOG_MELODY[this.stepIndex % PELOG_MELODY.length];
    this.stepIndex += 1;

    const now = this.ctx.currentTime;

    // Nada utama (lembut seperti gender/saron kaca)
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const harmGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(note * 2, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.32, now + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.15);

    harmGain.gain.setValueAtTime(0.0001, now);
    harmGain.gain.exponentialRampToValueAtTime(0.055, now + 0.06);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.65);

    osc.connect(noteGain);
    harmonic.connect(harmGain);
    noteGain.connect(this.masterGain);
    harmGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + dur * 1.25);
    harmonic.stop(now + dur * 0.75);

    // Gong bass lembut setiap 5 ketukan
    if (this.stepIndex % 5 === 1) {
      const gong = this.ctx.createOscillator();
      const gongGain = this.ctx.createGain();
      gong.type = 'sine';
      gong.frequency.setValueAtTime(note / 2, now);
      gongGain.gain.setValueAtTime(0.0001, now);
      gongGain.gain.exponentialRampToValueAtTime(0.24, now + 0.25);
      gongGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
      gong.connect(gongGain);
      gongGain.connect(this.masterGain);
      gong.start(now);
      gong.stop(now + 3.5);
    }

    this.timerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, dur * 920);
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.2);
    }
  }

  async toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.play();
  }

  destroy() {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export default WeddingAudioPlayer;
