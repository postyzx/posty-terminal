/* ==========================================================================
   POSTYZX // VAMPIRE NOCTURNE JAPANESE RAIN ENGINE (PRE-BAKED ATLAS EDITION)
   Zero per-frame CJK fillText() • Offscreen GPU Sprite Blits • 24 FPS Cap
   Automatically pauses on hidden tab or open modal for locked 60-120 FPS UI
   ========================================================================== */

class JapaneseRainEngine {
  constructor(canvasId = 'matrix-canvas') {
    this.canvas = document.getElementById(canvasId) ||
                  document.getElementById('matrixCanvas') ||
                  document.getElementById('japanese-matrix-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d', { alpha: true });

    this.words = [
      '不老不死', '吸血鬼', '深紅', '永遠', '月光', '夜影',
      '深淵', '虚無', '記憶', '覚醒', '薔薇', '終末', '幽霊', '電脳'
    ];
    const katakana = 'ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ';
    const kanji = '不老不死吸血鬼深紅血永遠月光夜影魂深淵虚無記憶覚醒渇望死美愛黒薔薇終末星幽霊電脳銀河';
    const sigils = '✦⸸ᛋΩΨ0123456789';

    // Deduplicated compact glyph table for sprite atlas
    const uniq = Array.from(new Set((katakana + kanji + sigils).split('')));
    this.glyphs = uniq;
    this.glyphIndex = new Map();
    uniq.forEach((ch, idx) => this.glyphIndex.set(ch, idx));

    // Pre-encoded word index arrays (zero string lookups in render loop)
    this.wordIndices = this.words.map(w =>
      Array.from(w).map(ch => this.glyphIndex.has(ch) ? this.glyphIndex.get(ch) : 0)
    );

    this.atlas = null;
    this.cellSize = 20;
    this.columns = [];
    this.isRunning = false;
    this.modalPaused = false;
    this.userPaused = false;
    this.animFrameId = null;
    this.burstEnergy = 0;
    this.lastDrawTime = 0;
    this.frameInterval = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 90 : 42; // ~24 FPS
    this.daylightMode = false;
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

  buildGlyphAtlas(fontSize) {
    // 6 pre-tinted rows:
    // 0: crimson head (white-pink), 1: crimson bright, 2: crimson mid, 3: crimson tail
    // 4: daylight head (white-cyan), 5: daylight mid
    const colors = ['#fff5f7', '#ff3c64', '#e11d48', '#881337', '#e0f2fe', '#38bdf8'];
    const cell = fontSize + 6;
    this.cellSize = cell;

    const atlas = document.createElement('canvas');
    atlas.width = this.glyphs.length * cell;
    atlas.height = colors.length * cell;
    const actx = atlas.getContext('2d');
    actx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
    actx.textAlign = 'center';
    actx.textBaseline = 'middle';

    for (let row = 0; row < colors.length; row++) {
      actx.fillStyle = colors[row];
      const cy = row * cell + cell * 0.52;
      for (let col = 0; col < this.glyphs.length; col++) {
        actx.fillText(this.glyphs[col], col * cell + cell * 0.5, cy);
      }
    }
    this.atlas = atlas;
  }

  resize() {
    // Cap internal resolution cleanly while keeping full viewport CSS coverage
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = vw > 1280 ? 1280 / vw : 1;
    this.scale = scale;
    this.width = Math.max(320, Math.floor(vw * scale));
    this.height = Math.max(240, Math.floor(vh * scale));

    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);

    const isMobile = vw < 600;
    this.baseFontSize = isMobile ? 12 : 14;
    this.buildGlyphAtlas(this.baseFontSize);

    const colSpacing = isMobile ? 42 : 52;
    const numCols = Math.max(8, Math.floor(this.width / colSpacing));
    this.columns = [];

    for (let i = 0; i < numCols; i++) {
      const isForeground = (i % 2 === 0);
      const isWordStream = Math.random() < 0.45;
      const word = isWordStream ? this.wordIndices[Math.floor(Math.random() * this.wordIndices.length)] : null;
      const length = isForeground ? (7 + Math.floor(Math.random() * 4)) : (5 + Math.floor(Math.random() * 4));
      const chars = new Uint16Array(length);
      for (let j = 0; j < length; j++) {
        chars[j] = this.pickGlyph(isWordStream, word, j);
      }

      this.columns.push({
        x: Math.floor(i * colSpacing + (Math.random() * 6 - 3)),
        y: Math.random() * -this.height * 1.4,
        speed: (isForeground ? 2.2 : 1.35) + Math.random() * 1.2,
        length,
        isForeground,
        isWordStream,
        word,
        daylightAccent: this.daylightMode || (Math.random() < 0.2),
        chars,
        flickerTimer: Math.floor(Math.random() * 10)
      });
    }
  }

  pickGlyph(isWordStream, word, idx) {
    if (isWordStream && word && idx < word.length) return word[idx];
    return Math.floor(Math.random() * this.glyphs.length);
  }

  bindEvents() {
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => this.resize(), 180);
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
      this.mouse.x = e.clientX * this.scale;
      this.mouse.y = e.clientY * this.scale;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      this.mouse.x = -9999;
      this.mouse.y = -9999;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
      } else if (!this.modalPaused && !this.userPaused) {
        const introStage = document.getElementById('vampire-intro-stage');
        if (!introStage || introStage.style.display === 'none' || introStage.classList.contains('dismissed')) {
          this.resume();
        }
      }
    });
  }

  setModalPaused(paused) {
    this.modalPaused = Boolean(paused);
    if (this.modalPaused) {
      this.pause();
    } else if (!this.userPaused && !document.hidden) {
      const introStage = document.getElementById('vampire-intro-stage');
      if (!introStage || introStage.style.display === 'none' || introStage.classList.contains('dismissed')) {
        this.resume();
      }
    }
  }

  pause() {
    this.isRunning = false;
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  resume() {
    if (this.isRunning || this.modalPaused || this.userPaused) return;
    this.isRunning = true;
    this.lastDrawTime = performance.now();
    this.animate(this.lastDrawTime);
  }

  triggerBurst(originX = window.innerWidth / 2) {
    const ox = originX * this.scale;
    this.burstEnergy = 1.0;
    for (let i = 0; i < this.columns.length; i++) {
      const col = this.columns[i];
      const dist = Math.abs(col.x - ox);
      if (dist < 320) {
        col.speed += (1 - dist / 320) * 3.0;
        for (let j = 0; j < col.length; j++) {
          if (Math.random() > 0.4) {
            col.chars[j] = this.pickGlyph(col.isWordStream, col.word, j);
          }
        }
      }
    }
  }

  animate(timestamp = performance.now()) {
    if (!this.isRunning) return;
    this.animFrameId = requestAnimationFrame((t) => this.animate(t));

    const elapsed = timestamp - this.lastDrawTime;
    if (elapsed < this.frameInterval) return;
    this.lastDrawTime = timestamp;

    const ctx = this.ctx;
    const atlas = this.atlas;
    if (!atlas) return;

    const w = this.width;
    const h = this.height;
    const cell = this.cellSize;
    const stepY = this.baseFontSize + 4;

    ctx.clearRect(0, 0, w, h);

    if (this.burstEnergy > 0.01) this.burstEnergy *= 0.90;
    else this.burstEnergy = 0;

    const mouseX = this.mouse.x;
    const burst = this.burstEnergy;

    for (let i = 0; i < this.columns.length; i++) {
      const col = this.columns[i];
      const distToMouse = Math.abs(col.x - mouseX);
      const isNearMouse = distToMouse < 85;
      const proximityBoost = isNearMouse ? (1 - distToMouse / 85) * 0.35 : 0;

      col.flickerTimer++;
      if (col.flickerTimer > 10) {
        col.flickerTimer = 0;
        const mutateIdx = Math.floor(Math.random() * col.length);
        if (!col.isWordStream || mutateIdx >= (col.word ? col.word.length : 0)) {
          col.chars[mutateIdx] = this.pickGlyph(col.isWordStream, col.word, mutateIdx);
        }
      }

      const isDaylight = col.daylightAccent;
      const baseAlpha = col.isForeground ? 0.85 : 0.45;

      for (let j = 0; j < col.length; j++) {
        const charY = col.y - j * stepY;
        if (charY < -cell || charY > h + cell) continue;

        let row;
        let alpha;
        if (j === 0) {
          row = isDaylight ? 4 : 0;
          alpha = 0.95;
        } else if (j <= 2) {
          row = isDaylight ? 5 : 1;
          alpha = baseAlpha + proximityBoost + burst * 0.25;
        } else if (j <= 5) {
          row = isDaylight ? 5 : 2;
          alpha = (1 - j / col.length) * baseAlpha * 0.85 + proximityBoost * 0.5;
        } else {
          row = isDaylight ? 5 : 3;
          alpha = (1 - j / col.length) * baseAlpha * 0.55;
        }

        ctx.globalAlpha = alpha > 1 ? 1 : (alpha < 0.05 ? 0.05 : alpha);
        ctx.drawImage(atlas, col.chars[j] * cell, row * cell, cell, cell, col.x, charY, cell, cell);
      }

      let speed = col.speed;
      if (burst > 0) speed += burst * 2.5;
      if (isNearMouse) speed += 0.9;
      col.y += speed;

      const trailTop = col.y - col.length * stepY;
      if (trailTop > h) {
        col.y = -Math.random() * 90;
        col.speed = (col.isForeground ? 2.2 : 1.35) + Math.random() * 1.2;
        col.isWordStream = Math.random() < 0.45;
        col.word = col.isWordStream ? this.wordIndices[Math.floor(Math.random() * this.wordIndices.length)] : null;
        col.daylightAccent = this.daylightMode || (Math.random() < 0.2);
        for (let j = 0; j < col.length; j++) {
          col.chars[j] = this.pickGlyph(col.isWordStream, col.word, j);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  setDaylightMode(isDaylight) {
    this.daylightMode = !!isDaylight;
    for (let i = 0; i < this.columns.length; i++) {
      this.columns[i].daylightAccent = this.daylightMode;
    }
    this.triggerBurst();
  }

  toggle() {
    if (this.isRunning) {
      this.userPaused = true;
      this.pause();
    } else {
      this.userPaused = false;
      this.resume();
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.matrixEngine = new JapaneseRainEngine('matrix-canvas');
  window.japaneseRainEngine = window.matrixEngine;
});
