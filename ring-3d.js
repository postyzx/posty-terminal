/* ==========================================================================
   POSTYZX // 3D SALVATORE DAYLIGHT RING & BLOOD RUBY INSPECTOR
   Real 3D Perspective Mesh Renderer • Blinn-Phong Specular Lighting
   Drag-to-Spin Inertia • Cursor Parallax • Mobile Gyroscope Support
   ========================================================================== */

(() => {
  class SalvatoreRing3D {
    constructor(canvasId = 'ring-3d-canvas') {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');

      this.rotX = 0.42;
      this.rotY = 0.35;
      this.velX = 0;
      this.velY = 0.012;
      this.autoSpin = 0.0085;
      this.dragging = false;
      this.lastX = 0;
      this.lastY = 0;
      this.artifact = 'ring'; // 'ring' | 'ruby'
      this.running = false;
      this.rafId = null;

      this.sparkles = Array.from({ length: 26 }, () => ({
        a: Math.random() * Math.PI * 2,
        r: 1.25 + Math.random() * 0.95,
        y: (Math.random() - 0.5) * 1.6,
        sp: 0.006 + Math.random() * 0.012,
        sz: 1 + Math.random() * 1.8
      }));

      this.buildMeshes();
      this.bindEvents();
    }

    buildMeshes() {
      // 1) Ring Band Mesh (Thick Beveled Torus / Signet Ring)
      this.ringFaces = [];
      const uSteps = 28;
      const vSteps = 10;
      const R = 1.05;

      const ringPt = (u, v) => {
        const theta = (u / uSteps) * Math.PI * 2;
        const phi = (v / vSteps) * Math.PI * 2;
        // Thicker signet crown at top (theta ~ -PI/2)
        const crownFactor = Math.pow(Math.max(0, Math.sin(theta)), 3);
        const rx = 0.16 + crownFactor * 0.12;
        const ry = 0.24 + crownFactor * 0.18;
        const rad = R + Math.cos(phi) * rx;
        return [
          Math.cos(theta) * rad,
          Math.sin(theta) * rad,
          Math.sin(phi) * ry
        ];
      };

      for (let u = 0; u < uSteps; u++) {
        for (let v = 0; v < vSteps; v++) {
          const p0 = ringPt(u, v);
          const p1 = ringPt((u + 1) % uSteps, v);
          const p2 = ringPt((u + 1) % uSteps, (v + 1) % vSteps);
          const p3 = ringPt(u, (v + 1) % vSteps);
          this.ringFaces.push({ pts: [p0, p1, p2, p3], mat: 'metal' });
        }
      }

      // Signet Octagonal Gemstone mounted on top of the ring (y ~ +1.28)
      const gemSides = 8;
      const gemYBase = 1.15;
      const gemYMid = 1.32;
      const gemYTop = 1.42;
      const rOuter = 0.44;
      const rTable = 0.25;
      const ringGemPts = (radius, yVal) => {
        const arr = [];
        for (let i = 0; i < gemSides; i++) {
          const a = (i / gemSides) * Math.PI * 2 + Math.PI / 8;
          arr.push([Math.cos(a) * radius * 0.86, yVal, Math.sin(a) * radius * 1.15]);
        }
        return arr;
      };
      const basePts = ringGemPts(rOuter * 1.08, gemYBase);
      const midPts = ringGemPts(rOuter, gemYMid);
      const topPts = ringGemPts(rTable, gemYTop);

      // Bezel collar
      for (let i = 0; i < gemSides; i++) {
        const n = (i + 1) % gemSides;
        this.ringFaces.push({ pts: [basePts[i], basePts[n], midPts[n], midPts[i]], mat: 'bezel' });
        this.ringFaces.push({ pts: [midPts[i], midPts[n], topPts[n], topPts[i]], mat: 'gem' });
      }
      // Table facet
      this.ringFaces.push({ pts: topPts, mat: 'gemTop' });

      // 2) Pure Faceted Blood Ruby Core Mesh (Bipyramid Octagonal Crystal)
      this.rubyFaces = [];
      const sides = 8;
      const apexTop = [0, 1.48, 0];
      const apexBot = [0, -1.48, 0];
      const upperRing = [];
      const girdleRing = [];
      const lowerRing = [];
      for (let i = 0; i < sides; i++) {
        const a = (i / sides) * Math.PI * 2;
        upperRing.push([Math.cos(a) * 0.62, 0.72, Math.sin(a) * 0.62]);
        girdleRing.push([Math.cos(a + Math.PI / sides) * 0.98, 0.0, Math.sin(a + Math.PI / sides) * 0.98]);
        lowerRing.push([Math.cos(a) * 0.58, -0.78, Math.sin(a) * 0.58]);
      }
      for (let i = 0; i < sides; i++) {
        const n = (i + 1) % sides;
        this.rubyFaces.push({ pts: [apexTop, upperRing[i], upperRing[n]], mat: 'gemTop' });
        this.rubyFaces.push({ pts: [upperRing[i], girdleRing[i], upperRing[n]], mat: 'gem' });
        this.rubyFaces.push({ pts: [girdleRing[i], girdleRing[n], upperRing[n]], mat: 'gem' });
        this.rubyFaces.push({ pts: [girdleRing[i], lowerRing[i], girdleRing[n]], mat: 'gem' });
        this.rubyFaces.push({ pts: [lowerRing[i], lowerRing[n], girdleRing[n]], mat: 'gem' });
        this.rubyFaces.push({ pts: [apexBot, lowerRing[n], lowerRing[i]], mat: 'gem' });
      }
    }

    bindEvents() {
      this.canvas.addEventListener('pointerdown', (e) => {
        this.dragging = true;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.canvas.setPointerCapture?.(e.pointerId);
      });

      window.addEventListener('pointermove', (e) => {
        if (!this.running) return;
        if (this.dragging) {
          const dx = e.clientX - this.lastX;
          const dy = e.clientY - this.lastY;
          this.lastX = e.clientX;
          this.lastY = e.clientY;
          this.velY = dx * 0.008;
          this.velX = dy * 0.008;
          this.rotY += this.velY;
          this.rotX += this.velX;
        }
      }, { passive: true });

      window.addEventListener('pointerup', () => {
        this.dragging = false;
      }, { passive: true });

      // Mobile gyroscope subtle tilt
      window.addEventListener('deviceorientation', (e) => {
        if (!this.running || this.dragging) return;
        if (typeof e.beta === 'number' && typeof e.gamma === 'number') {
          this.rotX += ((e.beta - 45) * 0.012 - this.rotX) * 0.05;
          this.rotY += (e.gamma * 0.015 - this.rotY) * 0.05;
        }
      }, { passive: true });
    }

    setArtifact(type) {
      this.artifact = type === 'ruby' ? 'ruby' : 'ring';
      this.velY = 0.06;
    }

    rotatePoint(p, rx, ry) {
      const cy = Math.cos(ry), sy = Math.sin(ry);
      const cx = Math.cos(rx), sx = Math.sin(rx);
      const x1 = p[0] * cy - p[2] * sy;
      const z1 = p[0] * sy + p[2] * cy;
      const y2 = p[1] * cx - z1 * sx;
      const z2 = p[1] * sx + z1 * cx;
      return [x1, y2, z2];
    }

    computeNormal(pts) {
      const a = pts[0], b = pts[1], c = pts[2];
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy;
      let ny = uz * vx - ux * vz;
      let nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      return [nx / len, ny / len, nz / len];
    }

    getPalette() {
      const aura = document.documentElement.getAttribute('data-aura');
      const isRipper = aura === 'ripper' || document.body.classList.contains('humanity-off-mode');
      const isDaylight = aura === 'daylight' && !isRipper;

      if (isDaylight) {
        return {
          metalBase: [165, 195, 220],
          gemBase: [14, 165, 233],
          gemSpec: [224, 248, 255],
          edge: 'rgba(186, 230, 253, 0.35)',
          glow: 'rgba(0, 229, 255, 0.42)',
          rune: '#38bdf8'
        };
      }
      return {
        metalBase: isRipper ? [68, 20, 32] : [175, 165, 178],
        gemBase: [255, 10, 68],
        gemSpec: [255, 220, 230],
        edge: isRipper ? 'rgba(255, 77, 109, 0.55)' : 'rgba(255, 180, 200, 0.32)',
        glow: isRipper ? 'rgba(255, 10, 68, 0.55)' : 'rgba(255, 10, 68, 0.38)',
        rune: '#ff0a44'
      };
    }

    render() {
      if (!this.running || !this.ctx) return;
      this.rafId = requestAnimationFrame(() => this.render());

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = this.canvas.clientWidth || 320;
      const cssH = this.canvas.clientHeight || 260;
      if (this.canvas.width !== Math.floor(cssW * dpr) || this.canvas.height !== Math.floor(cssH * dpr)) {
        this.canvas.width = Math.floor(cssW * dpr);
        this.canvas.height = Math.floor(cssH * dpr);
      }

      const ctx = this.ctx;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      if (!this.dragging) {
        this.rotY += this.autoSpin + this.velY;
        this.rotX += this.velX;
        this.velX *= 0.94;
        this.velY *= 0.94;
        // Gently ease X tilt toward showcase angle
        this.rotX += (0.36 - this.rotX) * 0.015;
      }

      const pal = this.getPalette();
      const cx = cssW * 0.5;
      const cy = cssH * 0.52;
      const scale = Math.min(cssW, cssH) * 0.33;
      const camZ = 4.6;

      // Ambient halo behind artifact
      const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, scale * 1.45);
      halo.addColorStop(0, pal.glow);
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting gyroscopic rings when viewing Ruby Core
      if (this.artifact === 'ruby') {
        ctx.save();
        ctx.strokeStyle = pal.edge;
        ctx.lineWidth = 1.2;
        for (let r = 0; r < 2; r++) {
          ctx.beginPath();
          for (let i = 0; i <= 48; i++) {
            const a = (i / 48) * Math.PI * 2;
            const pt = r === 0
              ? [Math.cos(a) * 1.52, Math.sin(a) * 0.42, Math.sin(a) * 1.45]
              : [Math.cos(a) * 1.38, Math.sin(a) * 1.32, Math.sin(a) * 0.38];
            const rp = this.rotatePoint(pt, this.rotX * (r === 0 ? 1 : -0.8), this.rotY * (r === 0 ? 1.3 : -1.1));
            const f = camZ / (camZ - rp[2]);
            const sx = cx + rp[0] * scale * f;
            const sy = cy - rp[1] * scale * f;
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // Light direction (normalized)
      const light = [0.45, 0.72, 0.52];
      const lightLen = Math.hypot(light[0], light[1], light[2]);
      light[0] /= lightLen; light[1] /= lightLen; light[2] /= lightLen;

      const sourceFaces = this.artifact === 'ruby' ? this.rubyFaces : this.ringFaces;
      const projected = [];

      for (const face of sourceFaces) {
        const rpts = face.pts.map(p => this.rotatePoint(p, this.rotX, this.rotY));
        let avgZ = 0;
        for (const p of rpts) avgZ += p[2];
        avgZ /= rpts.length;

        const norm = this.computeNormal(rpts);
        const ndotl = Math.abs(norm[0] * light[0] + norm[1] * light[1] + norm[2] * light[2]);
        const spec = Math.pow(Math.max(0, norm[2] * 0.7 + ndotl * 0.5), face.mat === 'metal' ? 8 : 14);

        const spts = rpts.map(p => {
          const f = camZ / (camZ - p[2]);
          return [cx + p[0] * scale * f, cy - p[1] * scale * f];
        });

        projected.push({ spts, avgZ, ndotl, spec, mat: face.mat });
      }

      projected.sort((a, b) => a.avgZ - b.avgZ);

      for (const f of projected) {
        const isGem = f.mat === 'gem' || f.mat === 'gemTop';
        const base = isGem ? pal.gemBase : pal.metalBase;
        const shade = (f.mat === 'bezel' ? 0.38 : 0.28) + f.ndotl * (isGem ? 0.78 : 0.72);
        const spBoost = f.spec * (isGem ? 190 : 120);

        const r = Math.min(255, Math.floor(base[0] * shade + spBoost));
        const g = Math.min(255, Math.floor(base[1] * shade + spBoost * (isGem ? 0.85 : 0.95)));
        const b = Math.min(255, Math.floor(base[2] * shade + spBoost));

        ctx.beginPath();
        f.spts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p[0], p[1]);
          else ctx.lineTo(p[0], p[1]);
        });
        ctx.closePath();

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${isGem ? 0.92 : 0.96})`;
        ctx.fill();
        ctx.strokeStyle = isGem ? 'rgba(255, 255, 255, 0.35)' : pal.edge;
        ctx.lineWidth = isGem ? 0.9 : 0.5;
        ctx.stroke();

        // Engraved "S" Salvatore crest glint on top table facet
        if (f.mat === 'gemTop' && this.artifact === 'ring') {
          let tx = 0, ty = 0;
          for (const p of f.spts) { tx += p[0]; ty += p[1]; }
          tx /= f.spts.length;
          ty /= f.spts.length;
          ctx.save();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.font = '700 13px "Cinzel", serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('S', tx, ty);
          ctx.restore();
        }
      }

      // Orbiting witch-rune dust sparkles
      for (const sp of this.sparkles) {
        sp.a += sp.sp;
        const p = this.rotatePoint([Math.cos(sp.a) * sp.r, sp.y, Math.sin(sp.a) * sp.r], 0.25, 0);
        const f = camZ / (camZ - p[2]);
        const sx = cx + p[0] * scale * f;
        const sy = cy - p[1] * scale * f;
        const alpha = Math.max(0.12, Math.min(0.95, (p[2] + 1.8) / 3.2));
        ctx.fillStyle = sp.sz > 2 ? '#ffffff' : pal.rune;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(sx, sy, sp.sz * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    start() {
      if (this.running) return;
      this.running = true;
      this.render();
    }

    stop() {
      this.running = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.salvatoreRing3D = new SalvatoreRing3D('ring-3d-canvas');
  });
})();
