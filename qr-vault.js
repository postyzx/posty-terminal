/* ==========================================================================
   POSTYZX // ISO/IEC 18004 SCANNABLE QR ENGINE + 1864 SALVATORE VAULT
   1) Pure-JS Reed-Solomon QR Encoder (Versions 1-6, ECC Level M) + PNG Export
   2) Hidden "1864" / "secret" Salvatore Vault Lightning & ASCII Cipher Reveal
   ========================================================================== */

(() => {
  /* ------------------------------------------------------------------------
     1. SPEC-COMPLIANT ISO/IEC 18004 QR CODE ENCODER (BYTE MODE, ECC LEVEL M)
     ------------------------------------------------------------------------ */
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (() => {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    return (a === 0 || b === 0) ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGenerator(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsCompute(data, ecCount) {
    const gen = rsGenerator(ecCount);
    const rem = new Uint8Array(ecCount);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecCount - 1; j++) rem[j] = rem[j + 1];
      rem[ecCount - 1] = 0;
      for (let j = 0; j < ecCount; j++) {
        rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return rem;
  }

  // Version specs for ECC Level M: [ver, size, totalDataBytes, ecPerBlock, numBlocks, alignPositions]
  const QR_VERSIONS_M = [
    { ver: 1, size: 21, dataBytes: 16, ecPerBlock: 10, blocks: 1, align: [] },
    { ver: 2, size: 25, dataBytes: 28, ecPerBlock: 16, blocks: 1, align: [6, 18] },
    { ver: 3, size: 29, dataBytes: 44, ecPerBlock: 26, blocks: 1, align: [6, 22] },
    { ver: 4, size: 33, dataBytes: 64, ecPerBlock: 18, blocks: 2, align: [6, 26] },
    { ver: 5, size: 37, dataBytes: 86, ecPerBlock: 24, blocks: 2, align: [6, 30] },
    { ver: 6, size: 41, dataBytes: 108, ecPerBlock: 16, blocks: 4, align: [6, 34] }
  ];

  // Precomputed 15-bit format info strings for ECC Level M (00) + Masks 0..7 (with BCH + XOR 0x5412)
  const FORMAT_M = [
    0x5412, 0x5125, 0x5e7c, 0x5b4b,
    0x45f9, 0x40ce, 0x4f97, 0x4aa0
  ];

  function encodeQRMatrix(text) {
    const rawBytes = new TextEncoder().encode(text);
    const spec = QR_VERSIONS_M.find(v => rawBytes.length + 2 <= v.dataBytes) || QR_VERSIONS_M[QR_VERSIONS_M.length - 1];
    const maxPayload = spec.dataBytes - 2;
    const payload = rawBytes.slice(0, maxPayload);

    // Build bit stream: Byte mode (0100) + 8-bit length + bytes + terminator + pad bytes
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(payload.length, 8);
    for (const b of payload) pushBits(b, 8);
    const maxBits = spec.dataBytes * 8;
    pushBits(0, Math.min(4, maxBits - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      dataCodewords.push(byte);
    }
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataCodewords.length < spec.dataBytes) {
      dataCodewords.push(padBytes[padIdx % 2]);
      padIdx++;
    }

    // Split into blocks & compute Reed-Solomon EC codewords
    const blockSize = spec.dataBytes / spec.blocks;
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < spec.blocks; b++) {
      const slice = dataCodewords.slice(b * blockSize, (b + 1) * blockSize);
      dataBlocks.push(slice);
      ecBlocks.push(rsCompute(slice, spec.ecPerBlock));
    }

    // Interleave data then EC blocks
    const finalBytes = [];
    for (let i = 0; i < blockSize; i++) {
      for (let b = 0; b < spec.blocks; b++) finalBytes.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < spec.ecPerBlock; i++) {
      for (let b = 0; b < spec.blocks; b++) finalBytes.push(ecBlocks[b][i]);
    }

    const size = spec.size;
    const matrix = Array.from({ length: size }, () => new Int8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, val) => {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      matrix[r][c] = val ? 1 : 0;
      isFunc[r][c] = 1;
    };

    // Finder patterns + separators
    const drawFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = tr + dr, c = tc + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const border = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const inner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inOuter && (border || inner));
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    for (const r of spec.align) {
      for (const c of spec.align) {
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(r + dr, c + dc, dark);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Dark module + reserve format info areas
    setFunc(size - 8, 8, 1);
    for (let i = 0; i <= 8; i++) {
      if (!isFunc[8][i]) setFunc(8, i, 0);
      if (!isFunc[i][8]) setFunc(i, 8, 0);
    }
    for (let i = size - 8; i < size; i++) {
      if (!isFunc[8][i]) setFunc(8, i, 0);
      if (!isFunc[i][8]) setFunc(i, 8, 0);
    }

    // Place data bits in upward/downward zigzag columns
    const allBits = [];
    for (const byte of finalBytes) {
      for (let i = 7; i >= 0; i--) allBits.push((byte >>> i) & 1);
    }
    let bitIdx = 0;
    let upward = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col = 5;
      for (let step = 0; step < size; step++) {
        const row = upward ? (size - 1 - step) : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!isFunc[row][c]) {
            matrix[row][c] = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          }
        }
      }
      upward = !upward;
    }

    // Evaluate all 8 masks & pick lowest penalty
    const maskFns = [
      (r, c) => (r + c) % 2 === 0,
      (r) => r % 2 === 0,
      (_, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2 + (r * c) % 3) === 0,
      (r, c) => (((r * c) % 2 + (r * c) % 3) % 2) === 0,
      (r, c) => (((r + c) % 2 + (r * c) % 3) % 2) === 0
    ];

    const writeFormat = (m, maskId) => {
      const bits15 = FORMAT_M[maskId];
      for (let i = 0; i <= 5; i++) m[8][i] = (bits15 >>> (14 - i)) & 1;
      m[8][7] = (bits15 >>> 8) & 1;
      m[8][8] = (bits15 >>> 7) & 1;
      m[7][8] = (bits15 >>> 6) & 1;
      for (let i = 9; i < 15; i++) m[14 - i][8] = (bits15 >>> (14 - i)) & 1;

      for (let i = 0; i < 8; i++) m[8][size - 1 - i] = (bits15 >>> i) & 1;
      for (let i = 0; i < 7; i++) m[size - 1 - i][8] = (bits15 >>> (14 - i)) & 1;
    };

    const scoreMatrix = (m) => {
      let penalty = 0;
      let darkCount = 0;
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 0; c < size; c++) {
          if (m[r][c]) darkCount++;
          if (c > 0 && m[r][c] === m[r][c - 1]) {
            run++;
            if (run === 5) penalty += 3;
            else if (run > 5) penalty += 1;
          } else run = 1;
          if (r > 0 && c > 0 && m[r][c] === m[r - 1][c] && m[r][c] === m[r][c - 1] && m[r][c] === m[r - 1][c - 1]) {
            penalty += 3;
          }
        }
      }
      const pct = Math.abs((darkCount * 100) / (size * size) - 50);
      penalty += Math.floor(pct / 5) * 10;
      return penalty;
    };

    let bestMatrix = null;
    let bestScore = Infinity;

    for (let maskId = 0; maskId < 8; maskId++) {
      const candidate = matrix.map(row => Int8Array.from(row));
      const fn = maskFns[maskId];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!isFunc[r][c] && fn(r, c)) candidate[r][c] ^= 1;
        }
      }
      writeFormat(candidate, maskId);
      const sc = scoreMatrix(candidate);
      if (sc < bestScore) {
        bestScore = sc;
        bestMatrix = candidate;
      }
    }

    return bestMatrix;
  }

  function renderStyledQR(canvas, urlText) {
    if (!canvas) return;
    const matrix = encodeQRMatrix(urlText);
    const size = matrix.length;
    const quiet = 4;
    const totalMods = size + quiet * 2;
    const px = 240;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = px * dpr;
    canvas.height = px * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDaylight = document.documentElement.getAttribute('data-aura') === 'daylight';
    const accent = isDaylight ? '#0284c7' : '#e11d48';

    // High-contrast light obsidian-ivory scan surface so every phone camera locks on instantly
    ctx.fillStyle = '#fff5f7';
    if (isDaylight) ctx.fillStyle = '#f0f9ff';
    ctx.fillRect(0, 0, px, px);

    const cell = px / totalMods;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!matrix[r][c]) continue;
        const x = (c + quiet) * cell;
        const y = (r + quiet) * cell;
        const isFinder = (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
        ctx.fillStyle = isFinder ? accent : '#090205';
        ctx.fillRect(x, y, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  /* ------------------------------------------------------------------------
     2. HIDDEN "1864" / "secret" SALVATORE VAULT LIGHTNING & CIPHER EASTER EGG
     ------------------------------------------------------------------------ */
  function fireLightningFlash() {
    const canvas = document.getElementById('vault-lightning-canvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.add('active');
    const ctx = canvas.getContext('2d');

    const drawBolt = (alpha) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Crimson sky flash
      ctx.fillStyle = `rgba(255, 10, 68, ${alpha * 0.22})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      let x = canvas.width * (0.35 + Math.random() * 0.3);
      let y = 0;
      const pts = [[x, y]];
      while (y < canvas.height) {
        x += (Math.random() - 0.5) * 68;
        y += 26 + Math.random() * 44;
        pts.push([x, y]);
      }

      ctx.save();
      ctx.strokeStyle = `rgba(255, 10, 68, ${alpha * 0.9})`;
      ctx.lineWidth = 7;
      ctx.shadowColor = '#ff0a44';
      ctx.shadowBlur = 24;
      ctx.beginPath();
      pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();
    };

    let frame = 0;
    const seq = [1, 0.3, 0.95, 0.5, 0.2, 0];
    const step = () => {
      if (frame >= seq.length) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.classList.remove('active');
        return;
      }
      drawBolt(seq[frame++]);
      setTimeout(step, 65);
    };
    step();
  }

  async function computeVaultSeal() {
    const payload = `SALVATORE:1864:POSTYZX:${new Date().toISOString().slice(0, 16)}`;
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(payload));
        return '0x' + Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 24).toUpperCase();
      }
    } catch (_) {}
    return '0x1864SALVATORE00POSTYZX99';
  }

  function unlockSalvatoreVault() {
    fireLightningFlash();
    if (window.cyberAudio) {
      window.cyberAudio.playEclipseSound();
      window.cyberAudio.playHeartbeatSound();
    }
    if (window.nocturneMist) window.nocturneMist.triggerBurst(window.innerWidth * 0.5, window.innerHeight * 0.25);
    if (window.matrixEngine) window.matrixEngine.triggerBurst(window.innerWidth * 0.5, window.innerHeight * 0.3);

    setTimeout(async () => {
      const modal = document.getElementById('vault-1864-modal');
      const sealEl = document.getElementById('vault-seal-hash');
      if (sealEl) sealEl.textContent = await computeVaultSeal();
      if (modal) {
        modal.removeAttribute('hidden');
        document.body.style.overflow = 'hidden';
        if (window.setBackgroundPaused) window.setBackgroundPaused(true);
      }
      if (window.showToast) window.showToast('⚡ 1864 SALVATORE VAULT UNLOCKED');
    }, 260);
  }

  window.nocturneQR = {
    encodeMatrix: encodeQRMatrix,
    render: renderStyledQR
  };
  window.unlockSalvatoreVault = unlockSalvatoreVault;

  // Global keyboard listener for typing "1864" anywhere outside inputs
  let keyBuffer = '';
  document.addEventListener('keydown', (e) => {
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) return;
    if (e.key && e.key.length === 1 && /\d/.test(e.key)) {
      keyBuffer = (keyBuffer + e.key).slice(-4);
      if (keyBuffer === '1864') {
        keyBuffer = '';
        unlockSalvatoreVault();
      }
    }
  });
})();
