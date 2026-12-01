/* ==========================================================================
   POSTYZX // AUDIO ENGINE, REAL WEB AUDIO FFT & PROCEDURAL SFX
   Track: "ENJOY THE SILENCE" - DEPECHE MODE (MYSTIC FALLS VAMPIRE EDITION)
   Real AnalyserNode FFT Spectrum + Scrubbable Seek + Guaranteed 1-Click Toggle
   ========================================================================== */

class PublicCyberAudio {
  constructor() {
    this.audioCtx = null;
    this.masterGain = null;
    this.analyser = null;
    this.mediaSource = null;
    this.freqData = null;
    this.fftConnected = false;

    this.trackTitle = "Enjoy The Silence";
    this.trackArtist = "Depeche Mode";
    this.audioSrc = "enjoy-the-silence.mp3";
    this.audioElement = null;
    this.hasAudioFile = true;

    // Skip Intro Preference (Skips straight to 33.2s vocal drop)
    this.skipIntro = true;
    this.introOffset = 33.2;

    this.isMuted = false;
    this.isPlaying = false;
    this.lastToggleTime = 0;
    this.unlocked = false;

    this.initAudioElement();
    this.init();
  }

  initAudioElement() {
    try {
      this.audioElement = document.getElementById('bgm-audio') || new Audio(this.audioSrc);
      this.audioElement.loop = true;
      this.audioElement.volume = 0.75;
      this.audioElement.preload = 'metadata';

      const primeOffset = () => {
        if (this.skipIntro && (this.audioElement.currentTime < 1.0 || isNaN(this.audioElement.currentTime))) {
          try { this.audioElement.currentTime = this.introOffset; } catch (e) { }
        }
        this.emitProgress();
      };

      if (this.audioElement.readyState >= 1) {
        primeOffset();
      } else {
        this.audioElement.addEventListener('loadedmetadata', primeOffset, { once: true });
        this.audioElement.addEventListener('canplay', primeOffset, { once: true });
      }

      this.audioElement.addEventListener('play', () => {
        if (!this.audioElement.muted && this.audioElement.volume > 0) {
          this.isPlaying = true;
          this.isMuted = false;
          if (window.updateAudioVisuals) window.updateAudioVisuals(true);
        }
      });

      this.audioElement.addEventListener('playing', () => {
        if (!this.audioElement.muted && this.audioElement.volume > 0) {
          this.isPlaying = true;
          this.isMuted = false;
          if (window.updateAudioVisuals) window.updateAudioVisuals(true);
        }
      });

      this.audioElement.addEventListener('pause', () => {
        this.isPlaying = false;
        if (window.updateAudioVisuals) window.updateAudioVisuals(false);
        if (window.nocturneMist) window.nocturneMist.setAudioEnergy(0);
      });

      this.audioElement.addEventListener('timeupdate', () => this.emitProgress());
      this.audioElement.addEventListener('error', (e) => {
        console.warn("Native audio error:", e);
      });
    } catch (e) {
      this.hasAudioFile = false;
    }
  }

  emitProgress() {
    if (!this.audioElement) return;
    const fill = document.getElementById('capsule-progress-fill');
    if (fill && this.audioElement.duration > 0) {
      const pct = Math.min(100, (this.audioElement.currentTime / this.audioElement.duration) * 100);
      fill.style.width = `${pct.toFixed(2)}%`;
    }
  }

  init() {
    this.bindTouchSounds();
    this.setupAutoplayDefault();
  }

  ensureAudioContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.setValueAtTime(0.55, this.audioCtx.currentTime);
      this.masterGain.connect(this.audioCtx.destination);
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => { });
    }
    this.connectAnalyser();
  }

  connectAnalyser() {
    if (this.fftConnected || !this.audioCtx || !this.audioElement) return;
    if (window.location.protocol === 'file:') return;
    try {
      this.mediaSource = this.audioCtx.createMediaElementSource(this.audioElement);
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.78;
      this.mediaSource.connect(this.analyser);
      this.analyser.connect(this.audioCtx.destination);
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);
      this.fftConnected = true;
    } catch (e) {
      this.fftConnected = false;
    }
  }

  getFrequencyData() {
    if (this.analyser && this.freqData && this.isPlaying) {
      this.analyser.getByteFrequencyData(this.freqData);
      return this.freqData;
    }
    return null;
  }

  setupAutoplayDefault() {
    this.isMuted = false;
    try { localStorage.removeItem('postyzx_audio_muted'); } catch (e) { }

    if (this.audioElement) {
      this.audioElement.volume = 0.75;
      if (this.skipIntro && (this.audioElement.currentTime < 1.0 || isNaN(this.audioElement.currentTime))) {
        try { this.audioElement.currentTime = this.introOffset; } catch (e) { }
      }
    }

    this.play(true);
    this.armImmediateGestureUnlock();
  }

  armImmediateGestureUnlock() {
    if (this.unlocked) return;

    const unlockEvents = [
      'pointerdown', 'mousedown', 'touchstart', 'touchend', 'click', 'keydown'
    ];

    const unlockHandler = (e) => {
      // Do not fight explicit audio toggle clicks
      if (e && e.target && e.target.closest('#audio-toggle-btn, #capsule-play-btn')) return;
      this.unlocked = true;
      this.unmuteAndPlay();

      unlockEvents.forEach(evt => {
        window.removeEventListener(evt, unlockHandler, { capture: true });
        document.removeEventListener(evt, unlockHandler, { capture: true });
      });
    };

    unlockEvents.forEach(evt => {
      window.addEventListener(evt, unlockHandler, { capture: true, passive: true });
      document.addEventListener(evt, unlockHandler, { capture: true, passive: true });
    });
  }

  /* ---------------- Guaranteed 1-Click Toggle (+ alias toggle()) ---------------- */
  toggle() {
    this.toggleBGM();
  }

  toggleBGM() {
    const now = Date.now();
    if (now - this.lastToggleTime < 200) return;
    this.lastToggleTime = now;

    const isActuallyAudible = (
      this.audioElement &&
      !this.audioElement.paused &&
      !this.audioElement.muted &&
      this.audioElement.volume > 0 &&
      this.audioElement.currentTime > 0
    );

    if (isActuallyAudible) {
      this.stop();
      this.isMuted = true;
      try { localStorage.setItem('postyzx_audio_muted', 'true'); } catch (e) { }
      if (window.showToast) window.showToast('🔇 AUDIO MUTED');
    } else {
      this.unlocked = true;
      this.unmuteAndPlay();
      if (window.showToast) window.showToast('🎵 ENJOY THE SILENCE • DEPECHE MODE');
    }
  }

  unmuteAndPlay() {
    this.ensureAudioContext();
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => { });
    }

    this.isMuted = false;
    try { localStorage.removeItem('postyzx_audio_muted'); } catch (e) { }

    if (this.audioElement) {
      this.audioElement.muted = false;
      this.audioElement.volume = 0.75;

      if (this.skipIntro && (this.audioElement.currentTime < 1.0 || isNaN(this.audioElement.currentTime))) {
        try { this.audioElement.currentTime = this.introOffset; } catch (e) { }
      }

      const p = this.audioElement.play();
      if (p !== undefined) {
        p.then(() => {
          this.isPlaying = true;
          this.isMuted = false;
          if (window.updateAudioVisuals) window.updateAudioVisuals(true);
        }).catch(() => {
          this.audioElement.muted = true;
          this.audioElement.play().catch(() => { });
          this.isPlaying = false;
          if (window.updateAudioVisuals) window.updateAudioVisuals(false, 'ENJOY THE SILENCE [TAP 🔊]');
        });
      } else {
        this.isPlaying = true;
        this.isMuted = false;
        if (window.updateAudioVisuals) window.updateAudioVisuals(true);
      }
    }
  }

  play(updateUI = true) {
    this.ensureAudioContext();
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => { });
    }
    this.isMuted = false;

    if (this.audioElement) {
      this.audioElement.muted = false;
      this.audioElement.volume = 0.75;

      if (this.skipIntro && (this.audioElement.currentTime < 1.0 || isNaN(this.audioElement.currentTime))) {
        try { this.audioElement.currentTime = this.introOffset; } catch (e) { }
      }

      const p = this.audioElement.play();
      if (p !== undefined) {
        p.then(() => {
          this.isPlaying = true;
          this.isMuted = false;
          if (updateUI && window.updateAudioVisuals) window.updateAudioVisuals(true);
        }).catch(() => {
          this.audioElement.muted = true;
          this.audioElement.play().catch(() => { });
          this.isPlaying = false;
          if (updateUI && window.updateAudioVisuals) {
            window.updateAudioVisuals(false, 'ENJOY THE SILENCE [TAP 🔊]');
          }
          this.armImmediateGestureUnlock();
        });
        return p;
      } else {
        this.isPlaying = true;
        if (updateUI && window.updateAudioVisuals) window.updateAudioVisuals(true);
      }
    }
    return null;
  }

  stop() {
    this.isPlaying = false;
    this.isMuted = true;
    if (this.audioElement) {
      try { this.audioElement.pause(); } catch (e) { }
    }
    if (window.updateAudioVisuals) window.updateAudioVisuals(false);
    if (window.nocturneMist) window.nocturneMist.setAudioEnergy(0);
  }

  seekPercent(pct) {
    if (this.audioElement && this.audioElement.duration > 0) {
      const clamped = Math.max(0, Math.min(1, pct));
      this.audioElement.currentTime = clamped * this.audioElement.duration;
      this.emitProgress();
      if (!this.isPlaying) this.unmuteAndPlay();
    }
  }

  /* ---------------- Intro & Playback Position Seekers ---------------- */
  seekToVocals() {
    this.skipIntro = true;
    if (this.audioElement && this.hasAudioFile) {
      this.audioElement.currentTime = this.introOffset;
      this.unmuteAndPlay();
      if (window.showToast) window.showToast('⚡ JUMPED TO VOCALS (0:34) — "WORDS LIKE VIOLENCE"');
    }
  }

  seekToRiff() {
    if (this.audioElement && this.hasAudioFile) {
      this.audioElement.currentTime = 17.0;
      this.unmuteAndPlay();
      if (window.showToast) window.showToast('🎸 JUMPED TO ICONIC SYNTH RIFF (0:17)');
    }
  }

  seekToStart() {
    this.skipIntro = false;
    if (this.audioElement && this.hasAudioFile) {
      this.audioElement.currentTime = 0;
      this.unmuteAndPlay();
      if (window.showToast) window.showToast('⏪ PLAYING FROM START (0:00)');
    }
  }

  /* ---------------- Procedural SFX (TVD Vampiric Feedback) ---------------- */
  playSpeedSound() {
    try {
      this.ensureAudioContext();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const now = this.audioCtx.currentTime;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.36);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.38);
    } catch (e) { }
  }

  playBiteSound() {
    try {
      this.ensureAudioContext();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const now = this.audioCtx.currentTime;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(76, now + 0.18);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch (e) { }
  }

  playHowlSound() {
    try {
      this.ensureAudioContext();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const now = this.audioCtx.currentTime;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.4);
      osc.frequency.exponentialRampToValueAtTime(310, now + 0.85);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.95);
    } catch (e) { }
  }

  playEclipseSound() {
    try {
      this.ensureAudioContext();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const now = this.audioCtx.currentTime;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(65.4, now);
      osc.frequency.exponentialRampToValueAtTime(45.0, now + 0.7);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.8);
    } catch (e) { }
  }

  playHeartbeatSound() {
    try {
      this.ensureAudioContext();
      const now = this.audioCtx.currentTime;
      const playThump = (time, freq, vol) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);
        osc.frequency.exponentialRampToValueAtTime(30, time + 0.12);
        gain.gain.setValueAtTime(vol, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(time);
        osc.stop(time + 0.15);
      };
      playThump(now, 86, 0.36);
      playThump(now + 0.16, 74, 0.32);
    } catch (e) { }
  }

  playBourbonSound() {
    try {
      this.ensureAudioContext();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const now = this.audioCtx.currentTime;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1480, now);
      osc.frequency.exponentialRampToValueAtTime(1880, now + 0.05);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) { }
  }

  playChimeSound() {
    try {
      this.ensureAudioContext();
      const now = this.audioCtx.currentTime;
      const playNote = (f1, f2, delay, vol) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f1, now + delay);
        osc.frequency.exponentialRampToValueAtTime(f2, now + delay + 0.18);
        gain.gain.setValueAtTime(vol, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.3);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now + delay);
        osc.stop(now + delay + 0.32);
      };
      playNote(880, 1320, 0, 0.14);
      playNote(1320, 1760, 0.06, 0.07);
    } catch (e) { }
  }

  playClickSound() {
    try {
      this.ensureAudioContext();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const now = this.audioCtx.currentTime;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.04);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch (e) { }
  }

  playGlitchSound() {
    try {
      this.ensureAudioContext();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const now = this.audioCtx.currentTime;
      osc.type = 'square';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.setValueAtTime(640, now + 0.03);
      osc.frequency.setValueAtTime(160, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.11);
    } catch (e) { }
  }

  bindTouchSounds() {
    document.addEventListener('click', (e) => {
      if (e.target.closest('button, .bento-card, .meta-capsule, .tvd-upper-quote-card, #scene-moon, .portrait-medallion')) {
        this.playClickSound();
      }
    }, { passive: true });
  }
}

window.cyberAudio = new PublicCyberAudio();
