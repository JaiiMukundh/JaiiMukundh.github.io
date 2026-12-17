import * as T from 'three';

function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function sobelNormalFromHeight(heightCanvas, strength = 2.4, tilePeriodic = false) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const outC = makeCanvas(w, h);
  const outCtx = outC.getContext('2d');
  const out = outCtx.createImageData(w, h);
  const dst = out.data;

  const sample = (x, y) => {
    const sx = tilePeriodic ? ((x % w) + w) % w : Math.max(0, Math.min(w - 1, x));
    const sy = tilePeriodic ? ((y % h) + h) % h : Math.max(0, Math.min(h - 1, y));
    return src[(sy * w + sx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1), t = sample(x, y - 1), tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y), r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1), b = sample(x, y + 1), br = sample(x + 1, y + 1);
      const dx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dy = -((bl + 2 * b + br) - (tl + 2 * t + tr));
      let nx = -dx * strength, ny = -dy * strength, nz = 1.0;
      const len = Math.hypot(nx, ny, nz);
      nx /= len; ny /= len; nz /= len;
      const idx = (y * w + x) * 4;
      dst[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }
  outCtx.putImageData(out, 0, 0);
  const tex = new T.CanvasTexture(outC);
  tex.colorSpace = T.NoColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createHullTextures() {
  const W = 2048;
  const H = 1024;
  const mapC = makeCanvas(W, H);
  const roughC = makeCanvas(W, H);
  const heightC = makeCanvas(W, H);

  const mCtx = mapC.getContext('2d');
  const rCtx = roughC.getContext('2d');
  const hCtx = heightC.getContext('2d');

  // V_world = clamp((y + 0.60) / 1.42, 0, 1); waterline y=0 -> V=0.422
  const yBootBot = Math.round((1 - 0.422) * H);
  const yBootTop = Math.round((1 - 0.456) * H);

  // Topsides: weathered Atlantic charcoal-navy steel
  mCtx.fillStyle = '#131d2d';
  mCtx.fillRect(0, 0, W, yBootTop);

  // Steel plate strake variation
  for (let row = 0; row < 6; row++) {
    const py = Math.round((row / 6) * yBootTop);
    const ph = Math.ceil(yBootTop / 6);
    for (let col = 0; col < 28; col++) {
      const px = Math.round((col / 28) * W);
      const pw = Math.ceil(W / 28);
      const jitter = (hash2(col + 11, row + 3) - 0.5) * 7;
      mCtx.fillStyle = `rgb(${19 + jitter}, ${29 + jitter}, ${45 + jitter * 1.2})`;
      mCtx.fillRect(px, py, pw, ph);
    }
  }

  // Crisp off-white boot-top waterline band
  mCtx.fillStyle = '#dde5ef';
  mCtx.fillRect(0, yBootTop, W, yBootBot - yBootTop);

  // Lower hull: deep marine slate-indigo
  mCtx.fillStyle = '#0a1424';
  mCtx.fillRect(0, yBootBot, W, H - yBootBot);

  // Roughness: satin paint above, wet glossy splash band at waterline
  rCtx.fillStyle = '#828282';
  rCtx.fillRect(0, 0, W, yBootTop - 36);
  const splash = rCtx.createLinearGradient(0, yBootTop - 44, 0, yBootBot + 24);
  splash.addColorStop(0, '#828282');
  splash.addColorStop(0.55, '#262626');
  splash.addColorStop(1, '#4f4f4f');
  rCtx.fillStyle = splash;
  rCtx.fillRect(0, yBootTop - 44, W, yBootBot - yBootTop + 68);
  rCtx.fillStyle = '#9c9c9c';
  rCtx.fillRect(0, yBootBot + 24, W, H - (yBootBot + 24));

  // Weld seams heightfield
  hCtx.fillStyle = '#808080';
  hCtx.fillRect(0, 0, W, H);
  hCtx.strokeStyle = '#989898';
  hCtx.lineWidth = 2;
  for (let r = 1; r < 10; r++) {
    const py = Math.round((r / 10) * H);
    hCtx.beginPath(); hCtx.moveTo(0, py); hCtx.lineTo(W, py); hCtx.stroke();
  }
  hCtx.strokeStyle = '#6c6c6c';
  for (let c = 1; c < 36; c++) {
    const px = Math.round((c / 36) * W);
    hCtx.beginPath(); hCtx.moveTo(px, 0); hCtx.lineTo(px, H); hCtx.stroke();
  }

  // Subtle vertical salt-spray streaks from scuppers & hawsepipe
  for (const u of [0.24, 0.44, 0.64, 0.895]) {
    const cx = Math.round(u * W);
    const isHawse = u > 0.88;
    const sy = isHawse ? Math.round(H * 0.22) : Math.round(H * 0.14);
    const len = isHawse ? 260 : 180;
    const g = mCtx.createLinearGradient(cx, sy, cx, sy + len);
    g.addColorStop(0, 'rgba(10, 16, 26, 0.72)');
    g.addColorStop(0.55, 'rgba(165, 186, 210, 0.16)');
    g.addColorStop(1, 'rgba(165, 186, 210, 0)');
    mCtx.fillStyle = g;
    mCtx.fillRect(cx - (isHawse ? 14 : 6), sy, isHawse ? 28 : 12, len);
    if (isHawse) {
      mCtx.fillStyle = '#050911';
      mCtx.beginPath();
      mCtx.ellipse(cx, sy, 18, 25, -0.22, 0, Math.PI * 2);
      mCtx.fill();
    }
  }

  // Plimsoll mark & draft numerals
  const px = Math.round(W * 0.50);
  const py = yBootTop + 18;
  mCtx.strokeStyle = '#eef3fa';
  mCtx.lineWidth = 3.5;
  mCtx.beginPath();
  mCtx.arc(px, py, 16, 0, Math.PI * 2);
  mCtx.moveTo(px - 26, py);
  mCtx.lineTo(px + 26, py);
  mCtx.stroke();

  mCtx.fillStyle = 'rgba(232, 239, 248, 0.88)';
  mCtx.font = '700 18px monospace';
  mCtx.textAlign = 'center';
  for (const dx of [Math.round(W * 0.06), Math.round(W * 0.92)]) {
    mCtx.fillText('12M', dx, yBootTop - 22);
    mCtx.fillText('10M', dx, yBootTop + 4);
    mCtx.fillText('8M', dx, yBootBot + 24);
  }

  mCtx.fillStyle = 'rgba(240, 245, 252, 0.92)';
  mCtx.font = '700 32px sans-serif';
  mCtx.textAlign = 'left';
  mCtx.fillText('MV FORMCEPT', Math.round(W * 0.74), Math.round(H * 0.25));
  mCtx.font = '500 18px monospace';
  mCtx.fillStyle = 'rgba(186, 202, 222, 0.85)';
  mCtx.fillText('IMO 9482710', Math.round(W * 0.74), Math.round(H * 0.29));

  const map = new T.CanvasTexture(mapC);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  const roughnessMap = new T.CanvasTexture(roughC);
  const normalMap = sobelNormalFromHeight(heightC, 2.0, false);

  return { map, roughnessMap, normalMap };
}

export function createContainerAtlas(texLoader) {
  const W = 1024;
  const H = 1024;
  const rows = 8;
  const rowH = H / rows;

  // Authentic muted maritime container fleet liveries (no neon, no terracotta/orange)
  const liveries = [
    { base: '#1a438f', dark: '#112c5f', text: '#eef3fa', code: 'FCPT 40218' },
    { base: '#162338', dark: '#0d1624', text: '#d6e0ec', code: 'SEAU 78304' },
    { base: '#4f76a3', dark: '#375478', text: '#0b1320', code: 'TRLU 51920' },
    { base: '#2c5463', dark: '#1b3842', text: '#e8f0f6', code: 'MAEU 29044' },
    { base: '#344052', dark: '#202836', text: '#dde5ef', code: 'CAIU 88411' },
    { base: '#6e7b8c', dark: '#4f5a69', text: '#0b121c', code: 'OCNU 63412' },
    { base: '#b9c4d1', dark: '#8d99a8', text: '#0e1622', code: 'HLXU 10943' },
    { base: '#e4e9f0', dark: '#b8c1ce', text: '#0d1522', code: 'MSCU 34782' },
  ];

  const mapC = makeCanvas(W, H);
  const roughC = makeCanvas(W, H);
  const mCtx = mapC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  liveries.forEach((liv, i) => {
    const y0 = i * rowH;
    mCtx.fillStyle = liv.base;
    mCtx.fillRect(0, y0, W, rowH);

    // Subtle salt grime gradient along top/bottom steel rails
    const topG = mCtx.createLinearGradient(0, y0, 0, y0 + 20);
    topG.addColorStop(0, 'rgba(10, 14, 22, 0.28)');
    topG.addColorStop(1, 'rgba(10, 14, 22, 0)');
    mCtx.fillStyle = topG;
    mCtx.fillRect(0, y0, W, 20);

    const botG = mCtx.createLinearGradient(0, y0 + rowH - 22, 0, y0 + rowH);
    botG.addColorStop(0, 'rgba(10, 14, 22, 0)');
    botG.addColorStop(1, 'rgba(10, 14, 22, 0.35)');
    mCtx.fillStyle = botG;
    mCtx.fillRect(0, y0 + rowH - 22, W, 22);

    rCtx.fillStyle = '#929292';
    rCtx.fillRect(0, y0, W, rowH);

    for (let x = 32; x < 688; x += 26) {
      mCtx.fillStyle = liv.dark;
      mCtx.globalAlpha = 0.24;
      mCtx.fillRect(x, y0 + 12, 10, rowH - 24);
      mCtx.globalAlpha = 1;
    }

    // End doors + cam locking bars
    mCtx.fillStyle = '#090e18';
    mCtx.fillRect(859, y0 + 8, 4, rowH - 16);
    mCtx.fillStyle = '#aeb9c7';
    for (const bx of [760, 810, 910, 960]) {
      mCtx.fillRect(bx, y0 + 12, 6, rowH - 24);
      rCtx.fillStyle = '#4a4a4a';
      rCtx.fillRect(bx, y0 + 12, 6, rowH - 24);
    }

    // Stencil ISO ID plate
    mCtx.fillStyle = liv.base;
    mCtx.fillRect(490, y0 + 24, 186, 46);
    mCtx.fillStyle = liv.text;
    mCtx.font = '700 18px monospace';
    mCtx.fillText(liv.code, 502, y0 + 46);
    mCtx.font = '600 12px monospace';
    mCtx.fillText('45G1 · 30.4T', 502, y0 + 62);
  });

  const map = new T.CanvasTexture(mapC);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;

  const roughnessMap = new T.CanvasTexture(roughC);
  const normalMap = texLoader.load('assets/corrugated_nor.jpg');
  normalMap.wrapS = normalMap.wrapT = T.RepeatWrapping;
  normalMap.repeat.set(3, 8);
  normalMap.anisotropy = 4;

  return { map, roughnessMap, normalMap };
}

export function createSteelPanelTexture(baseHex = '#cfd8e3', repeatX = 2, repeatY = 2) {
  const S = 512;
  const mapC = makeCanvas(S, S);
  const hC = makeCanvas(S, S);
  const mCtx = mapC.getContext('2d');
  const hCtx = hC.getContext('2d');

  mCtx.fillStyle = baseHex;
  mCtx.fillRect(0, 0, S, S);
  hCtx.fillStyle = '#808080';
  hCtx.fillRect(0, 0, S, S);

  const cols = 4, rows = 4;
  const pw = S / cols, ph = S / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const shade = (hash2(c + 7, r + 13) - 0.5) * 14;
      mCtx.fillStyle = shade >= 0
        ? `rgba(255, 255, 255, ${(shade / 255).toFixed(3)})`
        : `rgba(16, 24, 38, ${(-shade / 140).toFixed(3)})`;
      mCtx.fillRect(c * pw + 2, r * ph + 2, pw - 4, ph - 4);

      // Subtle top highlight / bottom seam crease for panel depth
      mCtx.fillStyle = 'rgba(20, 28, 42, 0.14)';
      mCtx.fillRect(c * pw, r * ph, pw, 2);
      mCtx.fillRect(c * pw, r * ph, 2, ph);

      hCtx.strokeStyle = '#3c3c3c';
      hCtx.lineWidth = 3;
      hCtx.strokeRect(c * pw + 1.5, r * ph + 1.5, pw - 3, ph - 3);
    }
  }

  // Subtle vertical streak weathering
  for (let i = 0; i < 36; i++) {
    const sx = hash2(i, 9) * S;
    const sy = hash2(i, 21) * S;
    const sh = 18 + hash2(i, 31) * 48;
    const g = mCtx.createLinearGradient(0, sy, 0, sy + sh);
    g.addColorStop(0, 'rgba(22, 32, 48, 0.08)');
    g.addColorStop(1, 'rgba(22, 32, 48, 0)');
    mCtx.fillStyle = g;
    mCtx.fillRect(sx, sy, 2, sh);
  }

  const map = new T.CanvasTexture(mapC);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;

  const normalMap = sobelNormalFromHeight(hC, 1.9, true);
  normalMap.wrapS = normalMap.wrapT = T.RepeatWrapping;
  normalMap.repeat.set(repeatX, repeatY);

  return { map, normalMap };
}

export function createQuayTextures(texLoader) {
  const map = texLoader.load('assets/concrete_diff.jpg');
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(24, 10);
  map.anisotropy = 8;

  const normalMap = texLoader.load('assets/concrete_nor.jpg');
  normalMap.wrapS = normalMap.wrapT = T.RepeatWrapping;
  normalMap.repeat.set(24, 10);
  normalMap.anisotropy = 4;

  const corrDiff = texLoader.load('assets/corrugated_diff.jpg');
  corrDiff.colorSpace = T.SRGBColorSpace;
  corrDiff.wrapS = corrDiff.wrapT = T.RepeatWrapping;
  corrDiff.repeat.set(4, 2);

  const corrNor = texLoader.load('assets/corrugated_nor.jpg');
  corrNor.wrapS = corrNor.wrapT = T.RepeatWrapping;
  corrNor.repeat.set(4, 2);

  const steel = createSteelPanelTexture('#bcc7d4', 2, 2);

  return { map, normalMap, corrDiff, corrNor, steelMap: steel.map, steelNor: steel.normalMap };
}

export function createCapillaryNormalMap() {
  const S = 256;
  const heightC = makeCanvas(S, S);
  const hCtx = heightC.getContext('2d');
  const img = hCtx.createImageData(S, S);
  const d = img.data;
  const waves = [
    [2, 3, 0.30, 0.4],
    [-4, 2, 0.24, 1.7],
    [5, -6, 0.18, 2.8],
    [-7, -5, 0.14, 0.9],
    [9, 4, 0.10, 4.1],
    [-11, 8, 0.08, 2.2],
  ];
  const TWO_PI = Math.PI * 2;
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      let val = 0.5;
      for (const [fx, fy, amp, phase] of waves) {
        val += Math.sin(TWO_PI * (fx * u + fy * v) + phase) * amp * 0.45;
      }
      const c = Math.max(0, Math.min(255, Math.round(val * 255)));
      const idx = (y * S + x) * 4;
      d[idx] = d[idx + 1] = d[idx + 2] = c;
      d[idx + 3] = 255;
    }
  }
  hCtx.putImageData(img, 0, 0);
  const tex = sobelNormalFromHeight(heightC, 2.3, true);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  return tex;
}
