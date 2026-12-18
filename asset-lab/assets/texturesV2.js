import * as THREE from 'three';

/**
 * Shared procedural PBR texture library for asset-lab.
 * - All textures are cached by key so builders share GPU handles.
 * - Albedo/emissive maps use SRGBColorSpace; normal/roughness/bump use NoColorSpace.
 * - Anisotropy is capped at 4 for smooth frame rates across desktop & software GL.
 */

const MAX_ANISO = 4;
const cache = new Map();
const tracked = new Set();

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function hash2(x, y, seed = 0) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x, y, periodX, periodY, seed = 0) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const x0 = ((xi % periodX) + periodX) % periodX;
  const x1 = (x0 + 1) % periodX;
  const y0 = ((yi % periodY) + periodY) % periodY;
  const y1 = (y0 + 1) % periodY;
  const a = hash2(x0, y0, seed);
  const b = hash2(x1, y0, seed);
  const c = hash2(x0, y1, seed);
  const d = hash2(x1, y1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function configureTex(canvas, { srgb = false, repeat = true, repeatX = 1, repeatY = 1, flipY = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (repeat && (repeatX !== 1 || repeatY !== 1)) {
    tex.repeat.set(repeatX, repeatY);
  }
  tex.flipY = flipY;
  tex.anisotropy = MAX_ANISO;
  tex.needsUpdate = true;
  tracked.add(tex);
  return tex;
}

function heightCanvasToNormal(heightCanvas, strength = 2.0, periodic = true, repeat = true) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const outC = makeCanvas(w, h);
  const outCtx = outC.getContext('2d');
  const img = outCtx.createImageData(w, h);
  const dst = img.data;

  const sample = (x, y) => {
    const sx = periodic ? ((x % w) + w) % w : Math.max(0, Math.min(w - 1, x));
    const sy = periodic ? ((y % h) + h) % h : Math.max(0, Math.min(h - 1, y));
    return src[(sy * w + sx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);
      const dx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dy = (bl + 2 * b + br) - (tl + 2 * t + tr);
      let nx = -dx * strength;
      let ny = dy * strength;
      let nz = 1.0;
      const inv = 1 / Math.hypot(nx, ny, nz);
      nx *= inv;
      ny *= inv;
      nz *= inv;
      const i = (y * w + x) * 4;
      dst[i] = Math.round((nx * 0.5 + 0.5) * 255);
      dst[i + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      dst[i + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      dst[i + 3] = 255;
    }
  }
  outCtx.putImageData(img, 0, 0);
  return configureTex(outC, { srgb: false, repeat });
}

function getCached(key, builder) {
  let entry = cache.get(key);
  if (!entry) {
    entry = builder();
    cache.set(key, entry);
  }
  return entry;
}

// ---------------------------------------------------------------------------
// 1. Corrugated sheet metal / container rib textures
// ---------------------------------------------------------------------------
export function createCorrugatedTextures() {
  return getCached('corrugated', () => {
    const S = 512;
    const mapC = makeCanvas(S, S);
    const hC = makeCanvas(S, S);
    const rC = makeCanvas(S, S);
    const mg = mapC.getContext('2d');
    const hg = hC.getContext('2d');
    const rg = rC.getContext('2d');
    const rnd = mulberry32(4109);

    const mImg = mg.createImageData(S, S);
    const hImg = hg.createImageData(S, S);
    const rImg = rg.createImageData(S, S);
    const ribs = 16;

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const u = x / S;
        const v = y / S;
        const phase = u * ribs;
        const frac = phase - Math.floor(phase);
        // Trapezoidal corrugation profile with slightly beveled crests & troughs.
        let h;
        if (frac < 0.18) h = frac / 0.18;
        else if (frac < 0.52) h = 1.0;
        else if (frac < 0.7) h = 1.0 - (frac - 0.52) / 0.18;
        else h = 0.0;

        const micro = (smoothNoise(u * 32, v * 32, 32, 32, 3) - 0.5) * 0.07;
        const grime = smoothNoise(u * 12, v * 4, 12, 4, 9) * 0.08;
        const ao = 0.8 + 0.2 * h - grime * (1 - h * 0.5);
        const lum = Math.max(0, Math.min(255, Math.round((ao + micro) * 240)));
        const hv = Math.max(0, Math.min(255, Math.round((h * 0.92 + 0.04 + micro * 0.3) * 255)));
        const rv = Math.max(0, Math.min(255, Math.round((0.52 + (1 - h) * 0.2 + grime * 0.8) * 255)));

        const i = (y * S + x) * 4;
        mImg.data[i] = lum;
        mImg.data[i + 1] = Math.min(255, lum + 2);
        mImg.data[i + 2] = Math.min(255, lum + 5);
        mImg.data[i + 3] = 255;
        hImg.data[i] = hImg.data[i + 1] = hImg.data[i + 2] = hv;
        hImg.data[i + 3] = 255;
        rImg.data[i] = rImg.data[i + 1] = rImg.data[i + 2] = rv;
        rImg.data[i + 3] = 255;
      }
    }
    mg.putImageData(mImg, 0, 0);
    hg.putImageData(hImg, 0, 0);
    rg.putImageData(rImg, 0, 0);

    // Faint vertical streaks along troughs
    for (let k = 0; k < 44; k++) {
      const sx = (Math.floor(rnd() * ribs) + 0.78 + rnd() * 0.14) * (S / ribs);
      const sy = rnd() * S * 0.5;
      const len = 60 + rnd() * 190;
      const gr = mg.createLinearGradient(0, sy, 0, sy + len);
      gr.addColorStop(0, 'rgba(65,55,48,0.12)');
      gr.addColorStop(1, 'rgba(65,55,48,0)');
      mg.fillStyle = gr;
      mg.fillRect(sx, sy, 2 + rnd() * 3, len);
    }

    return {
      map: configureTex(mapC, { srgb: true, repeat: true }),
      normalMap: heightCanvasToNormal(hC, 3.2, true, true),
      roughnessMap: configureTex(rC, { srgb: false, repeat: true }),
    };
  });
}

// ---------------------------------------------------------------------------
// 2. Concrete / sidewalk / quay / plaster variants
// ---------------------------------------------------------------------------
const CONCRETE_PRESETS = {
  quay: { base: [152, 158, 162], var: 22, rough: 0.84, joint: 128, seed: 101, stain: true },
  sidewalk: { base: [188, 180, 165], var: 18, rough: 0.88, joint: 64, seed: 211, stain: false },
  plaster: { base: [224, 217, 203], var: 16, rough: 0.92, joint: 0, seed: 307, stain: true },
  weathered: { base: [128, 126, 118], var: 28, rough: 0.9, joint: 128, seed: 409, stain: true },
  dark: { base: [82, 86, 92], var: 18, rough: 0.88, joint: 128, seed: 521, stain: true },
};

export function createConcreteTextures(variant = 'quay') {
  const key = `concrete:${CONCRETE_PRESETS[variant] ? variant : 'quay'}`;
  return getCached(key, () => {
    const p = CONCRETE_PRESETS[variant] || CONCRETE_PRESETS.quay;
    const S = 512;
    const mapC = makeCanvas(S, S);
    const hC = makeCanvas(S, S);
    const rC = makeCanvas(S, S);
    const mg = mapC.getContext('2d');
    const hg = hC.getContext('2d');
    const rg = rC.getContext('2d');
    const mImg = mg.createImageData(S, S);
    const hImg = hg.createImageData(S, S);
    const rImg = rg.createImageData(S, S);
    const rnd = mulberry32(p.seed * 31 + 7);

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const u = x / S;
        const v = y / S;
        const n1 = smoothNoise(u * 6, v * 6, 6, 6, p.seed);
        const n2 = smoothNoise(u * 18, v * 18, 18, 18, p.seed + 5);
        const n3 = smoothNoise(u * 48, v * 48, 48, 48, p.seed + 11);
        const fbm = (n1 * 0.52 + n2 * 0.31 + n3 * 0.17) - 0.5;
        const grain = (hash2(x, y, p.seed) - 0.5) * 0.08;
        const delta = (fbm + grain * 0.6) * p.var * 2.2;

        const r = Math.max(0, Math.min(255, Math.round(p.base[0] + delta)));
        const g = Math.max(0, Math.min(255, Math.round(p.base[1] + delta * 0.98)));
        const b = Math.max(0, Math.min(255, Math.round(p.base[2] + delta * 0.93)));
        const hv = Math.max(0, Math.min(255, Math.round(128 + (fbm * 0.65 + grain * 0.5) * 140)));
        const rv = Math.max(0, Math.min(255, Math.round((p.rough - fbm * 0.18 + grain * 0.08) * 255)));

        const i = (y * S + x) * 4;
        mImg.data[i] = r;
        mImg.data[i + 1] = g;
        mImg.data[i + 2] = b;
        mImg.data[i + 3] = 255;
        hImg.data[i] = hImg.data[i + 1] = hImg.data[i + 2] = hv;
        hImg.data[i + 3] = 255;
        rImg.data[i] = rImg.data[i + 1] = rImg.data[i + 2] = rv;
        rImg.data[i + 3] = 255;
      }
    }
    mg.putImageData(mImg, 0, 0);
    hg.putImageData(hImg, 0, 0);
    rg.putImageData(rImg, 0, 0);

    // Expansion joints / paver grid
    if (p.joint > 0) {
      mg.fillStyle = 'rgba(28,30,34,0.28)';
      hg.fillStyle = '#404040';
      rg.fillStyle = '#f0f0f0';
      for (let pos = 0; pos < S; pos += p.joint) {
        mg.fillRect(pos, 0, 2, S);
        mg.fillRect(0, pos, S, 2);
        hg.fillRect(pos, 0, 3, S);
        hg.fillRect(0, pos, S, 3);
        rg.fillRect(pos, 0, 2, S);
        rg.fillRect(0, pos, S, 2);
        mg.fillStyle = 'rgba(255,252,244,0.12)';
        mg.fillRect(pos + 2, 0, 1, S);
        mg.fillRect(0, pos + 2, S, 1);
        mg.fillStyle = 'rgba(28,30,34,0.28)';
      }
    }

    // Subtle aggregate specks & weathering patches
    for (let k = 0; k < 220; k++) {
      const px = rnd() * S;
      const py = rnd() * S;
      const rad = 1 + rnd() * 2.5;
      mg.fillStyle = rnd() < 0.5 ? 'rgba(30,28,24,0.08)' : 'rgba(245,242,232,0.08)';
      mg.fillRect(px, py, rad, rad);
    }

    if (p.stain) {
      for (let k = 0; k < 26; k++) {
        const sx = rnd() * S;
        const sy = rnd() * S;
        const sw = 12 + rnd() * 58;
        const sh = 18 + rnd() * 72;
        const gr = mg.createRadialGradient(sx, sy, 2, sx, sy, Math.max(sw, sh) * 0.5);
        gr.addColorStop(0, rnd() < 0.55 ? 'rgba(42,40,36,0.11)' : 'rgba(130,115,92,0.09)');
        gr.addColorStop(1, 'rgba(42,40,36,0)');
        mg.fillStyle = gr;
        mg.fillRect(sx - sw, sy - sh, sw * 2, sh * 2);
      }
    }

    return {
      map: configureTex(mapC, { srgb: true, repeat: true }),
      normalMap: heightCanvasToNormal(hC, 1.85, true, true),
      roughnessMap: configureTex(rC, { srgb: false, repeat: true }),
    };
  });
}

// ---------------------------------------------------------------------------
// 3. Metal / painted steel / weathered hull / galvanized variants
// ---------------------------------------------------------------------------
const METAL_PRESETS = {
  steel: { base: [164, 174, 184], rough: 0.42, streak: 0.11, rust: 0.06, plates: true, seed: 601 },
  brushed: { base: [198, 204, 210], rough: 0.34, streak: 0.18, rust: 0.0, plates: false, seed: 617 },
  painted: { base: [218, 222, 226], rough: 0.48, streak: 0.07, rust: 0.04, plates: true, seed: 643 },
  galvanized: { base: [182, 188, 192], rough: 0.46, streak: 0.09, rust: 0.03, plates: true, seed: 677 },
  rust: { base: [132, 92, 68], rough: 0.78, streak: 0.24, rust: 0.55, plates: true, seed: 701 },
  hull: { base: [228, 232, 238], rough: 0.46, streak: 0.09, rust: 0.12, plates: true, seed: 733 },
};

export function createMetalTextures(variant = 'steel') {
  const safe = METAL_PRESETS[variant] ? variant : 'steel';
  return getCached(`metal:${safe}`, () => {
    const p = METAL_PRESETS[safe];
    const S = 512;
    const mapC = makeCanvas(S, S);
    const rC = makeCanvas(S, S);
    const bC = makeCanvas(S, S);
    const mg = mapC.getContext('2d');
    const rg = rC.getContext('2d');
    const bg = bC.getContext('2d');
    const rnd = mulberry32(p.seed * 19 + 13);

    mg.fillStyle = `rgb(${p.base[0]},${p.base[1]},${p.base[2]})`;
    mg.fillRect(0, 0, S, S);
    const rBase = Math.round(p.rough * 255);
    rg.fillStyle = `rgb(${rBase},${rBase},${rBase})`;
    rg.fillRect(0, 0, S, S);
    bg.fillStyle = '#808080';
    bg.fillRect(0, 0, S, S);

    // Subtle tonal mottling + directional brush/roll marks
    for (let i = 0; i < 420; i++) {
      const y = rnd() * S;
      const len = 40 + rnd() * 200;
      const x = rnd() * S;
      const a = rnd() * p.streak;
      mg.fillStyle = rnd() < 0.5 ? `rgba(255,255,255,${a * 0.55})` : `rgba(24,30,38,${a * 0.7})`;
      mg.fillRect(x, y, len, 1 + rnd() * 1.5);
      rg.fillStyle = rnd() < 0.5 ? `rgba(255,255,255,${a * 0.6})` : `rgba(40,40,40,${a * 0.5})`;
      rg.fillRect(x, y, len, 1.5);
    }

    // Welded steel plate grid + rivets
    if (p.plates) {
      const cols = 4;
      const rows = 4;
      const pw = S / cols;
      const ph = S / rows;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (pw * 0.5);
        for (let c = -1; c <= cols; c++) {
          const px = c * pw + off;
          const py = r * ph;
          const shade = (rnd() - 0.5) * 0.08;
          mg.fillStyle = shade >= 0
            ? `rgba(255,255,255,${shade})`
            : `rgba(14,20,30,${-shade})`;
          mg.fillRect(px + 2, py + 2, pw - 4, ph - 4);
          mg.fillStyle = 'rgba(18,24,32,0.22)';
          mg.fillRect(px, py, pw, 2);
          mg.fillRect(px, py, 2, ph);
          bg.fillStyle = '#484848';
          bg.fillRect(px, py, pw, 2);
          bg.fillRect(px, py, 2, ph);
          bg.fillStyle = '#9c9c9c';
          bg.fillRect(px + 2, py + 2, pw - 2, 1);
          // Subtle weld bead / rivet row
          for (let rv = 14; rv < pw - 8; rv += 24) {
            bg.fillStyle = '#c4c4c4';
            bg.fillRect(px + rv, py + 5, 2.5, 2.5);
            mg.fillStyle = 'rgba(22,28,36,0.2)';
            mg.fillRect(px + rv, py + 6, 2.5, 2.5);
          }
        }
      }
    }

    // Rust & rain streaks
    if (p.rust > 0) {
      const count = Math.round(28 + p.rust * 70);
      for (let i = 0; i < count; i++) {
        const x = rnd() * S;
        const y = rnd() * S * 0.85;
        const h = 18 + rnd() * (60 + p.rust * 80);
        const w = 1.5 + rnd() * (4 + p.rust * 10);
        const gr = mg.createLinearGradient(0, y, 0, y + h);
        gr.addColorStop(0, `rgba(128,62,32,${0.18 + p.rust * 0.35})`);
        gr.addColorStop(0.5, `rgba(150,78,40,${0.09 + p.rust * 0.2})`);
        gr.addColorStop(1, 'rgba(128,62,32,0)');
        mg.fillStyle = gr;
        mg.fillRect(x, y, w, h);
        const rgr = rg.createLinearGradient(0, y, 0, y + h);
        rgr.addColorStop(0, 'rgba(235,235,235,0.65)');
        rgr.addColorStop(1, 'rgba(235,235,235,0)');
        rg.fillStyle = rgr;
        rg.fillRect(x, y, w, h);
      }
    }

    return {
      map: configureTex(mapC, { srgb: true, repeat: true }),
      roughnessMap: configureTex(rC, { srgb: false, repeat: true }),
      bumpMap: configureTex(bC, { srgb: false, repeat: true }),
    };
  });
}

// ---------------------------------------------------------------------------
// 4. Mangalore terracotta roof tile textures
// ---------------------------------------------------------------------------
export function createRoofTileTextures() {
  return getCached('roofTiles', () => {
    const S = 512;
    const mapC = makeCanvas(S, S);
    const bC = makeCanvas(S, S);
    const rC = makeCanvas(S, S);
    const mg = mapC.getContext('2d');
    const bg = bC.getContext('2d');
    const rg = rC.getContext('2d');
    const rnd = mulberry32(9907);

    const cols = 12;
    const rows = 10;
    const cw = S / cols;
    const ch = S / rows;

    const palette = [
      [176, 86, 56],
      [162, 74, 48],
      [188, 99, 66],
      [148, 68, 45],
      [168, 82, 54],
      [156, 77, 52],
    ];

    mg.fillStyle = '#5c2b1c';
    mg.fillRect(0, 0, S, S);
    bg.fillStyle = '#404040';
    bg.fillRect(0, 0, S, S);
    rg.fillStyle = '#d8d8d8';
    rg.fillRect(0, 0, S, S);

    for (let r = 0; r < rows; r++) {
      const y = r * ch;
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x = c * cw + off;
        const base = palette[Math.floor(rnd() * palette.length)];
        const jitter = (rnd() - 0.5) * 18;
        const rr = Math.max(40, Math.min(240, base[0] + jitter));
        const gg = Math.max(25, Math.min(200, base[1] + jitter * 0.65));
        const bb = Math.max(18, Math.min(180, base[2] + jitter * 0.5));

        // Barrel tile highlight curve across width
        const hGrad = mg.createLinearGradient(x, 0, x + cw, 0);
        hGrad.addColorStop(0, `rgb(${Math.round(rr * 0.68)},${Math.round(gg * 0.68)},${Math.round(bb * 0.68)})`);
        hGrad.addColorStop(0.28, `rgb(${Math.min(255, Math.round(rr * 1.12))},${Math.min(255, Math.round(gg * 1.08))},${Math.min(255, Math.round(bb * 1.06))})`);
        hGrad.addColorStop(0.62, `rgb(${Math.round(rr * 0.96)},${Math.round(gg * 0.96)},${Math.round(bb * 0.96)})`);
        hGrad.addColorStop(1, `rgb(${Math.round(rr * 0.58)},${Math.round(gg * 0.58)},${Math.round(bb * 0.58)})`);
        mg.fillStyle = hGrad;
        mg.fillRect(x + 1, y, cw - 2, ch - 2);

        // Top under-lap shadow
        const vGrad = mg.createLinearGradient(0, y, 0, y + ch);
        vGrad.addColorStop(0, 'rgba(32,16,10,0.48)');
        vGrad.addColorStop(0.24, 'rgba(32,16,10,0.08)');
        vGrad.addColorStop(0.85, 'rgba(255,215,180,0.08)');
        vGrad.addColorStop(1, 'rgba(32,16,10,0.52)');
        mg.fillStyle = vGrad;
        mg.fillRect(x + 1, y, cw - 2, ch);

        // Moss / coastal salt weathering patch on occasional tiles
        if (rnd() < 0.22) {
          mg.fillStyle = `rgba(68,78,52,${0.12 + rnd() * 0.16})`;
          mg.fillRect(x + 3 + rnd() * cw * 0.3, y + ch * 0.5, cw * 0.45, ch * 0.42);
        }

        // Bump barrel shape
        const bGrad = bg.createLinearGradient(x, 0, x + cw, 0);
        bGrad.addColorStop(0, '#383838');
        bGrad.addColorStop(0.35, '#efefef');
        bGrad.addColorStop(0.7, '#bdbdbd');
        bGrad.addColorStop(1, '#2c2c2c');
        bg.fillStyle = bGrad;
        bg.fillRect(x + 1, y + 2, cw - 2, ch - 4);
        bg.fillStyle = '#202020';
        bg.fillRect(x, y + ch - 3, cw, 3);

        // Roughness variation (damp moss rougher, glazed dust slightly smoother)
        const rv = Math.round(188 + (rnd() - 0.5) * 44);
        rg.fillStyle = `rgb(${rv},${rv},${rv})`;
        rg.fillRect(x + 1, y, cw - 2, ch - 1);
      }
    }

    return {
      map: configureTex(mapC, { srgb: true, repeat: true }),
      bumpMap: configureTex(bC, { srgb: false, repeat: true }),
      roughnessMap: configureTex(rC, { srgb: false, repeat: true }),
    };
  });
}

// ---------------------------------------------------------------------------
// 5. Coastal Indian / South-Asian town facade atlas (1024x1024, 4 styles x 4 bays)
//    Row 0 (UV v: 0.75..1.00): Warm Cream / Chalk Limewash
//    Row 1 (UV v: 0.50..0.75): Sunlit Ochre / Mustard
//    Row 2 (UV v: 0.25..0.50): Weathered Terracotta / Coral
//    Row 3 (UV v: 0.00..0.25): Coastal Sage / Chalk Blue
// ---------------------------------------------------------------------------
function drawLouveredShutter(g, x, y, w, h, color, slatColor) {
  g.fillStyle = color;
  g.fillRect(x, y, w, h);
  g.fillStyle = 'rgba(0,0,0,0.22)';
  g.strokeStyle = 'rgba(0,0,0,0.32)';
  g.lineWidth = 1.5;
  g.strokeRect(x, y, w, h);
  g.fillStyle = slatColor;
  for (let sy = y + 5; sy < y + h - 4; sy += 6) {
    g.fillRect(x + 3, sy, w - 6, 2.2);
  }
}

function drawAtlasWindow(mg, eg, rg, bg, x, y, w, h, opts, rnd) {
  const { frame, shutter, arch = false, litChance = 0.28, grille = true } = opts;
  const lit = rnd() < litChance;
  const cool = rnd() < 0.22;

  // Cast shadow on plaster from recessed reveal
  mg.fillStyle = 'rgba(42,32,24,0.34)';
  mg.fillRect(x - 6, y - 6, w + 12, h + 12);
  // Crisp white/cream lime plaster trim surround
  mg.fillStyle = 'rgba(248,242,230,0.88)';
  mg.fillRect(x - 9, y - 9, w + 18, h + 14);
  if (arch) {
    mg.beginPath();
    mg.arc(x + w * 0.5, y + 6, w * 0.5 + 9, Math.PI, 0);
    mg.fill();
  }
  // Outer sill projection
  mg.fillStyle = 'rgba(240,232,216,0.92)';
  mg.fillRect(x - 13, y + h + 4, w + 26, 7);
  mg.fillStyle = 'rgba(40,30,22,0.32)';
  mg.fillRect(x - 12, y + h + 11, w + 24, 5);

  // Window frame cavity
  mg.fillStyle = frame;
  mg.fillRect(x - 3, y - 3, w + 6, h + 6);
  if (arch) {
    mg.beginPath();
    mg.arc(x + w * 0.5, y + 6, w * 0.5 + 3, Math.PI, 0);
    mg.fill();
  }

  // Interior glass pane
  mg.save();
  mg.beginPath();
  if (arch) {
    mg.moveTo(x, y + h);
    mg.lineTo(x, y + 6);
    mg.arc(x + w * 0.5, y + 6, w * 0.5, Math.PI, 0);
    mg.lineTo(x + w, y + h);
    mg.closePath();
  } else {
    mg.rect(x, y, w, h);
  }
  mg.clip();

  const grad = mg.createLinearGradient(x, y, x + w * 0.25, y + h);
  if (lit) {
    if (cool) {
      grad.addColorStop(0, '#eef7f4');
      grad.addColorStop(0.55, '#bdd9d8');
      grad.addColorStop(1, '#7ea0a8');
    } else {
      grad.addColorStop(0, '#ffe8b4');
      grad.addColorStop(0.55, '#f0b96a');
      grad.addColorStop(1, '#9c6230');
    }
  } else {
    grad.addColorStop(0, '#5d7486');
    grad.addColorStop(0.45, '#344859');
    grad.addColorStop(1, '#1b2936');
  }
  mg.fillStyle = grad;
  mg.fillRect(x, y - w * 0.5, w, h + w * 0.5);

  // Subtle sky reflection slash
  mg.fillStyle = lit ? 'rgba(255,244,218,0.16)' : 'rgba(186,214,234,0.16)';
  mg.beginPath();
  mg.moveTo(x + w * 0.14, y - w * 0.4);
  mg.lineTo(x + w * 0.46, y - w * 0.4);
  mg.lineTo(x + w * 0.1, y + h);
  mg.lineTo(x - w * 0.1, y + h);
  mg.closePath();
  mg.fill();

  // Curtains
  if (lit && rnd() < 0.65) {
    mg.fillStyle = 'rgba(66,40,22,0.34)';
    mg.fillRect(x, y - 4, w * 0.22, h + 6);
    mg.fillRect(x + w * 0.78, y - 4, w * 0.22, h + 6);
  }

  // Mullions & decorative fanlight
  mg.fillStyle = frame;
  mg.fillRect(x + w * 0.5 - 2, y - w * 0.5, 4, h + w * 0.5);
  mg.fillRect(x, y + h * 0.42, w, 3.5);
  if (arch) {
    mg.strokeStyle = frame;
    mg.lineWidth = 2.5;
    mg.beginPath();
    mg.moveTo(x, y + 6);
    mg.lineTo(x + w, y + 6);
    mg.stroke();
    for (let k = 1; k <= 3; k++) {
      const a = (Math.PI * k) / 4;
      mg.beginPath();
      mg.moveTo(x + w * 0.5, y + 6);
      mg.lineTo(x + w * 0.5 + Math.cos(Math.PI + a) * w * 0.5, y + 6 + Math.sin(Math.PI + a) * w * 0.5);
      mg.stroke();
    }
  }

  // Wrought-iron security grille bars
  if (grille) {
    mg.fillStyle = 'rgba(26,28,32,0.52)';
    for (let gx = x + 12; gx < x + w - 8; gx += 14) {
      mg.fillRect(gx, y + 6, 1.5, h - 6);
    }
  }
  mg.restore();

  // Louvered wooden shutters flanked left & right
  const sw = Math.round(w * 0.36);
  drawLouveredShutter(mg, x - 9 - sw, y, sw, h, shutter, 'rgba(28,22,18,0.42)');
  drawLouveredShutter(mg, x + w + 9, y, sw, h, shutter, 'rgba(28,22,18,0.42)');

  // Roughness: glossy glass, satin frame, matte surround
  rg.fillStyle = '#383838';
  rg.fillRect(x, y, w, h);
  rg.fillStyle = '#9e9e9e';
  rg.fillRect(x - 9 - sw, y, sw, h);
  rg.fillRect(x + w + 9, y, sw, h);

  // Bump: deeply recessed cavity, raised trim/shutters
  bg.fillStyle = '#d8d8d8';
  bg.fillRect(x - 10, y - 10, w + 20, h + 16);
  bg.fillStyle = '#c4c4c4';
  bg.fillRect(x - 9 - sw, y, sw, h);
  bg.fillRect(x + w + 9, y, sw, h);
  bg.fillStyle = '#262626';
  bg.fillRect(x, y, w, h);

  // Emissive warm interior glow for golden/blue hour
  if (lit) {
    const eGrad = eg.createLinearGradient(x, y, x, y + h);
    if (cool) {
      eGrad.addColorStop(0, '#c7e8e6');
      eGrad.addColorStop(0.6, '#7cb4ba');
      eGrad.addColorStop(1, '#31545c');
    } else {
      eGrad.addColorStop(0, '#ffdc99');
      eGrad.addColorStop(0.55, '#f0a64b');
      eGrad.addColorStop(1, '#85471c');
    }
    eg.save();
    eg.beginPath();
    if (arch) {
      eg.moveTo(x, y + h);
      eg.lineTo(x, y + 6);
      eg.arc(x + w * 0.5, y + 6, w * 0.5, Math.PI, 0);
      eg.lineTo(x + w, y + h);
      eg.closePath();
    } else {
      eg.rect(x, y, w, h);
    }
    eg.fillStyle = eGrad;
    eg.fill();
    eg.fillStyle = '#000000';
    eg.fillRect(x + w * 0.5 - 2, y - w * 0.5, 4, h + w * 0.5);
    eg.fillRect(x, y + h * 0.42, w, 3.5);
    if (rnd() < 0.65) {
      eg.fillStyle = 'rgba(0,0,0,0.58)';
      eg.fillRect(x, y - 4, w * 0.2, h + 6);
      eg.fillRect(x + w * 0.8, y - 4, w * 0.2, h + 6);
    }
    eg.restore();
  }
}

export const CITY_FACADE_ROWS = 4;
export const CITY_FACADE_COLS = 4;

export function createCityFacadeAtlas() {
  return getCached('cityFacadeAtlas', () => {
    const W = 1024;
    const H = 1024;
    const rowH = H / CITY_FACADE_ROWS;
    const colW = W / CITY_FACADE_COLS;

    const mapC = makeCanvas(W, H);
    const emC = makeCanvas(W, H);
    const rC = makeCanvas(W, H);
    const bC = makeCanvas(W, H);

    const mg = mapC.getContext('2d');
    const eg = emC.getContext('2d');
    const rg = rC.getContext('2d');
    const bg = bC.getContext('2d');

    eg.fillStyle = '#000000';
    eg.fillRect(0, 0, W, H);
    rg.fillStyle = '#e4e4e4';
    rg.fillRect(0, 0, W, H);
    bg.fillStyle = '#868686';
    bg.fillRect(0, 0, W, H);

    // 4 harmonious South-Asian / Portuguese-Indian coastal limewash palettes
    const styles = [
      { base: '#ede2cd', shade: '#dcd0b8', frame: '#3d2f24', shutter: '#2a5a4d', arch: true, accent: '#c9b898', seed: 1103 }, // Cream / Chalk
      { base: '#e2b561', shade: '#c99a48', frame: '#3e2d1e', shutter: '#1e5c62', arch: true, accent: '#f3e5c7', seed: 2207 }, // Sunlit Ochre
      { base: '#cb7b61', shade: '#b2634b', frame: '#3a2b25', shutter: '#dfd2bb', arch: false, accent: '#f2e6d5', seed: 3313 }, // Terracotta Coral
      { base: '#8eb1a7', shade: '#74988e', frame: '#323c3a', shutter: '#f1e7d5', arch: false, accent: '#f0eadb', seed: 4421 }, // Coastal Sage/Blue
    ];

    styles.forEach((st, row) => {
      const y0 = row * rowH;
      const rnd = mulberry32(st.seed);

      // Limewash plaster base
      mg.fillStyle = st.base;
      mg.fillRect(0, y0, W, rowH);

      // Organic mottled limewash washes & vertical monsoon grime streaks
      for (let k = 0; k < 120; k++) {
        const px = rnd() * W;
        const py = y0 + rnd() * rowH;
        const pw = 10 + rnd() * 54;
        const ph = 20 + rnd() * 96;
        mg.fillStyle = rnd() < 0.5
          ? `rgba(255,250,238,${0.03 + rnd() * 0.08})`
          : `rgba(72,56,42,${0.03 + rnd() * 0.07})`;
        mg.fillRect(px, py, pw, ph);
        bg.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(40,40,40,0.06)';
        bg.fillRect(px, py, pw * 0.6, ph * 0.4);
      }

      // Top soffit shadow + subtle rising damp at floor line
      const topGr = mg.createLinearGradient(0, y0, 0, y0 + 28);
      topGr.addColorStop(0, 'rgba(42,32,22,0.34)');
      topGr.addColorStop(1, 'rgba(42,32,22,0)');
      mg.fillStyle = topGr;
      mg.fillRect(0, y0, W, 28);

      const botGr = mg.createLinearGradient(0, y0 + rowH - 52, 0, y0 + rowH);
      botGr.addColorStop(0, 'rgba(54,44,34,0)');
      botGr.addColorStop(1, 'rgba(54,44,34,0.28)');
      mg.fillStyle = botGr;
      mg.fillRect(0, y0 + rowH - 52, W, 52);

      // Horizontal cornice & dado plaster moldings
      mg.fillStyle = st.accent;
      mg.fillRect(0, y0 + 4, W, 10);
      mg.fillRect(0, y0 + rowH - 16, W, 16);
      mg.fillStyle = 'rgba(40,30,20,0.24)';
      mg.fillRect(0, y0 + 14, W, 4);
      mg.fillRect(0, y0 + rowH - 19, W, 3);
      bg.fillStyle = '#cfcfcf';
      bg.fillRect(0, y0 + 4, W, 10);
      bg.fillRect(0, y0 + rowH - 16, W, 16);

      // 4 distinct architectural bays per row
      for (let col = 0; col < CITY_FACADE_COLS; col++) {
        const x0 = col * colW;
        // Fluted plaster pilasters between bays
        mg.fillStyle = st.accent;
        mg.fillRect(x0, y0 + 14, 16, rowH - 30);
        mg.fillStyle = 'rgba(40,30,22,0.18)';
        mg.fillRect(x0 + 16, y0 + 14, 4, rowH - 30);
        bg.fillStyle = '#bdbdbd';
        bg.fillRect(x0, y0 + 14, 16, rowH - 30);

        const isBalconyDoor = (col === 1 || (row % 2 === 1 && col === 3));
        if (isBalconyDoor) {
          // Tall French balcony door pair
          drawAtlasWindow(
            mg, eg, rg, bg,
            x0 + 82, y0 + 54, 92, 168,
            { frame: st.frame, shutter: st.shutter, arch: st.arch, litChance: 0.42, grille: false },
            rnd
          );
          // Subtle damp streaks beneath sill
          const sg = mg.createLinearGradient(0, y0 + 228, 0, y0 + 252);
          sg.addColorStop(0, 'rgba(58,46,36,0.22)');
          sg.addColorStop(1, 'rgba(58,46,36,0)');
          mg.fillStyle = sg;
          mg.fillRect(x0 + 78, y0 + 228, 100, 24);
        } else {
          // Classic coastal casement window with chajja drip shadow above
          mg.fillStyle = 'rgba(42,32,22,0.28)';
          mg.fillRect(x0 + 56, y0 + 48, 144, 14);
          drawAtlasWindow(
            mg, eg, rg, bg,
            x0 + 84, y0 + 72, 88, 118,
            { frame: st.frame, shutter: st.shutter, arch: st.arch && col !== 2, litChance: 0.38, grille: true },
            rnd
          );
          // Optional subtle wall drain/AC unit box below window
          if (rnd() < 0.35) {
            const ax = x0 + 96;
            const ay = y0 + 206;
            mg.fillStyle = 'rgba(34,30,26,0.25)';
            mg.fillRect(ax + 3, ay + 22, 54, 5);
            mg.fillStyle = '#cfcdc4';
            mg.fillRect(ax, ay, 54, 22);
            mg.fillStyle = '#5a6066';
            for (let gx = ax + 6; gx < ax + 48; gx += 6) {
              mg.fillRect(gx, ay + 4, 3, 14);
            }
          }
        }
      }
    });

    return {
      map: configureTex(mapC, { srgb: true, repeat: true }),
      emissiveMap: configureTex(emC, { srgb: true, repeat: true }),
      roughnessMap: configureTex(rC, { srgb: false, repeat: true }),
      bumpMap: configureTex(bC, { srgb: false, repeat: true }),
    };
  });
}

// ---------------------------------------------------------------------------
// 6. Varied coastal harbor shopfront atlas (1024x512, 2 rows x 4 columns = 8 shops)
// ---------------------------------------------------------------------------
export const SHOPFRONT_COLS = 4;
export const SHOPFRONT_ROWS = 2;

const SHOP_SPECS = [
  { name: 'MARINA CHAI', sub: 'FILTER COFFEE · SNACKS', board: '#17484f', ink: '#f7ead0', wall: '#e4d8c2', mode: 'open', awning: ['#c95d40', '#f6ecda'] },
  { name: 'DECCAN BAKERY', sub: 'PUFFS · CAKES · RUSKS', board: '#7c2e28', ink: '#fff1d6', wall: '#e0d2bc', mode: 'glass', awning: ['#8c362c', '#f7ecda'] },
  { name: 'HARBOUR BOOKS', sub: 'MAPS · CHARTS · NOVELS', board: '#204538', ink: '#f2e8cf', wall: '#d7cab3', mode: 'glass', awning: ['#255847', '#efe5d0'] },
  { name: 'MALABAR SPICE', sub: 'PEPPER · TEA · PICKLES', board: '#9f6122', ink: '#fff5df', wall: '#e6d7be', mode: 'open', awning: ['#b87328', '#f8efdd'] },
  { name: 'BAYSIDE CAFE', sub: 'SEAFOOD · FRESH LIME', board: '#1d3654', ink: '#e7f1f6', wall: '#d5c9b8', mode: 'open', awning: ['#224e6e', '#f4ede0'] },
  { name: 'CORAL TAILORS', sub: 'LINEN · ALTERATIONS', board: '#5c3c55', ink: '#f7ebe2', wall: '#ded2bf', mode: 'half', awning: ['#754769', '#f5ece2'] },
  { name: 'PORT PHARMA', sub: 'CHEMIST · 24 HOURS', board: '#eee9df', ink: '#7c2d2a', wall: '#dcd4c5', mode: 'glass', awning: ['#2d6b62', '#f3efe6'] },
  { name: 'ANCHOR MART', sub: 'PROVISIONS · ICE', board: '#395260', ink: '#f4e6c7', wall: '#d9d0be', mode: 'shutter', awning: ['#3f6172', '#ede5d5'] },
];

export function createShopfrontAtlas() {
  return getCached('shopfrontAtlas', () => {
    const W = 1024;
    const H = 512;
    const cw = W / SHOPFRONT_COLS;
    const ch = H / SHOPFRONT_ROWS;

    const mapC = makeCanvas(W, H);
    const emC = makeCanvas(W, H);
    const mg = mapC.getContext('2d');
    const eg = emC.getContext('2d');
    const rnd = mulberry32(7717);

    eg.fillStyle = '#000000';
    eg.fillRect(0, 0, W, H);

    SHOP_SPECS.forEach((spec, idx) => {
      const col = idx % SHOPFRONT_COLS;
      const row = Math.floor(idx / SHOPFRONT_COLS);
      const x = col * cw;
      const y = row * ch;

      // Plaster bay wall & side piers
      mg.fillStyle = spec.wall;
      mg.fillRect(x, y, cw, ch);
      mg.fillStyle = 'rgba(42,34,26,0.22)';
      mg.fillRect(x, y, 10, ch);
      mg.fillRect(x + cw - 10, y, 10, ch);
      mg.fillStyle = 'rgba(255,250,240,0.28)';
      mg.fillRect(x + 10, y, 4, ch - 18);

      // Signboard
      const sx = x + 16;
      const sy = y + 12;
      const sw = cw - 32;
      const sh = 50;
      mg.fillStyle = 'rgba(26,20,16,0.34)';
      mg.fillRect(sx + 3, sy + 4, sw, sh);
      mg.fillStyle = spec.board;
      mg.fillRect(sx, sy, sw, sh);
      mg.strokeStyle = 'rgba(255,238,200,0.52)';
      mg.lineWidth = 2;
      mg.strokeRect(sx + 3, sy + 3, sw - 6, sh - 6);

      mg.fillStyle = spec.ink;
      mg.textAlign = 'center';
      mg.textBaseline = 'middle';
      mg.font = '800 22px Arial, sans-serif';
      mg.fillText(spec.name, x + cw * 0.5, sy + 21, sw - 16);
      mg.globalAlpha = 0.86;
      mg.font = '600 9.5px Arial, sans-serif';
      mg.fillText(spec.sub, x + cw * 0.5, sy + 39, sw - 14);
      mg.globalAlpha = 1;

      // Subtle sign backlight in emissive
      eg.fillStyle = 'rgba(255,220,168,0.18)';
      eg.fillRect(sx + 4, sy + 4, sw - 8, sh - 8);
      eg.fillStyle = 'rgba(255,232,190,0.55)';
      eg.textAlign = 'center';
      eg.textBaseline = 'middle';
      eg.font = '800 22px Arial, sans-serif';
      eg.fillText(spec.name, x + cw * 0.5, sy + 21, sw - 16);

      // Awning valence band (pairs visually with 3D angled awnings)
      const ay = sy + sh + 4;
      const ah = 14;
      const stripes = 8;
      for (let k = 0; k < stripes; k++) {
        mg.fillStyle = spec.awning[k % 2];
        mg.fillRect(sx - 2 + k * ((sw + 4) / stripes), ay, (sw + 4) / stripes + 0.5, ah);
      }
      mg.fillStyle = 'rgba(20,16,12,0.34)';
      mg.fillRect(sx - 2, ay + ah, sw + 4, 5);

      // Shop opening recess
      const ox = x + 22;
      const oy = y + 92;
      const ow = cw - 44;
      const oh = ch - 110;

      mg.save();
      mg.beginPath();
      mg.rect(ox, oy, ow, oh);
      mg.clip();

      if (spec.mode === 'open') {
        const g = mg.createLinearGradient(0, oy, 0, oy + oh);
        g.addColorStop(0, '#241a14');
        g.addColorStop(0.32, '#5c3c24');
        g.addColorStop(0.75, '#c48642');
        g.addColorStop(1, '#754822');
        mg.fillStyle = g;
        mg.fillRect(ox, oy, ow, oh);

        const goods = ['#c2583d', '#d8a644', '#4e8a70', '#3d6d96', '#e8dbc0', '#965c44'];
        for (let r = 0; r < 3; r++) {
          const shelfY = oy + 32 + r * 30;
          mg.fillStyle = 'rgba(34,22,14,0.8)';
          mg.fillRect(ox + 8, shelfY, ow - 16, 4);
          for (let k = 0; k < 7; k++) {
            mg.fillStyle = goods[Math.floor(rnd() * goods.length)];
            const gw = 10 + rnd() * 14;
            const gh = 10 + rnd() * 13;
            mg.fillRect(ox + 12 + k * ((ow - 24) / 7), shelfY - gh, gw, gh);
          }
        }
        // Counter silhouette
        mg.fillStyle = 'rgba(26,18,14,0.88)';
        mg.fillRect(ox + 10, oy + oh - 30, ow - 20, 30);
        // Pendant lamps
        for (let k = 0; k < 2; k++) {
          const bx = ox + ow * (0.33 + k * 0.34);
          const by = oy + 20;
          mg.fillStyle = '#ffe7ba';
          mg.beginPath();
          mg.arc(bx, by, 4.5, 0, Math.PI * 2);
          mg.fill();
          eg.fillStyle = '#ffcb80';
          eg.beginPath();
          eg.arc(bx, by, 6, 0, Math.PI * 2);
          eg.fill();
        }
        const egr = eg.createLinearGradient(0, oy, 0, oy + oh);
        egr.addColorStop(0, 'rgba(130,72,28,0.22)');
        egr.addColorStop(0.55, 'rgba(255,188,104,0.78)');
        egr.addColorStop(1, 'rgba(180,104,42,0.4)');
        eg.fillStyle = egr;
        eg.fillRect(ox, oy, ow, oh);
        eg.fillStyle = 'rgba(0,0,0,0.65)';
        eg.fillRect(ox + 10, oy + oh - 30, ow - 20, 30);
      } else if (spec.mode === 'glass') {
        const g = mg.createLinearGradient(ox, oy, ox + ow, oy + oh);
        g.addColorStop(0, '#96b3c2');
        g.addColorStop(0.45, '#526f82');
        g.addColorStop(1, '#263847');
        mg.fillStyle = g;
        mg.fillRect(ox, oy, ow, oh);
        // Warm recessed display tint
        mg.fillStyle = 'rgba(244,196,126,0.34)';
        mg.fillRect(ox + 14, oy + 24, ow - 28, oh - 40);
        // Diagonal glass reflection
        mg.fillStyle = 'rgba(232,244,252,0.24)';
        mg.beginPath();
        mg.moveTo(ox + 18, oy);
        mg.lineTo(ox + 68, oy);
        mg.lineTo(ox + 26, oy + oh);
        mg.lineTo(ox - 12, oy + oh);
        mg.closePath();
        mg.fill();
        // Door & mullions
        mg.fillStyle = '#2d3238';
        mg.fillRect(ox + ow * 0.5 - 2, oy, 4, oh);
        mg.fillRect(ox, oy + oh * 0.72, ow, 3);
        eg.fillStyle = 'rgba(255,204,132,0.42)';
        eg.fillRect(ox + 10, oy + 14, ow - 20, oh - 24);
        eg.fillStyle = '#000';
        eg.fillRect(ox + ow * 0.5 - 2, oy, 4, oh);
      } else if (spec.mode === 'half') {
        const g = mg.createLinearGradient(0, oy, 0, oy + oh);
        g.addColorStop(0, '#6a7074');
        g.addColorStop(0.48, '#8a8f92');
        g.addColorStop(0.5, '#3b291d');
        g.addColorStop(1, '#ad743e');
        mg.fillStyle = g;
        mg.fillRect(ox, oy, ow, oh);
        mg.fillStyle = 'rgba(30,32,36,0.4)';
        for (let yy = oy + 5; yy < oy + oh * 0.48; yy += 7) mg.fillRect(ox, yy, ow, 2);
        mg.fillStyle = 'rgba(240,236,226,0.4)';
        mg.fillRect(ox, oy + oh * 0.48, ow, 3);
        eg.fillStyle = 'rgba(245,172,90,0.62)';
        eg.fillRect(ox, oy + oh * 0.52, ow, oh * 0.48);
      } else {
        // Rolled shutter with tasteful maritime stencil
        const g = mg.createLinearGradient(ox, oy, ox + ow, oy + oh);
        g.addColorStop(0, '#858b90');
        g.addColorStop(0.5, '#686f75');
        g.addColorStop(1, '#7e8488');
        mg.fillStyle = g;
        mg.fillRect(ox, oy, ow, oh);
        mg.fillStyle = 'rgba(28,32,36,0.36)';
        for (let yy = oy + 4; yy < oy + oh; yy += 7) mg.fillRect(ox, yy, ow, 2);
        mg.fillStyle = 'rgba(248,242,230,0.16)';
        for (let yy = oy + 7; yy < oy + oh; yy += 14) mg.fillRect(ox, yy, ow, 1.5);
        mg.fillStyle = 'rgba(220,178,94,0.72)';
        mg.fillRect(ox + ow * 0.25, oy + oh * 0.34, ow * 0.5, oh * 0.22);
        mg.fillStyle = '#395260';
        mg.font = '700 11px Arial, sans-serif';
        mg.fillText('OPEN 07–21', ox + ow * 0.5, oy + oh * 0.45);
      }
      mg.restore();

      // Recessed timber/iron surround + stone plinth step
      mg.strokeStyle = 'rgba(42,34,26,0.76)';
      mg.lineWidth = 5;
      mg.strokeRect(ox, oy, ow, oh);
      mg.fillStyle = 'rgba(54,48,42,0.6)';
      mg.fillRect(x, y + ch - 18, cw, 18);
      mg.fillStyle = 'rgba(255,250,240,0.16)';
      mg.fillRect(x, y + ch - 18, cw, 2);
    });

    return {
      map: configureTex(mapC, { srgb: true, repeat: true }),
      emissiveMap: configureTex(emC, { srgb: true, repeat: true }),
    };
  });
}

// ---------------------------------------------------------------------------
// 7. Container livery atlas (1024x1024, 8 rows matching existing harbor layout)
// ---------------------------------------------------------------------------
const CONTAINER_FLEET = [
  ['#6ca3b3', '#235670', '#f7f4eb', 'MAERSK', 'MSKU 482761 4'],
  ['#394250', '#161e2b', '#f2cf22', 'MSC', 'MSCU 638751 2'],
  ['#173475', '#0a1b47', '#f7f4eb', 'CMA CGM', 'CMAU 947261 5'],
  ['#a84b49', '#5a262a', '#f7f4eb', 'HAPAG-LLOYD', 'HLXU 482715 6'],
  ['#157c68', '#0a443b', '#f7f4eb', 'EVERGREEN', 'EISU 631452 8'],
  ['#a43963', '#631438', '#f7f4eb', 'ONE', 'ONEU 729104 1'],
  ['#3d4a66', '#101d3c', '#f7f4eb', 'COSCO', 'COSU 381264 9'],
  ['#123270', '#07173a', '#8fd6ff', 'FORMCEPT', 'FCPT 347820 1'],
];

export function createContainerLiveryAtlas() {
  return getCached('containerLiveryAtlas', () => {
    const W = 1024;
    const H = 1024;
    const rows = CONTAINER_FLEET.length;
    const rowH = H / rows;

    const mapC = makeCanvas(W, H);
    const rC = makeCanvas(W, H);
    const hC = makeCanvas(W, H);
    const mg = mapC.getContext('2d');
    const rg = rC.getContext('2d');
    const hg = hC.getContext('2d');
    const rnd = mulberry32(5527);

    // Base corrugation height across full atlas
    const hImg = hg.createImageData(W, H);
    for (let y = 0; y < H; y++) {
      const localY = y % rowH;
      const onRail = localY < 10 || localY > rowH - 10;
      for (let x = 0; x < W; x++) {
        let hv = 128;
        if (!onRail && x < 606) {
          const rib = (x / 10) % 1;
          hv = rib < 0.2 ? 90 + rib * 420 : rib < 0.55 ? 174 : rib < 0.75 ? 174 - (rib - 0.55) * 420 : 90;
        } else if (x >= 606 && x < 810) {
          hv = (x % 96 < 8 || x % 96 > 88) ? 168 : 122;
        } else if (onRail) {
          hv = 192;
        }
        const i = (y * W + x) * 4;
        hImg.data[i] = hImg.data[i + 1] = hImg.data[i + 2] = Math.round(hv);
        hImg.data[i + 3] = 255;
      }
    }
    hg.putImageData(hImg, 0, 0);

    CONTAINER_FLEET.forEach(([base, shadow, ink, name, serial], i) => {
      const y = i * rowH;
      mg.save();
      mg.translate(0, y);

      mg.fillStyle = base;
      mg.fillRect(0, 0, W, rowH);
      rg.fillStyle = '#a4a4a4';
      rg.fillRect(0, y, W, rowH);

      // Subtle sun-fade & rail shadow
      const g = mg.createLinearGradient(0, 0, 0, rowH);
      g.addColorStop(0, 'rgba(14,18,22,0.34)');
      g.addColorStop(0.09, 'rgba(255,248,232,0.12)');
      g.addColorStop(0.68, 'rgba(255,240,210,0.02)');
      g.addColorStop(1, 'rgba(20,18,16,0.32)');
      mg.fillStyle = g;
      mg.fillRect(0, 0, 1000, rowH);

      // Subtle corrugated shading on long wall (x: 0..606)
      for (let rx = 0; rx < 606; rx += 10) {
        mg.fillStyle = 'rgba(0,0,0,0.075)';
        mg.fillRect(rx, 10, 3, rowH - 20);
        mg.fillStyle = 'rgba(255,255,255,0.05)';
        mg.fillRect(rx + 4, 10, 2, rowH - 20);
      }

      // Crisp brand mark + typography (clean unstretched aspect)
      mg.save();
      mg.fillStyle = ink;
      mg.beginPath();
      mg.moveTo(28, 66);
      mg.lineTo(42, 34);
      mg.lineTo(54, 34);
      mg.lineTo(40, 66);
      mg.closePath();
      mg.moveTo(46, 66);
      mg.lineTo(59, 36);
      mg.lineTo(66, 48);
      mg.lineTo(58, 66);
      mg.closePath();
      mg.fill();

      mg.textBaseline = 'middle';
      mg.font = name.length > 9 ? '800 32px Arial, sans-serif' : '800 38px Arial, sans-serif';
      mg.fillText(name, 78, 52, 348);

      // Serial & ISO codes
      mg.font = '700 13px monospace';
      mg.fillText(serial, 446, 36, 138);
      mg.fillText('45G1', 446, 54);
      mg.fillRect(446, 63, 36, 2);
      mg.font = '600 9px monospace';
      mg.fillText('MAX GR 30480 KG', 446, 98, 138);
      mg.restore();

      // End breather vents
      for (const vx of [14, 586]) {
        mg.fillStyle = shadow;
        mg.fillRect(vx, 14, 12, 16);
      }

      // Double doors (x: 606..810)
      mg.fillStyle = shadow;
      mg.fillRect(706, 4, 4, rowH - 8);
      for (const dx of [620, 718]) {
        mg.strokeStyle = shadow;
        mg.lineWidth = 2;
        for (const sy of [16, 42, 68, 94]) mg.strokeRect(dx, sy, 76, 16);
      }
      // Locking bars
      mg.fillStyle = '#aeb4b8';
      for (const bx of [632, 682, 728, 780]) {
        mg.fillRect(bx, 6, 3.5, rowH - 12);
        for (const py of [10, 38, 86, 114]) mg.fillRect(bx - 3, py, 9.5, 2.5);
      }
      mg.fillStyle = ink;
      mg.font = '700 10px monospace';
      mg.fillText(serial.slice(0, 4), 736, 34);
      mg.fillText(serial.slice(5), 736, 48);

      // Subtle corner scuffing & edge rust
      for (let n = 0; n < 240; n++) {
        const sx = rnd() * 996;
        const nearEdge = rnd() ** 2.2 * 24;
        const sy = rnd() < 0.5 ? nearEdge : rowH - nearEdge;
        mg.fillStyle = rnd() < 0.7 ? 'rgba(68,42,26,0.34)' : 'rgba(232,226,210,0.42)';
        mg.fillRect(sx, sy, 1 + rnd() * 6, 1.2);
      }

      // Roof & steel corner castings strip (x: 810..1024)
      mg.fillStyle = '#9aa4a4';
      mg.fillRect(996, 0, 16, rowH);
      rg.fillStyle = '#6c6c6c';
      rg.fillRect(996, y, 16, rowH);
      mg.fillStyle = shadow;
      mg.fillRect(1012, 0, 12, rowH);

      mg.restore();
    });

    return {
      map: configureTex(mapC, { srgb: true, repeat: false }),
      roughnessMap: configureTex(rC, { srgb: false, repeat: false }),
      normalMap: heightCanvasToNormal(hC, 1.9, false, false),
    };
  });
}

// ---------------------------------------------------------------------------
// 8. Quay markings & berth sign textures
// ---------------------------------------------------------------------------
export function createMarkingTextures() {
  return getCached('markings', () => {
    // Apron / quay deck markings strip (1024x512)
    const qc = makeCanvas(1024, 512);
    const qg = qc.getContext('2d');
    const rnd = mulberry32(3191);

    qg.fillStyle = '#5c6268';
    qg.fillRect(0, 0, 1024, 512);

    // Subtle concrete mottling
    for (let i = 0; i < 420; i++) {
      qg.fillStyle = rnd() < 0.5 ? 'rgba(255,252,244,0.04)' : 'rgba(18,22,28,0.08)';
      qg.fillRect(rnd() * 1024, rnd() * 512, 16 + rnd() * 64, 6 + rnd() * 24);
    }

    // Yellow/black diagonal hazard edge band along waterside
    qg.save();
    qg.beginPath();
    qg.rect(0, 446, 1024, 34);
    qg.clip();
    qg.fillStyle = '#d4a63a';
    qg.fillRect(0, 446, 1024, 34);
    qg.fillStyle = '#25292e';
    for (let x = -40; x < 1080; x += 48) {
      qg.beginPath();
      qg.moveTo(x, 480);
      qg.lineTo(x + 22, 446);
      qg.lineTo(x + 44, 446);
      qg.lineTo(x + 22, 480);
      qg.closePath();
      qg.fill();
    }
    qg.restore();

    // Recessed crane rail lines
    for (const ry of [124, 378]) {
      qg.fillStyle = '#2a2e33';
      qg.fillRect(0, ry - 7, 1024, 14);
      qg.fillStyle = '#9aa2a8';
      qg.fillRect(0, ry - 2, 1024, 4);
      qg.fillStyle = 'rgba(212,166,58,0.58)';
      qg.fillRect(0, ry - 15, 1024, 3);
      qg.fillRect(0, ry + 12, 1024, 3);
    }

    // Dashed truck lane centerline
    qg.fillStyle = 'rgba(232,226,210,0.72)';
    for (let x = 24; x < 1024; x += 84) {
      qg.fillRect(x, 248, 48, 6);
    }

    // Crisp stenciled markings
    qg.save();
    qg.fillStyle = 'rgba(236,232,218,0.78)';
    qg.font = '800 54px Arial, sans-serif';
    qg.textAlign = 'center';
    qg.textBaseline = 'middle';
    qg.fillText('BERTH 04', 290, 412);
    qg.fillText('KEEP CLEAR', 748, 412);
    qg.font = '700 22px monospace';
    qg.fillStyle = 'rgba(220,178,76,0.72)';
    qg.fillText('MAX LOAD 65 T · CRANE RAIL ZONE', 512, 64);
    qg.restore();

    // Directional lane arrows
    const drawArrow = (ax, ay) => {
      qg.fillStyle = 'rgba(216,174,68,0.72)';
      qg.beginPath();
      qg.moveTo(ax + 44, ay);
      qg.lineTo(ax + 12, ay - 20);
      qg.lineTo(ax + 12, ay - 8);
      qg.lineTo(ax - 34, ay - 8);
      qg.lineTo(ax - 34, ay + 8);
      qg.lineTo(ax + 12, ay + 8);
      qg.lineTo(ax + 12, ay + 20);
      qg.closePath();
      qg.fill();
    };
    drawArrow(200, 198);
    drawArrow(640, 198);

    // Subtle paint chipping / tire wear
    for (let i = 0; i < 400; i++) {
      qg.fillStyle = 'rgba(84,90,96,0.32)';
      qg.fillRect(rnd() * 1024, rnd() * 512, 2 + rnd() * 8, 2 + rnd() * 4);
    }

    // Berth marker signboard texture (512x256)
    const bc = makeCanvas(512, 256);
    const bg = bc.getContext('2d');
    bg.fillStyle = '#183148';
    bg.fillRect(0, 0, 512, 256);
    bg.fillStyle = '#d4a63a';
    bg.fillRect(0, 0, 512, 22);
    bg.fillRect(0, 234, 512, 22);
    bg.strokeStyle = '#f2ede0';
    bg.lineWidth = 6;
    bg.strokeRect(18, 34, 476, 188);
    bg.fillStyle = '#f5f0e3';
    bg.textAlign = 'center';
    bg.textBaseline = 'middle';
    bg.font = '700 32px Arial, sans-serif';
    bg.fillText('VISAKHAPATNAM TERMINAL', 256, 78);
    bg.font = '800 96px Arial, sans-serif';
    bg.fillText('BERTH 04', 256, 152);
    bg.fillStyle = '#9fd3e6';
    bg.font = '700 20px monospace';
    bg.fillText('DEPTH 14.5M · LOA 260M', 256, 204);

    return {
      quayMap: configureTex(qc, { srgb: true, repeat: true }),
      berthMap: configureTex(bc, { srgb: true, repeat: false }),
    };
  });
}

// ---------------------------------------------------------------------------
// 9. 2.5D Hybrid Coastal Town Parallax Strips, Palm Cutouts & Life Sprites
// ---------------------------------------------------------------------------
function drawPaintedTree(g, cx, baseY, radius, trunkH, palette, rnd) {
  // Branching dark bark trunk & fork
  const tw = Math.max(4, radius * 0.22);
  g.fillStyle = palette.trunk;
  g.beginPath();
  g.moveTo(cx - tw * 0.65, baseY);
  g.quadraticCurveTo(cx - tw * 0.25, baseY - trunkH * 0.55, cx - tw * 0.35, baseY - trunkH);
  g.lineTo(cx + tw * 0.35, baseY - trunkH);
  g.quadraticCurveTo(cx + tw * 0.25, baseY - trunkH * 0.55, cx + tw * 0.65, baseY);
  g.closePath();
  g.fill();
  // Minor fork branches peeking into canopy
  g.strokeStyle = palette.trunk;
  g.lineWidth = Math.max(2, tw * 0.36);
  g.beginPath();
  g.moveTo(cx, baseY - trunkH * 0.65);
  g.lineTo(cx - radius * 0.48, baseY - trunkH - radius * 0.1);
  g.moveTo(cx, baseY - trunkH * 0.72);
  g.lineTo(cx + radius * 0.42, baseY - trunkH - radius * 0.15);
  g.stroke();

  // Crisp opaque scalloped leaf clusters (clean under alphaTest)
  const cy = baseY - trunkH - radius * 0.18;
  const drawCluster = (ox, oy, r, col) => {
    g.fillStyle = col;
    const puffs = 7;
    g.beginPath();
    for (let i = 0; i < puffs; i++) {
      const a = (i / puffs) * Math.PI * 2;
      const pr = r * (0.48 + rnd() * 0.16);
      const px = ox + Math.cos(a) * r * 0.45;
      const py = oy + Math.sin(a) * r * 0.36;
      g.moveTo(px + pr, py);
      g.arc(px, py, pr, 0, Math.PI * 2);
    }
    g.moveTo(ox + r * 0.62, oy);
    g.arc(ox, oy, r * 0.62, 0, Math.PI * 2);
    g.fill();
  };
  drawCluster(cx - radius * 0.32, cy + radius * 0.18, radius * 0.85, palette.shade);
  drawCluster(cx + radius * 0.36, cy + radius * 0.12, radius * 0.78, palette.shade);
  drawCluster(cx, cy - radius * 0.1, radius * 0.96, palette.mid);
  drawCluster(cx - radius * 0.2, cy - radius * 0.34, radius * 0.66, palette.light);
  drawCluster(cx + radius * 0.28, cy - radius * 0.26, radius * 0.56, palette.light);
}

function drawPaintedHouse(g, ge, spec, rnd) {
  const {
    cx, groundY, w, stories,
    wall, shade, trim, roof, roofShade, shutter,
    roofType = 'gable', // 'gable' | 'hip' | 'terrace'
    hasShop = false,
    shopBoard = '#1b474d',
    shopAwning = ['#c2583e', '#f4ead8'],
    hazeAlpha = 0,
    hazeColor = '#7d9da6',
  } = spec;

  const flH = Math.round(spec.floorH || 54);
  const totalH = stories * flH;
  const x0 = Math.round(cx - w * 0.5);
  const y0 = Math.round(groundY - totalH);

  // Stone foundation plinth
  g.fillStyle = shade;
  g.fillRect(x0 - 3, groundY - 12, w + 6, 16);

  // Main limewash wall body
  const wallGrad = g.createLinearGradient(x0, y0, x0 + w, y0 + totalH);
  wallGrad.addColorStop(0, wall);
  wallGrad.addColorStop(0.68, wall);
  wallGrad.addColorStop(1, shade);
  g.fillStyle = wallGrad;
  g.fillRect(x0, y0, w, totalH - 10);

  // Soft painterly vertical limewash streaks & side return depth wing
  for (let i = 0; i < 8; i++) {
    const sx = x0 + rnd() * (w - 14);
    g.fillStyle = rnd() < 0.5 ? 'rgba(255,250,238,0.12)' : 'rgba(56,42,30,0.08)';
    g.fillRect(sx, y0 + 4, 6 + rnd() * 14, totalH - 18);
  }
  // Subtle right-hand 2.5D side shadow slice for volumetric read
  const sideW = Math.round(Math.min(24, w * 0.14));
  g.fillStyle = 'rgba(34,26,20,0.16)';
  g.fillRect(x0 + w - sideW, y0, sideW, totalH - 10);

  // Corner pilasters & floor cornice bands
  g.fillStyle = trim;
  g.fillRect(x0, y0, 7, totalH - 10);
  g.fillRect(x0 + w - sideW - 5, y0, 5, totalH - 10);
  for (let s = 1; s < stories; s++) {
    const fy = groundY - s * flH;
    g.fillStyle = trim;
    g.fillRect(x0 - 4, fy - 4, w + 8, 6);
    g.fillStyle = 'rgba(34,26,20,0.22)';
    g.fillRect(x0 - 2, fy + 2, w + 4, 5);
  }

  // Ground-floor coastal shop / arched veranda
  if (hasShop) {
    const gy = groundY - flH;
    const sw = w - sideW - 18;
    const sx = x0 + 10;
    // Signboard
    g.fillStyle = shopBoard;
    g.fillRect(sx + 6, gy + 5, sw - 12, 13);
    g.fillStyle = 'rgba(255,244,218,0.8)';
    g.fillRect(sx + 16, gy + 10, sw - 32, 3);
    // Warm shop doorway / shutters
    const litShop = rnd() < 0.72;
    g.fillStyle = litShop ? '#8f5d32' : '#3a464e';
    g.fillRect(sx + 10, gy + 24, sw - 20, flH - 26);
    if (litShop) {
      g.fillStyle = '#efc078';
      g.fillRect(sx + 14, gy + 27, sw - 28, flH - 34);
      g.fillStyle = 'rgba(42,26,14,0.65)';
      g.fillRect(sx + 14, gy + flH - 15, sw - 28, 12);
      ge.fillStyle = '#ffbe6a';
      ge.fillRect(sx + 14, gy + 27, sw - 28, flH - 34);
      ge.fillStyle = '#000';
      ge.fillRect(sx + sw * 0.5 - 2, gy + 24, 4, flH - 26);
    }
    // Striped angled fabric awning
    const awY = gy + 17;
    const stripes = 8;
    for (let k = 0; k < stripes; k++) {
      g.fillStyle = shopAwning[k % 2];
      g.fillRect(sx + 2 + k * ((sw - 4) / stripes), awY, (sw - 4) / stripes + 0.5, 11);
    }
    g.fillStyle = 'rgba(28,20,14,0.28)';
    g.fillRect(sx + 2, awY + 11, sw - 4, 4);
  }

  // Windows & shutters on upper (or all) stories
  const mainW = w - sideW;
  const startStory = hasShop ? 1 : 0;
  for (let s = startStory; s < stories; s++) {
    const sy = groundY - (s + 1) * flH;
    const nWin = Math.max(2, Math.min(4, Math.floor(mainW / 50)));
    const step = mainW / nWin;
    for (let i = 0; i < nWin; i++) {
      const wx = Math.round(x0 + step * (i + 0.5));
      const ww = Math.min(26, Math.round(step * 0.44));
      const wh = Math.round(flH * (s === 1 && i === 1 ? 0.54 : 0.44));
      const wy = Math.round(sy + flH * 0.24);
      const isLit = rnd() < 0.42;

      // Chajja sunshade hood & cast shadow
      g.fillStyle = 'rgba(32,24,18,0.26)';
      g.fillRect(wx - ww * 0.72, wy - 4, ww * 1.44, 7);
      g.fillStyle = trim;
      g.fillRect(wx - ww * 0.78, wy - 8, ww * 1.56, 5);

      // Plaster surround
      g.fillStyle = trim;
      g.fillRect(wx - ww * 0.5 - 3, wy - 3, ww + 6, wh + 8);
      // Shutters
      g.fillStyle = shutter;
      g.fillRect(wx - ww * 0.5 - 9, wy, 7, wh);
      g.fillRect(wx + ww * 0.5 + 2, wy, 7, wh);
      // Glass pane
      g.fillStyle = isLit ? '#f4be72' : '#2f4556';
      g.fillRect(wx - ww * 0.5, wy, ww, wh);
      g.fillStyle = isLit ? '#ffe6b0' : '#587285';
      g.fillRect(wx - ww * 0.5 + 2, wy + 2, ww * 0.42, wh * 0.55);
      // Mullion cross
      g.fillStyle = '#2d2620';
      g.fillRect(wx - 1, wy, 2, wh);
      g.fillRect(wx - ww * 0.5, wy + wh * 0.45, ww, 2);

      // Emissive warm window glow
      if (isLit) {
        ge.fillStyle = rnd() < 0.2 ? '#cde3e0' : '#ffbd68';
        ge.fillRect(wx - ww * 0.5 + 1, wy + 1, ww - 2, wh - 2);
        ge.fillStyle = '#000';
        ge.fillRect(wx - 1, wy, 2, wh);
        ge.fillRect(wx - ww * 0.5, wy + wh * 0.45, ww, 2);
      }

      // Balcony railing bar on tall doors
      if (s === 1 && i === 1 && stories >= 2) {
        g.fillStyle = trim;
        g.fillRect(wx - ww * 0.85, wy + wh + 2, ww * 1.7, 5);
        g.fillStyle = '#2a3036';
        g.fillRect(wx - ww * 0.82, wy + wh - 10, ww * 1.64, 2);
        for (let bx = -ww * 0.78; bx <= ww * 0.78; bx += 6) {
          g.fillRect(wx + bx, wy + wh - 10, 1.6, 12);
        }
      }
    }
  }

  // Eaves drop shadow along top wall
  g.fillStyle = 'rgba(30,22,16,0.32)';
  g.fillRect(x0, y0, w, 9);

  // Authentic Mangalore terracotta roof silhouettes
  const ov = 14;
  if (roofType === 'gable') {
    const rPeak = Math.round(Math.min(58, Math.max(30, w * 0.24)));
    g.fillStyle = roof;
    g.beginPath();
    g.moveTo(x0 - ov, y0 + 6);
    g.lineTo(cx, y0 - rPeak);
    g.lineTo(x0 + w + ov, y0 + 6);
    g.closePath();
    g.fill();
    // Shaded right slope
    g.fillStyle = roofShade;
    g.beginPath();
    g.moveTo(cx, y0 - rPeak);
    g.lineTo(x0 + w + ov, y0 + 6);
    g.lineTo(cx + 8, y0 + 6);
    g.closePath();
    g.fill();
    // Subtle tile rib strokes
    g.strokeStyle = 'rgba(54,24,14,0.28)';
    g.lineWidth = 2;
    for (let t = 0.2; t <= 0.85; t += 0.2) {
      const ly = y0 - rPeak + (rPeak + 6) * t;
      const lx0 = cx - (w * 0.5 + ov) * t;
      const lx1 = cx + (w * 0.5 + ov) * t;
      g.beginPath();
      g.moveTo(lx0, ly);
      g.lineTo(lx1, ly);
      g.stroke();
    }
    // Small chimney pot on select gables
    if (rnd() < 0.45) {
      g.fillStyle = trim;
      g.fillRect(x0 + w * 0.26, y0 - rPeak * 0.82 - 12, 10, 18);
    }
  } else if (roofType === 'hip') {
    const rPeak = Math.round(Math.min(50, Math.max(28, w * 0.2)));
    const inset = Math.min(w * 0.28, 42);
    g.fillStyle = roof;
    g.beginPath();
    g.moveTo(x0 - ov, y0 + 6);
    g.lineTo(x0 + inset, y0 - rPeak);
    g.lineTo(x0 + w - inset, y0 - rPeak);
    g.lineTo(x0 + w + ov, y0 + 6);
    g.closePath();
    g.fill();
    g.fillStyle = roofShade;
    g.beginPath();
    g.moveTo(x0 + w - inset, y0 - rPeak);
    g.lineTo(x0 + w + ov, y0 + 6);
    g.lineTo(x0 + w - inset - 6, y0 + 6);
    g.closePath();
    g.fill();
    // Ridge highlight
    g.fillStyle = '#cf7d59';
    g.fillRect(x0 + inset, y0 - rPeak - 2, w - inset * 2, 5);
  } else {
    // Stepped coastal parapet terrace + water tank / mumty
    g.fillStyle = trim;
    g.fillRect(x0 - 4, y0 - 13, w + 8, 15);
    g.fillStyle = shade;
    g.fillRect(x0 - 4, y0 - 15, w + 8, 4);
    // Stairwell mumty
    const mx = x0 + w * (rnd() < 0.5 ? 0.18 : 0.52);
    g.fillStyle = wall;
    g.fillRect(mx, y0 - 39, 34, 26);
    g.fillStyle = trim;
    g.fillRect(mx - 3, y0 - 42, 40, 5);
    // Blue/grey rooftop water tank
    const tx = mx > x0 + w * 0.4 ? x0 + w * 0.22 : x0 + w * 0.68;
    g.fillStyle = rnd() < 0.6 ? '#2e6182' : '#9aa3a8';
    g.fillRect(tx, y0 - 34, 18, 21);
    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.fillRect(tx + 3, y0 - 32, 4, 17);
  }

  // Optional atmospheric haze glaze on the clipped house area (preserves crisp alpha!)
  if (hazeAlpha > 0) {
    g.save();
    g.globalCompositeOperation = 'source-atop';
    g.globalAlpha = hazeAlpha;
    g.fillStyle = hazeColor;
    g.fillRect(x0 - ov - 4, y0 - 70, w + ov * 2 + 8, totalH + 88);
    g.restore();
  }
}

export function createTownParallaxLayers() {
  return getCached('townParallaxLayers', () => {
    const W = 2048;
    const H = 512;
    const groundY = H - 10;

    const makePair = () => {
      const mc = makeCanvas(W, H);
      const ec = makeCanvas(W, H);
      const mg = mc.getContext('2d');
      const eg = ec.getContext('2d');
      mg.clearRect(0, 0, W, H);
      eg.fillStyle = '#000000';
      eg.fillRect(0, 0, W, H);
      return { mc, ec, mg, eg };
    };

    const coastalPalettes = [
      { wall: '#efe4cf', shade: '#d4c4a9', trim: '#f8f2e6', roof: '#bc6445', roofShade: '#8c442d', shutter: '#2a5d50' },
      { wall: '#e4b866', shade: '#c29442', trim: '#f5e9cf', roof: '#b35a3c', roofShade: '#833d27', shutter: '#1d5a60' },
      { wall: '#cf8268', shade: '#a86049', trim: '#f2e6d6', roof: '#aa543a', roofShade: '#7d3926', shutter: '#394c52' },
      { wall: '#94b6ab', shade: '#729489', trim: '#f0eade', roof: '#b86244', roofShade: '#86422c', shutter: '#4d3b2d' },
      { wall: '#c7d5de', shade: '#9db1bf', trim: '#f2eee6', roof: '#b05b3e', roofShade: '#7e3c28', shutter: '#2e4e62' },
    ];

    // ---- LAYER 0: Distant misty coastal headland, hills, spire & sparse hillside villas ----
    const l0 = makePair();
    {
      const rnd = mulberry32(1013);
      const g = l0.mg;
      const ge = l0.eg;

      // Soft sweeping Eastern Ghats-inspired far ridge (lots of open sky!)
      const drawRidge = (baseH, amp1, amp2, freq1, freq2, phase, colTop, colBot) => {
        const rg = g.createLinearGradient(0, H - baseH - amp1 - amp2, 0, H);
        rg.addColorStop(0, colTop);
        rg.addColorStop(1, colBot);
        g.fillStyle = rg;
        g.beginPath();
        g.moveTo(0, H);
        for (let x = 0; x <= W; x += 16) {
          const u = x / W;
          const y = H - baseH - Math.sin(u * Math.PI * freq1 + phase) * amp1 - Math.cos(u * Math.PI * freq2 - phase * 0.7) * amp2;
          g.lineTo(x, y);
        }
        g.lineTo(W, H);
        g.closePath();
        g.fill();
      };
      drawRidge(170, 56, 26, 2.6, 5.2, 0.5, '#8ca8b2', '#6d8e98');
      drawRidge(118, 38, 18, 3.4, 6.8, 1.9, '#6d918b', '#527370');

      // Tiny sparse distant hilltop cottages catching soft coastal light
      const cottages = [260, 480, 920, 1210, 1460, 1780];
      for (const cx of cottages) {
        const u = cx / W;
        const hy = H - 118 - Math.sin(u * Math.PI * 3.4 + 1.9) * 38 - Math.cos(u * Math.PI * 6.8 - 1.33) * 18;
        const cw = 32 + rnd() * 20;
        const ch = 16 + rnd() * 14;
        g.fillStyle = rnd() < 0.5 ? '#c7d3d4' : '#d6cfc2';
        g.fillRect(cx - cw * 0.5, hy - ch + 6, cw, ch);
        g.fillStyle = '#996c5c';
        g.beginPath();
        g.moveTo(cx - cw * 0.58, hy - ch + 7);
        g.lineTo(cx, hy - ch - 8);
        g.lineTo(cx + cw * 0.58, hy - ch + 7);
        g.closePath();
        g.fill();
        // Tiny warm distant window glints
        ge.fillStyle = '#ffcb80';
        ge.fillRect(cx - 5, hy - ch * 0.55 + 4, 4, 4);
        ge.fillRect(cx + 4, hy - ch * 0.55 + 4, 4, 4);
      }

      // Distant headland white lighthouse / church spire focal point
      const lx = 700;
      const lu = lx / W;
      const ly = H - 170 - Math.sin(lu * Math.PI * 2.6 + 0.5) * 56 - Math.cos(lu * Math.PI * 5.2 - 0.35) * 26;
      g.fillStyle = '#d9e0df';
      g.beginPath();
      g.moveTo(lx - 11, ly + 8);
      g.lineTo(lx - 6, ly - 56);
      g.lineTo(lx + 6, ly - 56);
      g.lineTo(lx + 11, ly + 8);
      g.closePath();
      g.fill();
      g.fillStyle = '#a85a4c';
      g.fillRect(lx - 8, ly - 32, 16, 10);
      g.fillRect(lx - 7, ly - 64, 14, 6);
      ge.fillStyle = '#ffe5a8';
      ge.beginPath();
      ge.arc(lx, ly - 58, 5, 0, Math.PI * 2);
      ge.fill();
    }

    // ---- LAYER 1: Mid hillside generously spaced Portuguese-Indian houses + lush mango trees ----
    const l1 = makePair();
    {
      const rnd = mulberry32(2029);
      const g = l1.mg;
      const ge = l1.eg;

      // Subtle low green terrace embankment tying mid-layer naturally to ground
      g.fillStyle = '#5c7c57';
      g.beginPath();
      g.moveTo(0, H);
      for (let x = 0; x <= W; x += 24) {
        const y = groundY - 26 - Math.sin(x * 0.006 + 0.8) * 14 - Math.cos(x * 0.015) * 7;
        g.lineTo(x, y);
      }
      g.lineTo(W, H);
      g.closePath();
      g.fill();

      const midTreePal = { trunk: '#4c3e32', shade: '#365c40', mid: '#477249', light: '#628e54' };

      // 6 generously spaced houses across 2048px (leaving ~45% lush open greenery/sky!)
      const placements = [
        { cx: 170, w: 175, stories: 2, roofType: 'gable', p: 0 },
        { cx: 520, w: 205, stories: 3, roofType: 'terrace', p: 1 },
        { cx: 880, w: 160, stories: 2, roofType: 'hip', p: 3 },
        { cx: 1220, w: 195, stories: 2, roofType: 'gable', p: 2 },
        { cx: 1580, w: 180, stories: 3, roofType: 'hip', p: 4 },
        { cx: 1895, w: 165, stories: 2, roofType: 'gable', p: 0 },
      ];

      // Background trees peeking between & behind houses
      for (const tx of [60, 345, 705, 1055, 1405, 1740, 1995]) {
        drawPaintedTree(g, tx, groundY - 14, 58 + rnd() * 24, 34 + rnd() * 22, midTreePal, rnd);
      }

      // Low terraced laterite compound wall segments connecting courtyards
      g.fillStyle = '#c9bda8';
      g.fillRect(0, groundY - 28, W, 28);
      g.fillStyle = '#9e927f';
      g.fillRect(0, groundY - 31, W, 4);

      for (const item of placements) {
        const pal = coastalPalettes[item.p % coastalPalettes.length];
        drawPaintedHouse(g, ge, {
          cx: item.cx,
          groundY: groundY - 12,
          w: item.w,
          stories: item.stories,
          floorH: 52,
          roofType: item.roofType,
          hasShop: false,
          hazeAlpha: 0.14,
          hazeColor: '#9ab4ba',
          ...pal,
        }, rnd);
      }

      // Foreground soft foliage tufts breaking up wall base
      for (const tx of [330, 710, 1045, 1425, 1735]) {
        drawPaintedTree(g, tx + (rnd() - 0.5) * 30, groundY + 4, 34 + rnd() * 14, 16, midTreePal, rnd);
      }
    }

    // ---- LAYER 2: Near harborfront merchant houses with wide open courtyards, gates & bunting ----
    const l2 = makePair();
    {
      const rnd = mulberry32(3041);
      const g = l2.mg;
      const ge = l2.eg;
      const nearTreePal = { trunk: '#453528', shade: '#2c5334', mid: '#3e6d3d', light: '#5a8e4a' };

      // Low garden compound walls & courtyard piers leaving sky WIDE OPEN between houses!
      const wallY = groundY - 40;
      g.fillStyle = '#dfd3be';
      g.fillRect(0, wallY, W, 48);
      g.fillStyle = '#c4b59c';
      g.fillRect(0, wallY - 4, W, 6);
      // Warm coral/terracotta coping trim along wall
      g.fillStyle = '#b9694b';
      g.fillRect(0, wallY - 7, W, 3);

      // Arched open courtyard gateways in gaps
      const drawGate = (gx) => {
        g.fillStyle = '#e8dcc6';
        g.fillRect(gx - 34, wallY - 18, 12, 60);
        g.fillRect(gx + 22, wallY - 18, 12, 60);
        g.fillStyle = '#38464a';
        g.beginPath();
        g.arc(gx, wallY + 14, 22, Math.PI, 0);
        g.lineTo(gx + 22, groundY + 4);
        g.lineTo(gx - 22, groundY + 4);
        g.closePath();
        g.fill();
        // Gate finial caps
        g.fillStyle = '#b9694b';
        g.fillRect(gx - 36, wallY - 22, 16, 5);
        g.fillRect(gx + 20, wallY - 22, 16, 5);
      };
      for (const gx of [490, 1020, 1550]) drawGate(gx);

      // Lush courtyards with mango trees & magenta bougainvillea
      for (const tx of [410, 585, 935, 1110, 1465, 1645, 1960]) {
        drawPaintedTree(g, tx, groundY - 22, 46 + rnd() * 22, 26 + rnd() * 14, nearTreePal, rnd);
      }

      // 4 spacious, distinct near-street merchant houses (ZERO cramped brick wall!)
      const streetHouses = [
        { cx: 235, w: 225, stories: 2, roofType: 'gable', p: 1, board: '#18474c', awning: ['#c2583d', '#f5ecda'] },
        { cx: 765, w: 215, stories: 2, roofType: 'terrace', p: 0, board: '#7c2e28', awning: ['#255847', '#f4ead6'] },
        { cx: 1295, w: 235, stories: 2, roofType: 'hip', p: 2, board: '#1d3654', awning: ['#b87328', '#f7efdd'] },
        { cx: 1815, w: 210, stories: 2, roofType: 'gable', p: 3, board: '#5a3b52', awning: ['#754769', '#f5ece2'] },
      ];

      for (const item of streetHouses) {
        const pal = coastalPalettes[item.p % coastalPalettes.length];
        drawPaintedHouse(g, ge, {
          cx: item.cx,
          groundY,
          w: item.w,
          stories: item.stories,
          floorH: 68,
          roofType: item.roofType,
          hasShop: true,
          shopBoard: item.board,
          shopAwning: item.awning,
          hazeAlpha: 0.03,
          ...pal,
        }, rnd);
      }

      // Courtyard bougainvillea spilling over compound walls
      for (const [bx, by, col] of [[390, wallY + 4, '#c0406d'], [600, wallY + 2, '#d45250'], [955, wallY + 4, '#b83c6c'], [1595, wallY + 2, '#c84b68']]) {
        g.fillStyle = col;
        for (let i = 0; i < 6; i++) {
          g.beginPath();
          g.arc(bx + (i - 2.5) * 9, by + (rnd() - 0.5) * 8, 8 + rnd() * 5, 0, Math.PI * 2);
          g.fill();
        }
      }

      // Festive sagging pennant/bunting strings spanning courtyard gaps!
      const drawBunting = (x1, y1, x2, y2) => {
        const flagCols = ['#cf5640', '#e3b24c', '#2a7c73', '#f4ead6'];
        g.strokeStyle = 'rgba(42,34,26,0.72)';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x1, y1);
        g.quadraticCurveTo((x1 + x2) * 0.5, Math.max(y1, y2) + 26, x2, y2);
        g.stroke();
        const n = 9;
        for (let i = 1; i < n; i++) {
          const t = i / n;
          const u = 1 - t;
          const px = u * u * x1 + 2 * u * t * ((x1 + x2) * 0.5) + t * t * x2;
          const py = u * u * y1 + 2 * u * t * (Math.max(y1, y2) + 26) + t * t * y2;
          g.fillStyle = flagCols[i % flagCols.length];
          g.beginPath();
          g.moveTo(px - 6, py);
          g.lineTo(px + 6, py);
          g.lineTo(px, py + 14);
          g.closePath();
          g.fill();
        }
      };
      drawBunting(342, groundY - 122, 662, groundY - 118);
      drawBunting(870, groundY - 120, 1182, groundY - 116);
      drawBunting(1410, groundY - 122, 1712, groundY - 118);

      // Tiny bright cafe umbrellas inside open courtyards
      const drawUmbrella = (ux, uy, col) => {
        g.fillStyle = '#332922';
        g.fillRect(ux - 2, uy - 24, 4, 34);
        g.fillStyle = col;
        g.beginPath();
        g.arc(ux, uy - 20, 24, Math.PI, 0);
        g.closePath();
        g.fill();
        g.fillStyle = 'rgba(255,250,238,0.45)';
        g.beginPath();
        g.moveTo(ux, uy - 44);
        g.lineTo(ux - 10, uy - 20);
        g.lineTo(ux + 10, uy - 20);
        g.closePath();
        g.fill();
      };
      drawUmbrella(432, groundY - 8, '#c85a3e');
      drawUmbrella(1078, groundY - 8, '#23615c');
      drawUmbrella(1602, groundY - 8, '#d49d3a');
    }

    const finalizeLayer = ({ mc, ec }) => ({
      map: configureTex(mc, { srgb: true, repeat: false }),
      emissiveMap: configureTex(ec, { srgb: true, repeat: false }),
    });

    return {
      far: finalizeLayer(l0),
      mid: finalizeLayer(l1),
      near: finalizeLayer(l2),
    };
  });
}

// ---------------------------------------------------------------------------
// 10. Crisp Alpha-Cutout Palm Frond Blade & Full 2.5D Palm Silhouette
// ---------------------------------------------------------------------------
export function createPalmCutoutTextures() {
  return getCached('palmCutouts', () => {
    // A) Single pinnate coconut frond blade (512x256, root at u=0, tip at u=1)
    const fw = 512;
    const fh = 256;
    const fc = makeCanvas(fw, fh);
    const fg = fc.getContext('2d');
    const rnd = mulberry32(6131);
    fg.clearRect(0, 0, fw, fh);

    // Central curved rachis midrib
    fg.strokeStyle = '#607d34';
    fg.lineWidth = 7;
    fg.lineCap = 'round';
    fg.beginPath();
    fg.moveTo(8, fh * 0.5);
    fg.quadraticCurveTo(fw * 0.5, fh * 0.45, fw - 10, fh * 0.52);
    fg.stroke();

    // Individual feathery tapered pinnate leaflets along both sides
    const nPairs = 26;
    const greens = ['#376832', '#447838', '#4f8640', '#2e582b', '#5a9145'];
    for (let i = 1; i <= nPairs; i++) {
      const t = i / (nPairs + 1);
      const rx = 14 + t * (fw - 26);
      const ry = fh * (0.5 - Math.sin(t * Math.PI) * 0.03 + t * 0.02);
      const env = Math.sin(Math.pow(t, 0.72) * Math.PI);
      const len = (24 + env * 94) * (0.88 + rnd() * 0.22);
      const sweep = 18 + t * 28;
      for (const side of [-1, 1]) {
        fg.fillStyle = greens[Math.floor(rnd() * greens.length)];
        fg.beginPath();
        fg.moveTo(rx - 3.5, ry);
        fg.quadraticCurveTo(rx + sweep * 0.55, ry + side * len * 0.55, rx + sweep, ry + side * len);
        fg.quadraticCurveTo(rx + sweep * 0.35 + 4, ry + side * len * 0.42, rx + 4.5, ry);
        fg.closePath();
        fg.fill();
      }
    }

    // B) Full graceful 2.5D curved coconut palm cutout card (512x768)
    const pw = 512;
    const ph = 768;
    const pc = makeCanvas(pw, ph);
    const pg = pc.getContext('2d');
    pg.clearRect(0, 0, pw, ph);

    const baseX = pw * 0.44;
    const baseY = ph - 12;
    const topX = pw * 0.56;
    const topY = 232;
    const ctrlX = pw * 0.34;
    const ctrlY = ph * 0.58;

    // Curved tapering ringed bark trunk
    const steps = 28;
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps;
      const t1 = (i + 1) / steps;
      const pt = (t) => {
        const u = 1 - t;
        return [
          u * u * baseX + 2 * u * t * ctrlX + t * t * topX,
          u * u * baseY + 2 * u * t * ctrlY + t * t * topY,
        ];
      };
      const p0 = pt(t0);
      const p1 = pt(t1);
      const w0 = 26 * (1 - t0 * 0.62) + Math.pow(1 - t0, 4) * 10;
      const w1 = 26 * (1 - t1 * 0.62) + Math.pow(1 - t1, 4) * 10;
      pg.fillStyle = i % 2 === 0 ? '#6e5740' : '#584431';
      pg.beginPath();
      pg.moveTo(p0[0] - w0 * 0.5, p0[1] + 2);
      pg.lineTo(p0[0] + w0 * 0.5, p0[1] + 2);
      pg.lineTo(p1[0] + w1 * 0.5, p1[1] - 1);
      pg.lineTo(p1[0] - w1 * 0.5, p1[1] - 1);
      pg.closePath();
      pg.fill();
    }

    // Lush layered arching pinnate fronds drawn using the crisp frond blade texture!
    const frondAngles = [
      // Lower drooping fronds
      { ang: 2.38, len: 205, flip: true },
      { ang: 0.72, len: 210, flip: false },
      { ang: 2.02, len: 225, flip: true },
      { ang: 1.08, len: 220, flip: false },
      // Mid sweeping fronds
      { ang: 2.75, len: 225, flip: true },
      { ang: 0.36, len: 230, flip: false },
      { ang: -2.92, len: 215, flip: true },
      { ang: -0.22, len: 220, flip: false },
      // Upper sunlit shoots
      { ang: -2.42, len: 195, flip: true },
      { ang: -0.78, len: 198, flip: false },
      { ang: -1.96, len: 180, flip: true },
      { ang: -1.2, len: 182, flip: false },
    ];
    for (const fr of frondAngles) {
      pg.save();
      pg.translate(topX, topY);
      pg.rotate(fr.ang);
      if (fr.flip) pg.scale(1, -1);
      pg.drawImage(fc, -6, -54, fr.len, 108);
      pg.restore();
    }

    // Small dark coconut cluster beneath crownshaft
    pg.fillStyle = '#53622a';
    for (const [ox, oy] of [[-10, 12], [6, 15], [0, 24], [14, 6]]) {
      pg.beginPath();
      pg.arc(topX + ox, topY + oy, 9, 0, Math.PI * 2);
      pg.fill();
    }

    return {
      frondMap: configureTex(fc, { srgb: true, repeat: false }),
      palmCardMap: configureTex(pc, { srgb: true, repeat: false }),
    };
  });
}

// ---------------------------------------------------------------------------
// 11. 2.5D Coastal Town Life Sprite Atlas (lamp halo, steam wisp, bunting, walkers)
// ---------------------------------------------------------------------------
export function createTownLifeSpriteAtlas() {
  return getCached('townLifeSprites', () => {
    const W = 512;
    const H = 256;
    const c = makeCanvas(W, H);
    const g = c.getContext('2d');
    g.clearRect(0, 0, W, H);

    // Cell 0 (0..256, top half): soft warm radial street-lamp halo
    const hGr = g.createRadialGradient(128, 64, 4, 128, 64, 60);
    hGr.addColorStop(0, 'rgba(255,236,184,0.95)');
    hGr.addColorStop(0.32, 'rgba(255,196,104,0.45)');
    hGr.addColorStop(1, 'rgba(255,172,72,0)');
    g.fillStyle = hGr;
    g.fillRect(0, 0, 256, 128);

    // Cell 1 (256..512, top half): soft translucent cafe steam wisp
    for (const [sx, sy, sr, a] of [[355, 76, 30, 0.42], [386, 54, 34, 0.36], [412, 36, 26, 0.25]]) {
      const sg = g.createRadialGradient(sx, sy, 2, sx, sy, sr);
      sg.addColorStop(0, `rgba(245,244,240,${a})`);
      sg.addColorStop(1, 'rgba(245,244,240,0)');
      g.fillStyle = sg;
      g.beginPath();
      g.arc(sx, sy, sr, 0, Math.PI * 2);
      g.fill();
    }

    // Cell 2 (0..256, bottom half): crisp coastal villagers strolling silhouette pair
    const drawPerson = (px, py, h, coat) => {
      g.fillStyle = coat;
      g.beginPath();
      g.arc(px, py - h + 7, 6.5, 0, Math.PI * 2); // head
      g.fill();
      g.fillRect(px - 7, py - h + 15, 14, h * 0.44); // torso
      g.fillStyle = '#252c36';
      g.fillRect(px - 6, py - h * 0.42, 5, h * 0.42);
      g.fillRect(px + 2, py - h * 0.42, 5, h * 0.42);
    };
    drawPerson(98, 246, 72, '#c85a3e');
    drawPerson(126, 246, 66, '#275b66');

    return {
      map: configureTex(c, { srgb: true, repeat: false }),
    };
  });
}

// ---------------------------------------------------------------------------
// Cleanup helper
// ---------------------------------------------------------------------------
export function disposeSharedTextures() {
  for (const tex of tracked) {
    tex.dispose();
  }
  tracked.clear();
  cache.clear();
}

