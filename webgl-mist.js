/* ==========================================================================
   POSTYZX // WEBGL VOLUMETRIC CRIMSON & LAPIS MIST ENGINE
   Hardware-accelerated fBM nebula + interactive shockwave ripples + audio pulse
   Exposes window.liquidBackground for full compatibility with app.js triggers
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  class NocturneWebGLMist {
    constructor(canvasId = 'webgl-mist-canvas') {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;

      this.gl = this.canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' }) ||
                this.canvas.getContext('experimental-webgl', { alpha: true });

      this.time = 0;
      this.mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
      this.mode = 0;        // 0 = crimson velvet, 1 = daylight lapis, 2 = ripper overdrive
      this.daylight = 0;
      this.targetDaylight = 0;
      this.ripper = 0;
      this.targetRipper = 0;
      this.audioEnergy = 0;
      this.burst = 0;
      this.burstOrigin = { x: 0.5, y: 0.45 };
      this.running = false;
      this.rafId = null;

      if (!this.gl || !this.compileProgram()) {
        this.canvas.style.display = 'none';
        return;
      }

      this.resize();
      window.addEventListener('resize', () => this.resize(), { passive: true });
      window.addEventListener('pointermove', (e) => {
        this.mouse.tx = e.clientX / Math.max(1, window.innerWidth);
        this.mouse.ty = 1.0 - (e.clientY / Math.max(1, window.innerHeight));
      }, { passive: true });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.pause();
        else {
          const intro = document.getElementById('vampire-intro-stage');
          if (!intro || intro.style.display === 'none' || intro.classList.contains('dismissed')) {
            this.resume();
          }
        }
      });

      const intro = document.getElementById('vampire-intro-stage');
      if (!intro || intro.style.display === 'none' || intro.classList.contains('dismissed')) {
        this.resume();
      }
    }

    compileProgram() {
      const gl = this.gl;
      const vsSrc = `
        attribute vec2 a_pos;
        varying vec2 v_uv;
        void main() {
          v_uv = a_pos * 0.5 + 0.5;
          gl_Position = vec4(a_pos, 0.0, 1.0);
        }
      `;
      const fsSrc = `
        precision mediump float;
        varying vec2 v_uv;
        uniform vec2 u_res;
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform float u_daylight;
        uniform float u_ripper;
        uniform float u_energy;
        uniform float u_burst;
        uniform vec2 u_burstPos;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = r * p * 2.03 + vec2(1.9, 7.4);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec2 uv = v_uv;
          float aspect = u_res.x / max(1.0, u_res.y);
          vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

          float t = u_time * (0.14 + u_ripper * 0.09);
          vec2 q = vec2(fbm(p * 1.7 + vec2(t, t * 0.5)), fbm(p * 1.7 + vec2(-t * 0.45, t * 0.75)));
          float mist = fbm(p * 2.2 + q * 1.45 + vec2(0.0, -t * 0.4));

          vec2 m = vec2((u_mouse.x - 0.5) * aspect, u_mouse.y - 0.5);
          float cursorGlow = exp(-length(p - m) * 2.9) * (0.22 + u_energy * 0.2);

          vec2 bp = vec2((u_burstPos.x - 0.5) * aspect, u_burstPos.y - 0.5);
          float bDist = length(p - bp);
          float ring = exp(-pow((bDist - (1.0 - u_burst) * 1.25) * 9.0, 2.0)) * u_burst;

          vec3 base = vec3(0.014, 0.004, 0.012);
          vec3 crimson = vec3(0.76, 0.02, 0.20);
          vec3 wine = vec3(0.32, 0.02, 0.14);
          vec3 lapis = vec3(0.03, 0.48, 0.68);
          vec3 ripperRed = vec3(0.96, 0.03, 0.22);

          vec3 primary = mix(crimson, lapis, u_daylight);
          primary = mix(primary, ripperRed, u_ripper);
          vec3 secondary = mix(wine, vec3(0.05, 0.20, 0.42), u_daylight);
          secondary = mix(secondary, vec3(0.50, 0.01, 0.10), u_ripper);

          float ribbon = smoothstep(0.30, 0.84, mist);
          vec3 col = base;
          col += primary * ribbon * (0.27 + u_energy * 0.24 + u_ripper * 0.12);
          col += secondary * smoothstep(0.42, 0.90, q.x) * 0.22;
          col += primary * cursorGlow;
          col += mix(primary, vec3(1.0, 0.75, 0.85), 0.35) * ring * 0.55;

          // Subtle upper-center corona behind POSTYZX header
          float topGlow = exp(-length(p - vec2(0.0, 0.36)) * 2.2) * (0.16 + u_energy * 0.12);
          col += primary * topGlow;

          gl_FragColor = vec4(col, 1.0);
        }
      `;

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          gl.deleteShader(s);
          return null;
        }
        return s;
      };

      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return false;

      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;

      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

      const loc = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      this.uRes = gl.getUniformLocation(prog, 'u_res');
      this.uTime = gl.getUniformLocation(prog, 'u_time');
      this.uMouse = gl.getUniformLocation(prog, 'u_mouse');
      this.uDaylight = gl.getUniformLocation(prog, 'u_daylight');
      this.uRipper = gl.getUniformLocation(prog, 'u_ripper');
      this.uEnergy = gl.getUniformLocation(prog, 'u_energy');
      this.uBurst = gl.getUniformLocation(prog, 'u_burst');
      this.uBurstPos = gl.getUniformLocation(prog, 'u_burstPos');
      return true;
    }

    resize() {
      if (!this.canvas || !this.gl) return;
      const scale = 0.5;
      this.canvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
      this.canvas.height = Math.max(1, Math.floor(window.innerHeight * scale));
      this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }

    setAura(aura) {
      if (aura === 'daylight') {
        this.targetDaylight = 1.0;
        this.targetRipper = 0.0;
      } else if (aura === 'ripper') {
        this.targetDaylight = 0.0;
        this.targetRipper = 1.0;
      } else {
        this.targetDaylight = 0.0;
        this.targetRipper = 0.0;
      }
      this.triggerBurst(window.innerWidth * 0.5, window.innerHeight * 0.3);
    }

    setAudioEnergy(val) {
      this.audioEnergy = Math.max(0, Math.min(1, val));
    }

    triggerBurst(px = window.innerWidth * 0.5, py = window.innerHeight * 0.45) {
      this.burst = 1.0;
      this.burstOrigin.x = Math.max(0, Math.min(1, px / Math.max(1, window.innerWidth)));
      this.burstOrigin.y = Math.max(0, Math.min(1, 1.0 - py / Math.max(1, window.innerHeight)));
    }

    // Legacy window.liquidBackground compatibility hooks
    addRipple(x, y) { this.triggerBurst(x, y); }
    triggerSupernova(x, y) { this.triggerBurst(x, y); }
    triggerVoidEclipse(x, y) { this.triggerBurst(x, y); }
    triggerMercuryOverdrive(x, y) { this.triggerBurst(x, y); }

    resume() {
      if (!this.gl || this.running) return;
      this.running = true;
      let last = performance.now();

      const frame = (now) => {
        if (!this.running) return;
        this.rafId = requestAnimationFrame(frame);
        const dt = Math.min(0.05, (now - last) * 0.001);
        last = now;

        this.time += prefersReducedMotion ? dt * 0.15 : dt;
        this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.07;
        this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.07;
        this.daylight += (this.targetDaylight - this.daylight) * 0.07;
        this.ripper += (this.targetRipper - this.ripper) * 0.07;
        this.burst = this.burst > 0.008 ? this.burst * 0.935 : 0;

        const gl = this.gl;
        gl.uniform2f(this.uRes, this.canvas.width, this.canvas.height);
        gl.uniform1f(this.uTime, this.time);
        gl.uniform2f(this.uMouse, this.mouse.x, this.mouse.y);
        gl.uniform1f(this.uDaylight, this.daylight);
        gl.uniform1f(this.uRipper, this.ripper);
        gl.uniform1f(this.uEnergy, this.audioEnergy);
        gl.uniform1f(this.uBurst, this.burst);
        gl.uniform2f(this.uBurstPos, this.burstOrigin.x, this.burstOrigin.y);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };

      this.rafId = requestAnimationFrame(frame);
    }

    pause() {
      this.running = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    const engine = new NocturneWebGLMist('webgl-mist-canvas');
    window.nocturneMist = engine;
    window.liquidBackground = engine;
  });
})();
