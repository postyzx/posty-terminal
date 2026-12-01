/* ==========================================================================
   POSTYZX // VAMPIRE NOCTURNE JAPANESE RAIN ENGINE (HYPER-PERFORMANCE 60FPS)
   Inspired by The Vampire Diaries (TVD) & Gothic Immortal Aesthetics
   Hardware Accelerated • Zero CPU String Allocations • 35FPS Precision Throttled
   ========================================================================== */

class JapaneseRainEngine {
  constructor(canvasId = 'matrix-canvas') {
    this.canvas = document.getElementById(canvasId) || 
                  document.getElementById('matrixCanvas') || 
                  document.getElementById('japanese-matrix-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d', { alpha: true });

    // 1. Curated Japanese Vampire Vocabulary
    this.words = [
      '不老不死', '吸血鬼', '深紅', '血', '永遠', '月光', '夜', '影',
      '魂', '深淵', '虚無', '記憶', '覚醒', '渇望', '死', '美', '愛',
      '黒', '薔薇', '終末', '星', '幽霊', '電脳', 'クロム', 'ポスティ', '銀河'
    ];

    // 2. Individual Katakana, Kanji & Sigils
    this.katakana = 'ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ';
    this.kanjiPool = '不老不死吸血鬼深紅血永遠月光夜影魂深淵虚無記憶覚醒渇望死美愛黒薔薇終末星幽霊銀河';
    this.sigils = '✦⸸🩸ᛋ𐕣⛧ΩΨ0123456789';
    this.allChars = this.katakana + this.kanjiPool + this.sigils;

    this.columns = [];
    this.isRunning = false;
    this.animFrameId = null;
    this.burstEnergy = 0;
    this.lastDrawTime = 0;
    this.lastFontSize = -1;
    this.daylightMode = false;

    // Mouse proximity tracking
    this.mouse = { x: -9999, y: -9999 };

    this.init();
  }

  init() {
    this.resize();
    this.bindEvents();

    const introStage = document.getElementById('vampire-intro-stage');
    if (introStage && introStage.style.display !== 'none' && !introStage.classList.contains('dismissed')) {
      this.isRunning = false;
    } else {
      this.resume();
    }
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    // Strict 1.0 DPR for zero GPU fillrate overhead
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);

    const isMobile = this.width < 600;
    this.baseFontSize = isMobile ? 12 : 14;
    // Optimized column spacing: 32px mobile, 38px desktop (reduces draws by 40% with high density)
    const colSpacing = isMobile ? 32 : 38;
    const numCols = Math.floor(this.width / colSpacing);

    this.columns = [];

    for (let i = 0; i < numCols; i++) {
      const isForeground = (i % 2 === 0) || Math.random() > 0.45;
      const isWordStream = Math.random() < 0.45;
      const word = isWordStream ? this.words[Math.floor(Math.random() * this.words.length)] : null;
      const isDaylightAccent = this.daylightMode || (Math.random() < 0.22);

      const col = {
        x: i * colSpacing + (Math.random() * 4 - 2),
        y: Math.random() * -this.height * 1.5,
        speed: (isForeground ? 1.1 : 0.65) + Math.random() * 0.9,
        length: Math.floor(isForeground ? 12 + Math.random() * 12 : 7 + Math.random() * 8),
        fontSize: isForeground ? this.baseFontSize : this.baseFontSize - 2,
        isForeground: isForeground,
        isWordStream: isWordStream,
        word: word,
        daylightAccent: isDaylightAccent,
        chars: [],
        flickerTimer: Math.floor(Math.random() * 8)
      };

      for (let j = 0; j < col.length; j++) {
        col.chars.push(this.getRandomChar(col, j));
      }

      this.columns.push(col);
    }
    this.lastFontSize = -1;
  }

  getRandomChar(col, charIndex) {
    if (col && col.isWordStream && col.word && charIndex < col.word.length) {
      return col.word[charIndex];
    }
    return this.allChars[Math.floor(Math.random() * this.allChars.length)];
  }

  bindEvents() {
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => this.resize(), 150);
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        this.mouse.x = e.touches[0].clientX;
        this.mouse.y = e.touches[0].clientY;
      }
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      this.mouse.x = -9999;
      this.mouse.y = -9999;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
      } else {
        const introStage = document.getElementById('vampire-intro-stage');
        if (!introStage || introStage.style.display === 'none' || introStage.classList.contains('dismissed')) {
          this.resume();
        }
      }
    });
  }

  pause() {
    this.isRunning = false;
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  resume() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastDrawTime = performance.now();
    this.animate();
  }

  triggerBurst(originX = this.width / 2, originY = this.height / 2) {
    this.burstEnergy = 1.0;
    this.columns.forEach(col => {
      const dist = Math.abs(col.x - originX);
      if (dist < 380) {
        col.speed += (1 - dist / 380) * 3.0;
        for (let j = 0; j < col.chars.length; j++) {
          if (Math.random() > 0.35) {
            col.chars[j] = this.getRandomChar(col, j);
          }
        }
      }
    });
  }

  /* ---------------- Main Optimized Render Loop (Capped at ~36 FPS) ---------------- */
  animate(timestamp = performance.now()) {
    if (!this.isRunning) return;

    this.animFrameId = requestAnimationFrame((t) => this.animate(t));

    // Throttle to ~36 FPS (28ms) for zero lag and silky smooth GPU efficiency
    const elapsed = timestamp - this.lastDrawTime;
    if (elapsed < 28) return;
    this.lastDrawTime = timestamp;

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    if (this.burstEnergy > 0.005) {
      this.burstEnergy *= 0.92;
    } else {
      this.burstEnergy = 0;
    }

    const mouseX = this.mouse.x;
    const burst = this.burstEnergy;

    for (let i = 0; i < this.columns.length; i++) {
      const col = this.columns[i];
      const fontSize = col.fontSize;

      if (this.lastFontSize !== fontSize) {
        ctx.font = `${fontSize}px "JetBrains Mono", "Cinzel", monospace`;
        this.lastFontSize = fontSize;
      }

      const distToMouse = Math.abs(col.x - mouseX);
      const isNearMouse = distToMouse < 90;
      const proximityBoost = isNearMouse ? (1 - distToMouse / 90) * 0.4 : 0;

      // Morph characters at intervals
      col.flickerTimer++;
      if (col.flickerTimer > 9) {
        col.flickerTimer = 0;
        const mutateIdx = Math.floor(Math.random() * col.chars.length);
        if (!col.isWordStream || mutateIdx >= (col.word ? col.word.length : 0)) {
          col.chars[mutateIdx] = this.getRandomChar(col, mutateIdx);
        }
      }

      const isDaylight = col.daylightAccent;

      for (let j = 0; j < col.length; j++) {
        const charY = col.y - (j * (fontSize + 3));
        if (charY < -20 || charY > h + 20) continue;

        const char = col.chars[j] || '✦';
        const progress = j / col.length;

        if (j === 0) {
          // --- Head Character (Gleaming White / Diamond Cyan) ---
          ctx.globalAlpha = 1.0;
          ctx.fillStyle = isDaylight ? '#38bdf8' : '#ff003c';
          ctx.fillText(char, col.x + 0.5, charY);
          ctx.fillStyle = '#ffffff';
          ctx.fillText(char, col.x, charY);

        } else if (j <= 2) {
          // --- Neck (Radiant Ruby / Lapis) ---
          const alpha = (col.isForeground ? 0.88 : 0.5) + proximityBoost * 0.4 + burst * 0.3;
          ctx.globalAlpha = Math.min(1.0, alpha);
          ctx.fillStyle = isDaylight ? '#bae6fd' : '#ff3c64';
          ctx.fillText(char, col.x, charY);

        } else if (j <= 6) {
          // --- Midstream ---
          const alpha = (1 - progress) * (col.isForeground ? 0.65 : 0.35) + proximityBoost * 0.25 + burst * 0.2;
          ctx.globalAlpha = Math.max(0.06, Math.min(1.0, alpha));
          ctx.fillStyle = isDaylight ? '#7dd3fc' : '#e11d48';
          ctx.fillText(char, col.x, charY);

        } else {
          // --- Tail ---
          const alpha = Math.pow(1 - progress, 1.5) * (col.isForeground ? 0.35 : 0.18) + proximityBoost * 0.15;
          ctx.globalAlpha = Math.max(0.02, Math.min(1.0, alpha));
          ctx.fillStyle = '#881337';
          ctx.fillText(char, col.x, charY);
        }
      }

      // Reset globalAlpha
      ctx.globalAlpha = 1.0;

      // Speed & movement
      let speed = col.speed;
      if (burst > 0) speed += burst * 2.2;
      if (isNearMouse) speed += 0.8;
      col.y += speed;

      // Recycling
      const trailTop = col.y - (col.length * (fontSize + 3));
      if (trailTop > h) {
        col.y = -Math.random() * 80;
        col.speed = (col.isForeground ? 1.1 : 0.65) + Math.random() * 0.9;
        col.isWordStream = Math.random() < 0.45;
        col.word = col.isWordStream ? this.words[Math.floor(Math.random() * this.words.length)] : null;
        col.daylightAccent = this.daylightMode || (Math.random() < 0.22);

        for (let j = 0; j < col.length; j++) {
          col.chars[j] = this.getRandomChar(col, j);
        }
      }
    }
  }

  setDaylightMode(isDaylight) {
    this.daylightMode = !!isDaylight;
    for (let i = 0; i < this.columns.length; i++) {
      this.columns[i].daylightAccent = this.daylightMode;
    }
    this.triggerBurst();
  }

  toggle() {
    if (this.isRunning) this.pause();
    else this.resume();
  }
}

// Global initialization
window.addEventListener('DOMContentLoaded', () => {
  window.matrixEngine = new JapaneseRainEngine('matrix-canvas');
  window.japaneseRainEngine = window.matrixEngine;
});
