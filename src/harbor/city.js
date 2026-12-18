import * as T from 'three';
import { createFacadeSet, createStorefrontTexture, randomFrom } from './cityTextures.js';

// Visakhapatnam-inspired port city: pastel shopfronts along the promenade,
// leafy mid-rise apartments, a handful of distinct glass towers, houses
// climbing green Eastern Ghats slopes, a lighthouse and a temple gopuram.
// Walls are merged per baked facade material, so the whole district costs a
// few draw calls and stays smooth on modest GPUs.

const rectPts = (w, d) => [
  [-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2],
];
const chamferPts = (w, d, c) => {
  const k = Math.min(c, w * 0.3, d * 0.3);
  return [
    [-w / 2 + k, d / 2], [w / 2 - k, d / 2], [w / 2, d / 2 - k], [w / 2, -d / 2 + k],
    [w / 2 - k, -d / 2], [-w / 2 + k, -d / 2], [-w / 2, -d / 2 + k], [-w / 2, d / 2 - k],
  ];
};
const ellipsePts = (w, d, n = 14) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2;
  return [Math.sin(a) * w / 2, Math.cos(a) * d / 2];
});

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const sstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// Deterministic smooth ridge line for the Eastern Ghats backdrop.
function ridgeProfile(x) {
  return 27
    + 13 * Math.sin(x * 0.013 + 0.7)
    + 8.5 * Math.sin(x * 0.029 + 2.1)
    + 5 * Math.sin(x * 0.061 + 0.4)
    + 2.6 * Math.sin(x * 0.131 + 1.9);
}
function hillHeight(x, z) {
  const t = (-z - 90) / 60;
  if (t <= 0) return 0;
  const rise = sstep(0, 0.68, t) * (1 - 0.18 * sstep(0.8, 1.45, t));
  const shape = ridgeProfile(x) * (0.84 + 0.16 * Math.sin(x * 0.047 + z * 0.05));
  const bumps = 2.4 * Math.sin(x * 0.09 + z * 0.11) * sstep(0.05, 0.4, t);
  return Math.max(0, shape * rise + bumps);
}

function createBatches() {
  const map = new Map();
  function get(key) {
    let b = map.get(key);
    if (!b) {
      b = { pos: [], col: [], uv: (key !== 'detail' && key !== 'glow') ? [] : null };
      map.set(key, b);
    }
    return b;
  }
  return { map, get };
}

const colorCache = new Map();
const tmpColor = new T.Color();
function rgb(hex, mul = 1) {
  const key = hex + ':' + mul;
  let c = colorCache.get(key);
  if (!c) {
    tmpColor.setHex(hex);
    c = [tmpColor.r * mul, tmpColor.g * mul, tmpColor.b * mul];
    colorCache.set(key, c);
  }
  return c;
}
function mixRGB(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function pushTri(b, p1, p2, p3, t1, t2, t3, c) {
  b.pos.push(p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
  b.col.push(c[0], c[1], c[2], c[0], c[1], c[2], c[0], c[1], c[2]);
  if (b.uv) b.uv.push(t1[0], t1[1], t2[0], t2[1], t3[0], t3[1]);
}
function pushQuad(b, a, bb, c, d, ta, tb, tc, td, col) {
  pushTri(b, a, bb, c, ta, tb, tc, col);
  pushTri(b, a, c, d, ta, tc, td, col);
}

// Adds perimeter walls for a footprint around (cx, cz), rotated by yaw.
// u wraps continuously around the perimeter (so corners line up) and v spans
// [v0, v1]. Texture tile is 1 unit = tileM metres.
function addWalls(b, cx, cz, yaw, pts, y0, y1, uStart, tileM, v0, v1, col) {
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  let u = uStart;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], d = pts[(i + 1) % pts.length];
    const x0 = cx + a[0] * cos - a[1] * sin;
    const z0 = cz + a[0] * sin + a[1] * cos;
    const x1 = cx + d[0] * cos - d[1] * sin;
    const z1 = cz + d[0] * sin + d[1] * cos;
    const len = Math.hypot(x1 - x0, z1 - z0);
    if (len < 0.01) continue;
    const du = len / tileM;
    pushQuad(b,
      [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0],
      [u, v0], [u + du, v0], [u + du, v1], [u, v1], col);
    u += du;
  }
}

function addTopCap(b, cx, cz, yaw, pts, y, col) {
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  const p = pts.map(([px, pz]) => [
    cx + px * cos - pz * sin, y, cz + px * sin + pz * cos,
  ]);
  const zero = [0, 0];
  for (let i = 1; i < p.length - 1; i++) {
    pushTri(b, p[0], p[i], p[i + 1], zero, zero, zero, col);
  }
}

function addBox(b, cx, y, cz, w, h, d, col, yaw = 0, cap = false) {
  const pts = rectPts(w, d);
  addWalls(b, cx, cz, yaw, pts, y, y + h, 0, 1, 0, 1, col);
  if (cap) addTopCap(b, cx, cz, yaw, pts, y + h, col);
}

function addCylinder(b, cx, y, cz, rBot, rTop, h, sides, col) {
  const pts = (r) => Array.from({ length: sides }, (_, i) => {
    const a = (i / sides) * Math.PI * 2;
    return [Math.sin(a) * r, Math.cos(a) * r];
  });
  const lo = pts(rBot), hi = pts(rTop);
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides;
    const a = [cx + lo[i][0], y, cz + lo[i][1]];
    const bb = [cx + lo[j][0], y, cz + lo[j][1]];
    const c = [cx + hi[j][0], y + h, cz + hi[j][1]];
    const d = [cx + hi[i][0], y + h, cz + hi[i][1]];
    const z0 = [0, 0];
    pushQuad(b, a, bb, c, d, z0, z0, z0, z0, col);
  }
  const top = hi.map(([px, pz]) => [cx + px, y + h, cz + pz]);
  const zero = [0, 0];
  for (let i = 1; i < top.length - 1; i++) pushTri(b, top[0], top[i], top[i + 1], zero, zero, zero, col);
}

// A gable roof over a rectangular footprint (ridge along the local x axis).
function addGableRoof(b, cx, yTop, cz, w, d, yaw, roofCol, wallCol) {
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  const tr = (px, py, pz) => [cx + px * cos - pz * sin, py, cz + px * sin + pz * cos];
  const hw = w / 2 + 0.45, hd = d / 2 + 0.5, ridgeY = yTop + d * 0.24 + 0.35;
  const zero = [0, 0];
  // Front slope (+z).
  const fl = tr(-hw, yTop - 0.04, hd), fr = tr(hw, yTop - 0.04, hd);
  const rl = tr(-hw, ridgeY, 0), rr = tr(hw, ridgeY, 0);
  pushQuad(b, fl, fr, rr, rl, zero, zero, zero, zero, roofCol);
  // Back slope (-z).
  const bl = tr(hw, yTop - 0.04, -hd), br = tr(-hw, yTop - 0.04, -hd);
  pushQuad(b, bl, br, rl, rr, zero, zero, zero, zero, roofCol);
  // Gable end triangles.
  const fbl = tr(-w / 2, yTop, d / 2), fbr = tr(w / 2, yTop, d / 2), fap = tr(0, ridgeY - 0.05, d / 2);
  pushTri(b, fbl, fbr, fap, zero, zero, zero, wallCol);
  const bbl = tr(w / 2, yTop, -d / 2), bbr = tr(-w / 2, yTop, -d / 2), bap = tr(0, ridgeY - 0.05, -d / 2);
  pushTri(b, bbl, bbr, bap, zero, zero, zero, wallCol);
}

const STREET_PALETTE = [
  0xf0d8a4, 0xebc77a, 0xe0a85c, 0xdb9a6a, 0xd17b5f, 0xc9685a,
  0xe8b99f, 0xe9dcc4, 0xf2e9d8, 0xd6c39c, 0xbccb9e, 0x97b99d,
  0x74a69a, 0x9cc1cb, 0x86acc7, 0xb6b6cf, 0xd8cbe0, 0xcdb192,
];
const MODERN_PALETTE = [
  0xeee7d8, 0xdcd4c2, 0xc3c8cc, 0xa9babf, 0xe6d5b2, 0x9fbbc7,
  0xcdb996, 0xdec4a2, 0xa8b6ac, 0xe9dfcb, 0xc8d4d2, 0xb7c8cc,
  0xe0c9a8,
];
const GLASS_PALETTE = [
  0x5e93ab, 0x4f8399, 0x6fa2b5, 0x46798f, 0x5a8ea6, 0x7ba7b4,
];
const HAZE_PALETTE = [
  0xa8babd, 0xb9c3bd, 0x9bb0b1, 0xc1bcaa, 0xa6b3b4, 0xc9c0ab,
  0xa5babb, 0xb7bdaf,
];
const AWNING_COLORS = [0x1b46e0, 0x8f5a16, 0x0b6353, 0xb8533c, 0xe8dcc2, 0x2f6b3f];
const ROOF_TILE = [0xb85f42, 0xa6523a, 0xc16e50, 0x964a38];
const WHITE = [1, 1, 1];

function patchCityFog(mat, factor) {
  mat.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <fog_vertex>',
      `#include <fog_vertex>\n#ifdef USE_FOG\nvFogDepth *= ${factor.toFixed(2)};\n#endif`,
    );
  };
  mat.customProgramCacheKey = () => 'cityfog' + factor.toFixed(2) + (mat.map ? 'm' : 'p');
}

export function createPortCity() {
  const group = new T.Group();
  group.name = 'Waterfront district';
  group.position.y = 0.44;
  const rnd = randomFrom(9041);
  const batches = createBatches();
  const detail = batches.get('detail');
  const glow = batches.get('glow');
  const pick = (list) => list[Math.floor(rnd() * list.length)];
  const rr = (a, b) => a + rnd() * (b - a);

  const facadeTextures = createFacadeSet();
  const storefrontTexture = createStorefrontTexture();
  const materials = [];
  const matByKey = {};
  for (const [key, tex] of Object.entries(facadeTextures)) {
    const glass = key === 'glass';
    const mat = new T.MeshStandardMaterial({
      map: tex.map,
      emissiveMap: tex.emissiveMap,
      emissive: 0xffffff,
      emissiveIntensity: 0.85,
      vertexColors: true,
      roughness: glass ? 0.34 : 0.86,
      metalness: glass ? 0.26 : 0.02,
      envMapIntensity: glass ? 0.95 : 0.45,
      fog: true,
    });
    mat.userData.baseEmissive = glass ? 0.72 : 0.95;
    patchCityFog(mat, 0.36);
    matByKey[key] = mat;
    materials.push(mat);
  }
  const storefrontMat = new T.MeshStandardMaterial({
    map: storefrontTexture.map,
    emissiveMap: storefrontTexture.emissiveMap,
    emissive: 0xffffff,
    emissiveIntensity: 0.85,
    roughness: 0.82,
    metalness: 0.02,
    envMapIntensity: 0.38,
    fog: true,
  });
  storefrontMat.userData.baseEmissive = 0.9;
  patchCityFog(storefrontMat, 0.36);
  const detailMat = new T.MeshStandardMaterial({
    vertexColors: true, roughness: 0.88, metalness: 0.02,
    envMapIntensity: 0.35, side: T.DoubleSide, fog: true,
  });
  patchCityFog(detailMat, 0.36);
  const glowMat = new T.MeshBasicMaterial({
    vertexColors: true, fog: true, toneMapped: false,
  });
  patchCityFog(glowMat, 0.36);

  const darkRoof = rgb(0x54514c);
  const concrete = rgb(0x9c968c);

  // Front (+z) local-to-world transform helper for facade add-ons.
  function localToWorld(x, z, yaw, px, pz) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return [x + px * c - pz * s, z + px * s + pz * c];
  }

  function addRoof(o, topY, w, d, yaw, tintHex, tierTint) {
    const tintCol = rgb(tierTint ?? tintHex);
    const kind = o.roof ?? 'flat';
    if (kind === 'gable') {
      const wallCol = rgb(tintHex);
      addGableRoof(detail, o.x, topY, o.z, w, d, yaw, rgb(pick(ROOF_TILE)), wallCol);
      return;
    }
    // Parapet walls around the roof line.
    const pCol = mixRGB(tintCol, rgb(0xe9e3d6), 0.28);
    const capY = topY + 0.42;
    addTopCap(detail, o.x, o.z, yaw, rectPts(w, d), topY + 0.12, darkRoof);
    let p = localToWorld(o.x, o.z, yaw, 0, d / 2 - 0.06);
    addBox(detail, p[0], topY, p[1], w + 0.26, 0.56, 0.2, pCol, yaw);
    p = localToWorld(o.x, o.z, yaw, 0, -d / 2 + 0.06);
    addBox(detail, p[0], topY, p[1], w + 0.26, 0.56, 0.2, pCol, yaw);
    p = localToWorld(o.x, o.z, yaw, w / 2 - 0.06, 0);
    addBox(detail, p[0], topY, p[1], 0.2, 0.56, d, pCol, yaw);
    p = localToWorld(o.x, o.z, yaw, -w / 2 + 0.06, 0);
    addBox(detail, p[0], topY, p[1], 0.2, 0.56, d, pCol, yaw);

    // Stairwell / mumty room.
    if (!o.plain && rnd() < 0.6) {
      const sx = (rnd() < 0.5 ? -1 : 1) * w * rr(0.12, 0.26);
      const sz = (rnd() < 0.5 ? -1 : 1) * d * rr(0.08, 0.2);
      const q = localToWorld(o.x, o.z, yaw, sx, sz);
      const sc = mixRGB(tintCol, concrete, 0.4);
      addBox(detail, q[0], topY + 0.1, q[1], rr(1.7, 2.6), rr(1.1, 1.5), rr(1.5, 2.2), sc, yaw, true);
    }
    // Rooftop water tank.
    if (!o.plain && rnd() < 0.5) {
      const tx = (rnd() < 0.5 ? -1 : 1) * w * rr(0.22, 0.36);
      const tz = d * rr(-0.22, 0.22);
      const q = localToWorld(o.x, o.z, yaw, tx, tz);
      const lightTank = rnd() < 0.38;
      const tc = lightTank ? rgb(0xcfd2ce) : rgb(0x2c3947);
      addBox(detail, q[0], topY + 0.56, q[1], 0.72, 0.24, 0.72, concrete, yaw);
      addCylinder(detail, q[0], topY + 0.8, q[1], 0.46, 0.46, 0.95, 8, tc);
    }
    // Solar water heater panel.
    if (!o.plain && rnd() < 0.24) {
      const sx = (rnd() < 0.5 ? -1 : 1) * w * rr(0.14, 0.3);
      const sz = d * rr(0.02, 0.24);
      const q = localToWorld(o.x, o.z, yaw, sx, sz);
      addBox(detail, q[0], topY + 0.18, q[1], rr(1.1, 1.8), 0.5, 0.16, rgb(0x283d54), yaw);
    }
    // Tall buildings get a mast and red aviation light.
    if (!o.plain && ((o.floorsTotal ?? 0) >= 9 || rnd() < 0.12)) {
      const q = localToWorld(o.x, o.z, yaw, rr(-w * 0.22, w * 0.22), 0);
      addBox(detail, q[0], topY + 0.5, q[1], 0.09, rr(1.8, 3.2), 0.09, rgb(0x6e757c), yaw);
      addBox(glow, q[0], topY + 3.25, q[1], 0.16, 0.16, 0.16, rgb(0xff5642));
    }
    void capY;
  }

  // Places a stepped building. `levels` lets landmark towers have a podium,
  // shaft and crown; ordinary buildings use the single default level.
  function placeBuilding(o) {
    const yaw = o.yaw ?? 0;
    const x = o.x, z = o.z;
    const levels = o.levels || [{ floors: o.floors, w: o.w, d: o.d, key: o.key, tint: o.tint, shape: o.shape }];
    let y = o.baseY ?? 0;
    let yBase = o.base === false ? y : 3.1;
    if (o.base !== false) {
      const pts = rectPts(o.w, o.d);
      addWalls(batches.get('storefront'), x, z, yaw, pts, 0, 3.1, rnd() * 7, 12, 0, 1, WHITE);
      addBox(detail, x, 3.07, z, o.w + 0.26, 0.16, o.d + 0.26,
        mixRGB(rgb(o.tint), concrete, 0.45), yaw, true);
      y = 3.1;
    }
    let last = null;
    const totalFloors = levels.reduce((n, l) => n + l.floors, 0);
    for (let li = 0; li < levels.length; li++) {
      const lv = levels[li];
      const t = lv.tint ?? o.tint;
      const lw = lv.w ?? o.w, ld = lv.d ?? o.d;
      const lyaw = lv.yaw ?? yaw;
      let pts;
      if (lv.pts) pts = lv.pts;
      else if (lv.shape === 'chamfer') pts = chamferPts(lw, ld, lv.chamfer ?? Math.min(lw, ld) * 0.17);
      else if (lv.shape === 'ellipse') pts = ellipsePts(lw, ld, 16);
      else pts = rectPts(lw, ld);
      const h = lv.floors * 3.0;
      addWalls(batches.get(lv.key ?? o.key), x, z, lyaw, pts, y, y + h, rnd() * 7, 12, 0, lv.floors / 4, rgb(t));
      if (li > 0) {
        // Terrace ledge / cornice between tiers.
        addTopCap(detail, x, z, lyaw, rectPts(lw + 0.35, ld + 0.35), y + 0.18, concrete);
        addBox(detail, x, y - 0.18, z, lw + 0.42, 0.22, ld + 0.42, concrete, lyaw);
      }
      y += h;
      last = { w: lw, d: ld, yaw: lyaw, tint: t };
    }
    // 3D balconies on the front of mid-rise residential blocks.
    if (o.balconies && levels.length === 1) {
      const lv = levels[0];
      const w = lv.w ?? o.w, d = lv.d ?? o.d;
      const railCol = mixRGB(rgb(o.tint), WHITE, 0.45);
      const slabCol = mixRGB(rgb(o.tint), concrete, 0.55);
      for (let f = 1; f < lv.floors; f++) {
        const by = yBase + f * 3.0 - 0.02;
        const side = rnd() < 0.5 ? -1 : 1;
        const bw = w * rr(0.34, 0.48);
        const px = side * w * 0.2;
        const p = localToWorld(x, z, yaw, px, d / 2 + 0.34);
        addBox(detail, p[0], by, p[1], bw, 0.1, 0.68, slabCol, yaw);
        const pr = localToWorld(x, z, yaw, px, d / 2 + 0.66);
        addBox(detail, pr[0], by + 0.1, pr[1], bw, 0.62, 0.06, railCol, yaw);
        const pl = localToWorld(x, z, yaw, px - bw / 2, d / 2 + 0.34);
        addBox(detail, pl[0], by + 0.1, pl[1], 0.06, 0.62, 0.68, railCol, yaw);
        const prr = localToWorld(x, z, yaw, px + bw / 2, d / 2 + 0.34);
        addBox(detail, prr[0], by + 0.1, prr[1], 0.06, 0.62, 0.68, railCol, yaw);
      }
    }
    // Cloth awnings over a few shopfronts.
    if (o.awning) {
      const ac = rgb(pick(AWNING_COLORS));
      const aw = o.w * rr(0.55, 0.76);
      const apx = rr(-0.1, 0.1) * o.w;
      const p = localToWorld(x, z, yaw, apx, o.d / 2 + 0.44);
      addBox(detail, p[0], 2.86, p[1], aw, 0.07, 0.86, ac, yaw);
      const pf = localToWorld(x, z, yaw, apx, o.d / 2 + 0.87);
      addBox(detail, pf[0], 2.68, pf[1], aw, 0.22, 0.05, mixRGB(ac, WHITE, 0.55), yaw);
    }
    o.floorsTotal = totalFloors + (o.base === false ? 0 : 1);
    addRoof(o, y, last.w, last.d, last.yaw, o.tint, last.tint);
    return y;
  }

  // ---- Eastern Ghats backdrop -------------------------------------------
  function buildTerrain() {
    const X0 = -410, X1 = 410, Z0 = -91, Z1 = -208;
    const NX = 104, NZ = 19;
    const pos = [], col = [], idx = [];
    const low = rgb(0x6f8f5c), mid = rgb(0x577e50), hi = rgb(0x476c4b);
    const canopy = rgb(0x84a568), haze = rgb(0x8fa9a0);
    for (let iz = 0; iz <= NZ; iz++) {
      const tz = iz / NZ;
      const z = Z0 + (Z1 - Z0) * tz;
      for (let ix = 0; ix <= NX; ix++) {
        const tx = ix / NX;
        const x = X0 + (X1 - X0) * tx;
        const h = hillHeight(x, z);
        const y = h - 0.15;
        pos.push(x, y, z);
        const n = 0.5 + 0.5 * Math.sin(x * 0.07 + z * 0.09) * Math.sin(x * 0.031 - z * 0.05);
        let c = mixRGB(low, mid, clamp(h / 36, 0, 1));
        c = mixRGB(c, hi, sstep(0.55, 0.95, n) * 0.45);
        c = mixRGB(c, canopy, sstep(0.2, 0.9, Math.sin(x * 0.17 + z * 0.23) * 0.5 + 0.5) * 0.3);
        // Coastal haze softens the far ridge.
        c = mixRGB(c, haze, sstep(0.15, 0.95, tz) * 0.42);
        col.push(c[0], c[1], c[2]);
      }
    }
    for (let iz = 0; iz < NZ; iz++) {
      for (let ix = 0; ix < NX; ix++) {
        const a = iz * (NX + 1) + ix, b = a + 1, c = a + NX + 1, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mat = new T.MeshStandardMaterial({
      vertexColors: true, roughness: 0.97, metalness: 0, envMapIntensity: 0.35,
      emissive: 0x27493a, emissiveIntensity: 0.5, fog: true,
    });
    patchCityFog(mat, 0.3);
    const mesh = new T.Mesh(geo, mat);
    mesh.name = 'Eastern Ghats';
    mesh.frustumCulled = false;
    return mesh;
  }

  // ---- Vegetation --------------------------------------------------------
  const treeSpots = [];
  const palmSpots = [];
  function addTree(x, y, z, s = 1) {
    treeSpots.push([x, y, z, s, rnd() * 6.28, pick([0x4d7a45, 0x5a8a4e, 0x437041, 0x67935a, 0x3d683e])]);
  }
  function addPalm(x, y, z, h, lean = 0, leanDir = 0) {
    palmSpots.push([x, y, z, h, lean, leanDir || rnd() * 6.28]);
  }

  function buildTrees() {
    const geo = new T.IcosahedronGeometry(1, 1);
    const mat = new T.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.94, metalness: 0, envMapIntensity: 0.35,
      emissive: 0x1c3322, emissiveIntensity: 0.5, fog: true,
    });
    patchCityFog(mat, 0.34);
    const mesh = new T.InstancedMesh(geo, mat, treeSpots.length);
    mesh.name = 'Trees';
    const dummy = new T.Object3D();
    const col = new T.Color();
    treeSpots.forEach(([x, y, z, s, rot, hex], i) => {
      const sc = s * rr(0.85, 1.3);
      dummy.position.set(x, y + sc * 0.95, z);
      dummy.rotation.set(rr(-0.15, 0.15), rot, rr(-0.15, 0.15));
      dummy.scale.set(sc * rr(1.0, 1.35), sc * rr(0.85, 1.15), sc * rr(1.0, 1.35));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      col.setHex(hex);
      mesh.setColorAt(i, col);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.frustumCulled = false;
    return mesh;
  }

  function buildPalms() {
    const out = new T.Group();
    out.name = 'Palms';
    // Trunk (base at y=0).
    const trunkGeo = new T.CylinderGeometry(0.085, 0.15, 1, 6, 1, false);
    trunkGeo.translate(0, 0.5, 0);
    const trunkMat = new T.MeshStandardMaterial({ color: 0x70604c, roughness: 0.95, fog: true });
    patchCityFog(trunkMat, 0.4);
    const trunks = new T.InstancedMesh(trunkGeo, trunkMat, palmSpots.length);
    // Crown geometry: nine drooping fronds.
    const fpos = [], fcol = [];
    const greens = [rgb(0x2e5a3c), rgb(0x3c6b47), rgb(0x274d35), rgb(0x356340)];
    for (let k = 0; k < 9; k++) {
      const ang = (k / 9) * Math.PI * 2 + 0.3;
      const cx = Math.sin(ang), cz = Math.cos(ang);
      const px = Math.cos(ang), pz = -Math.sin(ang);
      const len = k % 3 === 0 ? 2.55 : 2.15;
      const col = greens[k % greens.length];
      const segs = 4;
      let prevL = null, prevR = null;
      for (let s = 0; s <= segs; s++) {
        const t = s / segs;
        const rad = 0.12 + t * len;
        const y = 0.12 + Math.sin(t * Math.PI * 0.62) * 0.72 - t * t * 1.35;
        const w = 0.34 * Math.sin(Math.PI * Math.min(1, t * 1.12)) + 0.03;
        const c = [cx * rad, y, cz * rad];
        const L = [c[0] - px * w, y - 0.06, c[2] - pz * w];
        const R = [c[0] + px * w, y - 0.06, c[2] + pz * w];
        if (s > 0) {
          fpos.push(...prevL, ...prevR, ...R, ...prevL, ...R, ...L);
          for (let n = 0; n < 6; n++) fcol.push(col[0], col[1], col[2]);
        }
        prevL = L; prevR = R;
      }
    }
    const crownGeo = new T.BufferGeometry();
    crownGeo.setAttribute('position', new T.Float32BufferAttribute(fpos, 3));
    crownGeo.setAttribute('color', new T.Float32BufferAttribute(fcol, 3));
    crownGeo.computeVertexNormals();
    const crownMat = new T.MeshStandardMaterial({
      vertexColors: true, roughness: 0.88, metalness: 0, side: T.DoubleSide,
      emissive: 0x1a3020, emissiveIntensity: 0.45, fog: true,
    });
    patchCityFog(crownMat, 0.34);
    const crowns = new T.InstancedMesh(crownGeo, crownMat, palmSpots.length);
    const dummy = new T.Object3D();
    const eul = new T.Euler();
    const up = new T.Vector3();
    palmSpots.forEach(([x, y, z, h, lean, dir], i) => {
      eul.set(0, dir, lean, 'XYZ');
      dummy.position.set(x, y, z);
      dummy.rotation.copy(eul);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      trunks.setMatrixAt(i, dummy.matrix);
      up.set(0, 1, 0).applyEuler(eul).multiplyScalar(h);
      dummy.position.set(x + up.x, y + up.y, z + up.z);
      dummy.rotation.set(0, dir * 1.7 + i * 0.6, 0);
      dummy.scale.setScalar(rr(0.92, 1.14));
      dummy.updateMatrix();
      crowns.setMatrixAt(i, dummy.matrix);
    });
    trunks.instanceMatrix.needsUpdate = true;
    crowns.instanceMatrix.needsUpdate = true;
    trunks.frustumCulled = false;
    crowns.frustumCulled = false;
    out.add(trunks, crowns);
    return out;
  }

  function meshFromBatch(batch, mat) {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(batch.pos, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(batch.col, 3));
    geo.computeVertexNormals();
    return new T.Mesh(geo, mat);
  }

  // ---- Promenade, street, streetlights ----------------------------------
  function buildStreet() {
    addBox(detail, 0, -0.05, -30.8, 700, 0.22, 14.6, rgb(0x8c887e));
    addBox(detail, 0, 0.135, -25.9, 700, 0.08, 2.8, rgb(0xb7ac9a));
    addBox(detail, 0, 0.14, -35.2, 700, 0.08, 2.2, rgb(0xa89e8d));
    addBox(detail, 0, 0.155, -30.45, 700, 0.06, 6.5, rgb(0x3c414b));
    addBox(detail, 0, 0.185, -28.02, 700, 0.05, 0.18, rgb(0xd6cdbb));
    addBox(detail, 0, 0.185, -32.88, 700, 0.05, 0.18, rgb(0xd6cdbb));
    // Dashed lane lines.
    for (let x = -338; x < 338; x += 6.4) {
      addBox(detail, x, 0.195, -29.35, 2.7, 0.014, 0.09, rgb(0xd9d2bd));
      addBox(detail, x + 2.1, 0.195, -32.28, 2.7, 0.014, 0.09, rgb(0xd9d2bd));
    }
    // Streetlight poles with warm lamp heads.
    let li = 0;
    for (let x = -334; x <= 334; x += 8.2) {
      addBox(detail, x, 0.17, -27.32, 0.1, 3.15, 0.1, rgb(0x2e3944));
      addBox(detail, x, 3.3, -27.58, 0.08, 0.08, 0.62, rgb(0x2e3944));
      addBox(detail, x, 3.22, -27.88, 0.36, 0.09, 0.2, rgb(0x384452));
      addBox(glow, x, 3.13, -27.88, 0.26, 0.06, 0.14, rgb(0xffd193));
      if (li % 2 === 0) addTree(x + 2.6, 0.17, -28.32, 0.6);
      li++;
    }
    // Coconut palms along the promenade.
    for (let x = -334; x < 336; x += 11.6) {
      addPalm(x + rr(-1.8, 1.8), 0.17, -26.35 + rr(-0.4, 0.4), rr(6.2, 9.4), rr(0.02, 0.11));
    }
    // Low hedge strips framing the promenade walk.
    for (let x = -336; x < 336; x += 14.5) {
      addBox(detail, x, 0.42, -25.55, 6.8, 0.42, 0.55, rgb(0x37573a));
    }
  }

  // ---- Landmarks ---------------------------------------------------------
  // Elephant's Nose-style lighthouse on a headland.
  function placeLighthouse(x, z) {
    const baseY = hillHeight(x, z) - 0.35;
    addCylinder(detail, x, baseY, z, 3.2, 2.8, 1.4, 10, rgb(0xd9d2c2));
    addCylinder(detail, x, baseY + 1.3, z, 1.05, 0.78, 9.2, 10, rgb(0xf0ebe0));
    addCylinder(detail, x, baseY + 5.2, z, 1.01, 0.98, 1.7, 10, rgb(0xb3402f));
    addCylinder(detail, x, baseY + 7.9, z, 0.88, 0.84, 1.5, 10, rgb(0xb3402f));
    addCylinder(detail, x, baseY + 10.4, z, 1.28, 1.28, 0.28, 12, rgb(0x8d9298));
    addCylinder(detail, x, baseY + 10.65, z, 0.72, 0.72, 1.35, 10, rgb(0x2f3b48));
    addCylinder(detail, x, baseY + 10.7, z, 0.55, 0.55, 1.15, 10, rgb(0xffe2a6));
    addCylinder(detail, x, baseY + 12.0, z, 1.02, 0.12, 1.35, 10, rgb(0x8f3c2d));
    addBox(glow, x, baseY + 11.35, z, 0.9, 0.75, 0.9, rgb(0xffd690));
    for (let k = 0; k < 4; k++) {
      const a = k * 1.57 + 0.5;
      addTree(x + Math.cos(a) * rr(4.5, 7), baseY + 0.6, z + Math.sin(a) * rr(4, 6), rr(1.4, 2.2));
    }
  }

  // Kailasagiri-inspired temple gopuram on the western hill.
  function placeTemple(x, z) {
    const baseY = hillHeight(x, z) - 0.3;
    addBox(detail, x, baseY, z, 7.6, 1.6, 7.6, rgb(0xd8ceb8));
    addBox(detail, x, baseY + 1.6, z, 6.4, 0.5, 6.4, rgb(0xe7dcc4));
    const tiers = [
      [5.4, 2.3, 0xe9dfc8], [4.6, 2.2, 0xe4d4b6], [3.8, 2.1, 0xeee2c8],
      [3.0, 2.0, 0xdcc8a4], [2.2, 1.9, 0xece0c4],
    ];
    let y = baseY + 2.1;
    for (const [w, h, c] of tiers) {
      addBox(detail, x, y, z, w, h, w, rgb(c));
      addBox(detail, x, y + h - 0.16, z, w + 0.3, 0.18, w + 0.3, rgb(0xc4974c));
      y += h;
    }
    addCylinder(detail, x, y, z, 0.72, 0.2, 1.5, 8, rgb(0xc79b4e));
    addCylinder(detail, x, y + 1.5, z, 0.12, 0.02, 1.1, 6, rgb(0xd9b25c));
    addBox(glow, x, y + 2.5, z, 0.24, 0.24, 0.24, rgb(0xffd27a));
    for (let k = 0; k < 7; k++) {
      const a = k * 0.9 + 0.4;
      addTree(x + Math.cos(a) * rr(6.5, 10), baseY + 0.7, z + Math.sin(a) * rr(5.5, 8), rr(1.3, 2.1));
    }
  }

  // Small roadside shrines, water tanks and cell masts across the city.
  function placeWaterTower(x, z) {
    const st = rgb(0x9b958c), tank = rgb(0xdfe3e0);
    addCylinder(detail, x, 0.44, z, 0.18, 0.12, 7.5, 6, st);
    addCylinder(detail, x, 7.9, z, 1.9, 2.05, 2.3, 10, tank);
    addCylinder(detail, x, 10.2, z, 2.05, 0.2, 0.9, 10, rgb(0x8c9aa4));
    addBox(glow, x, 8.4, z, 0.16, 0.16, 0.16, rgb(0xff6a4f));
  }

  // ---- Curated tower cluster and skyline anchors -------------------------
  const towers = [];
  const towerSlots = [];
  function tower(def) {
    const top = placeBuilding({ ...def, balconies: false });
    towers.push({ ...def, top });
    towerSlots.push({ x: def.x, z: def.z, r: Math.max(def.w, def.d) * 0.5 + 2 });
    return top;
  }

  // Visible landmark cluster (around the berth view axis).
  {
    // Grand stepped hotel: warm podium, two setbacks, rooftop crown.
    const hx = -46, hz = -72;
    let top = tower({
      x: hx, z: hz, w: 19, d: 13.5, tint: 0xd9ceb9, base: true,
      levels: [
        { floors: 2, w: 19, d: 13.5, key: 'modernB', tint: 0xd9ceb9 },
        { floors: 9, w: 13, d: 10.5, key: 'modernA', tint: 0xe6dbc4, shape: 'chamfer' },
        { floors: 3, w: 9, d: 7.6, key: 'modernB', tint: 0xcfc4ad, shape: 'chamfer' },
      ],
    });
    addBox(detail, hx, top, hz, 6.6, 0.8, 5.6, concrete);
    addBox(detail, hx, top + 0.8, hz, 4.4, 1.3, 3.8, rgb(0xbdb4a2));
    addBox(detail, hx, top + 2.1, hz, 0.16, 4.6, 0.16, rgb(0x7b8187));
    addBox(glow, hx, top + 6.8, hz, 0.24, 0.24, 0.24, rgb(0xff5642));
    addBox(glow, hx, top + 0.3, hz + 2.86, 3.4, 0.22, 0.14, rgb(0xffd79b));
  }
  {
    // Cylindrical glass residential tower.
    const x = -88, z = -76;
    let top = tower({
      x, z, w: 13.5, d: 13.5, tint: 0xcfc6b4, base: true,
      levels: [
        { floors: 2, w: 13.5, d: 13.5, key: 'stone', tint: 0xcfc6b4 },
        { floors: 13, w: 10.4, d: 10.4, key: 'glass', tint: 0x86a3b4, shape: 'ellipse' },
      ],
    });
    addCylinder(detail, x, top, z, 4.4, 4.1, 0.5, 14, concrete);
    addCylinder(detail, x, top + 0.5, z, 2.6, 2.2, 1.5, 12, rgb(0x9aa6ab));
    addBox(detail, x, top + 2.0, z, 0.14, 4.0, 0.14, rgb(0x7b8187));
    addBox(glow, x, top + 6.1, z, 0.24, 0.24, 0.24, rgb(0xbfe4ff));
  }
  {
    // Slender glass tower with a blue crown light.
    const x = -18, z = -84;
    let top = tower({
      x, z, w: 13.5, d: 12.5, tint: 0xd4cabc, base: true,
      levels: [
        { floors: 2, w: 13.5, d: 12.5, key: 'modernB', tint: 0xd4cabc, shape: 'chamfer' },
        { floors: 14, w: 9.8, d: 9.0, key: 'glass', tint: 0x7d9bb0, shape: 'chamfer' },
      ],
    });
    addBox(detail, x, top, z, 7.6, 0.6, 6.9, concrete);
    addBox(detail, x, top + 0.6, z, 5.6, 2.1, 5.0, rgb(0x9fa8ad));
    addBox(detail, x, top + 1.2, z, 5.72, 0.42, 5.12, rgb(0x1b46e0));
    addBox(glow, x, top + 2.85, z, 2.4, 0.2, 2.2, rgb(0x8fd3ff));
    addBox(detail, x, top + 2.7, z, 0.13, 3.6, 0.13, rgb(0x7b8187));
  }
  {
    // Heritage stone tower near the civic square.
    const x = -120, z = -67;
    let top = tower({
      x, z, w: 13, d: 11, tint: 0xcbc1ae, base: true,
      levels: [
        { floors: 3, w: 13, d: 11, key: 'stone', tint: 0xcbc1ae },
        { floors: 5, w: 10.4, d: 8.8, key: 'stone', tint: 0xd6ccb8, shape: 'chamfer' },
        { floors: 2, w: 7.2, d: 6.4, key: 'stone', tint: 0xbdb39f, shape: 'chamfer' },
      ],
    });
    addBox(detail, x, top, z, 5.4, 0.5, 4.8, concrete);
    addCylinder(detail, x, top + 0.5, z, 2.0, 1.5, 2.2, 10, rgb(0xd0c5ae));
    addCylinder(detail, x, top + 2.7, z, 1.3, 0.25, 1.6, 10, rgb(0x8f7a62));
    addBox(glow, x, top + 4.4, z, 0.2, 0.2, 0.2, rgb(0xffd27a));
  }
  {
    // Warm stepped block on the right wing.
    let top = tower({
      x: 44, z: -78, w: 17, d: 13, tint: 0xd8c8a8, base: true,
      levels: [
        { floors: 2, w: 17, d: 13, key: 'modernA', tint: 0xd8c8a8 },
        { floors: 7, w: 12.5, d: 10, key: 'modernB', tint: 0xd7c3a0, shape: 'chamfer' },
        { floors: 2, w: 8.5, d: 7.2, key: 'modernA', tint: 0xc9b38e, shape: 'chamfer' },
      ],
    });
    addBox(detail, 44, top, -78, 5, 0.8, 4.2, concrete);
    addBox(glow, 44, top + 1.0, -78, 0.2, 0.2, 0.2, rgb(0xff5642));
  }
  // Skyline anchors extending across both wings so no view is ever empty.
  const wingTowers = [
    { x: 98, z: -84, w: 13, d: 12, pf: 2, sf: 11, key: 'glass', tint: 0x7795aa, shape: 'chamfer' },
    { x: 158, z: -80, w: 15, d: 12, pf: 2, sf: 8, key: 'modernB', tint: 0xd2c6ae },
    { x: 226, z: -84, w: 13, d: 12, pf: 2, sf: 10, key: 'glass', tint: 0x6f8da4, shape: 'chamfer' },
    { x: 296, z: -80, w: 15, d: 12, pf: 2, sf: 8, key: 'modernA', tint: 0xd7c9ae },
    { x: 358, z: -82, w: 12, d: 11, pf: 2, sf: 9, key: 'glass', tint: 0x7c99ad, shape: 'chamfer' },
    { x: -164, z: -82, w: 13, d: 12, pf: 2, sf: 11, key: 'glass', tint: 0x7391a7, shape: 'chamfer' },
    { x: -224, z: -78, w: 15, d: 12, pf: 2, sf: 9, key: 'modernB', tint: 0xcfc4ae },
    { x: -286, z: -84, w: 13, d: 12, pf: 2, sf: 10, key: 'glass', tint: 0x7d99ac, shape: 'chamfer' },
    { x: -348, z: -80, w: 14, d: 12, pf: 2, sf: 8, key: 'modernA', tint: 0xd4c7b0 },
  ];
  for (const t of wingTowers) {
    const top = tower({
      x: t.x, z: t.z, w: t.w, d: t.d, tint: t.tint, base: true,
      levels: [
        { floors: t.pf, w: t.w, d: t.d, key: 'modernB', tint: 0xcfc4b2, shape: 'chamfer' },
        { floors: t.sf, w: t.w * 0.72, d: t.d * 0.74, key: t.key, tint: t.tint, shape: t.shape || 'chamfer' },
      ],
    });
    if (t.key === 'glass') {
      addBox(detail, t.x, top, t.z, t.w * 0.6, 0.9, t.d * 0.6, concrete);
      addBox(glow, t.x, top + 1.0, t.z, 0.2, 0.2, 0.2, rgb(0xff5642));
    }
  }

  // ---- Moving road traffic ------------------------------------------------
  function buildTransit() {
    // Small road vehicles: buses, autorickshaws and cars.
    const vehMat = new T.MeshStandardMaterial({
      vertexColors: true, roughness: 0.55, metalness: 0.18, envMapIntensity: 0.45, fog: true,
    });
    patchCityFog(vehMat, 0.36);
    function buildCar(color) {
      const b = { pos: [], col: [] };
      addBox(b, 0, 0.42, 0, 4.0, 0.66, 1.6, rgb(color));
      addBox(b, -0.25, 1.08, 0, 2.0, 0.52, 1.44, rgb(0x2a3743));
      addBox(b, -0.25, 1.58, 0, 1.86, 0.08, 1.38, rgb(color));
      addBox(b, 2.01, 0.72, 0.52, 0.05, 0.18, 0.32, rgb(0xffe8c2));
      addBox(b, 2.01, 0.72, -0.52, 0.05, 0.18, 0.32, rgb(0xffe8c2));
      addBox(b, -2.01, 0.74, 0.55, 0.05, 0.16, 0.3, rgb(0xd8452f));
      addBox(b, -2.01, 0.74, -0.55, 0.05, 0.16, 0.3, rgb(0xd8452f));
      return b;
    }
    function buildAuto() {
      const b = { pos: [], col: [] };
      addBox(b, 0, 0.36, 0, 2.5, 0.72, 1.36, rgb(0xdfb23c));
      addBox(b, -0.1, 1.08, 0, 2.15, 0.78, 1.32, rgb(0x252c34));
      addBox(b, 1.02, 0.98, 0, 0.5, 0.42, 1.3, rgb(0x394653));
      addBox(b, 1.27, 0.68, 0, 0.05, 0.16, 0.9, rgb(0xffe8c2));
      addBox(b, -1.27, 0.7, 0, 0.05, 0.16, 0.8, rgb(0xd8452f));
      return b;
    }
    function buildBus(color, stripe) {
      const b = { pos: [], col: [] };
      addBox(b, 0, 0.4, 0, 8.8, 2.3, 2.26, rgb(color));
      addBox(b, 0, 0.95, 0, 8.82, 0.42, 2.28, rgb(stripe));
      addBox(b, 0, 2.68, 0, 8.5, 0.14, 2.1, rgb(0xb9bebf));
      for (let k = 0; k < 6; k++) {
        const wx = -3.4 + k * 1.36;
        addBox(b, wx, 1.85, 1.13, 1.02, 0.62, 0.03, rgb(0x283b4c));
        addBox(b, wx, 1.85, -1.13, 1.02, 0.62, 0.03, rgb(0x283b4c));
        addBox(b, wx, 1.9, 1.15, 0.8, 0.42, 0.02, rgb(0xffd9a0));
        addBox(b, wx, 1.9, -1.15, 0.8, 0.42, 0.02, rgb(0xffd9a0));
      }
      addBox(b, 4.41, 0.82, 0.72, 0.05, 0.22, 0.4, rgb(0xffe8c2));
      addBox(b, 4.41, 0.82, -0.72, 0.05, 0.22, 0.4, rgb(0xffe8c2));
      addBox(b, -4.41, 0.85, 0.72, 0.05, 0.2, 0.36, rgb(0xd8452f));
      addBox(b, -4.41, 0.85, -0.72, 0.05, 0.2, 0.36, rgb(0xd8452f));
      return b;
    }
    const vehicleDefs = [
      { batch: buildBus(0xeee7d6, 0x0b6353), lane: -28.85, dir: 1, start: -44, speed: 4.6 },
      { batch: buildBus(0xdcd6c4, 0x1b46e0), lane: -32.72, dir: -1, start: 16, speed: 4.1 },
      { batch: buildAuto(), lane: -28.85, dir: 1, start: -12, speed: 5.4 },
      { batch: buildAuto(), lane: -28.85, dir: 1, start: -74, speed: 5.0 },
      { batch: buildCar(0xdfe2e0), lane: -32.72, dir: -1, start: -26, speed: 6.2 },
      { batch: buildCar(0xb54a38), lane: -32.72, dir: -1, start: -66, speed: 5.8 },
      { batch: buildCar(0x4a6c88), lane: -32.72, dir: -1, start: 8, speed: 5.5 },
      { batch: buildCar(0xd7c9a8), lane: -28.85, dir: 1, start: -98, speed: 5.2 },
    ];
    const vehicles = vehicleDefs.map(v => {
      const mesh = meshFromBatch(v.batch, vehMat);
      mesh.position.set(v.start, 0.2, v.lane);
      mesh.rotation.y = v.dir > 0 ? 0 : Math.PI;
      mesh.castShadow = false;
      group.add(mesh);
      return { ...v, mesh };
    });

    return (seconds) => {
      for (const v of vehicles) {
        let x = v.start + v.dir * v.speed * seconds;
        x = ((x + 352) % 704 + 704) % 704 - 352;
        v.mesh.position.x = x;
      }
    };
  }

  // ---- Urban fabric ------------------------------------------------------
  function addBillboard(cx, topY, cz, w, yaw, colorHex) {
    const postCol = rgb(0x4c5158);
    for (const sx of [-w * 0.28, w * 0.28]) {
      const p = localToWorld(cx, cz, yaw, sx, 0);
      addBox(detail, p[0], topY + 0.1, p[1], 0.14, 2.3, 0.14, postCol, yaw);
    }
    const q = localToWorld(cx, cz, yaw, 0, 0);
    addBox(detail, q[0], topY + 0.2, q[1], w * 0.74, 1.95, 0.14, rgb(colorHex), yaw);
    addBox(detail, q[0], topY + 1.0, q[1], w * 0.52, 0.3, 0.18, rgb(0xf7eede), yaw);
    addBox(detail, q[0], topY + 0.48, q[1], w * 0.34, 0.16, 0.18, rgb(0xf7eede), yaw);
  }
  function slotBlocks(cx, z, w, d, pad = 2) {
    return towerSlots.some(s =>
      Math.abs(cx - s.x) < w * 0.5 + s.r + pad &&
      Math.abs(z - s.z) < d * 0.5 + 9 + pad);
  }

  function pickStyle(weights) {
    let r = rnd();
    for (const [key, wgt] of weights) {
      r -= wgt;
      if (r <= 0) return key;
    }
    return weights[0][0];
  }

  function fillRow(o) {
    let x = o.x0;
    while (x < o.x1) {
      if (rnd() < (o.gapChance ?? 0)) {
        const gw = rr(o.gapMin ?? 4, o.gapMax ?? 9);
        const gx = x + gw * 0.5;
        const gz = o.zBase + rr(-(o.zJit ?? 0.5), o.zJit ?? 0.5);
        if (!(o.skip && o.skip(gx, gz, gw, 4))) {
          addTree(gx + rr(-1, 1), 0.55, gz + rr(-1.2, 1.2), rr(1.15, 1.85));
          addTree(gx + rr(-gw * 0.28, gw * 0.28), 0.55, gz + rr(-2, 2), rr(1.0, 1.6));
          if (rnd() < 0.55) addTree(gx + rr(-gw * 0.3, gw * 0.3), 0.55, gz + rr(-2.4, 2.4), rr(1.2, 1.8));
          if (rnd() < 0.5) addPalm(gx + rr(-1, 1), 0.1, gz + rr(-1.6, 1.6), rr(5.4, 7.8), rr(0.02, 0.1));
        }
        x += gw;
        continue;
      }
      const w = rr(o.wMin, o.wMax);
      const d = rr(o.dMin, o.dMax);
      const cx = x + w * 0.5;
      x += w + rr(o.seamMin ?? 0.3, o.seamMax ?? 0.9);
      const z = o.zBase + rr(-(o.zJit ?? 0), o.zJit ?? 0);
      if (o.skip && o.skip(cx, z, w, d)) continue;
      const key = pickStyle(o.styles);
      let floors = Math.max(1, Math.round(rr(o.fMin, o.fMax) + (rnd() < (o.bonusChance ?? 0.1) ? (o.bonus ?? 2) : 0)));
      if (key === 'glass') floors = Math.max(floors, o.glassMin ?? 7);
      if (floors > 10) floors = 10;
      const tint = key === 'glass'
        ? pick(GLASS_PALETTE)
        : pick(o.haze ? HAZE_PALETTE : (key === 'modernA' || key === 'modernB') && rnd() < 0.45 ? MODERN_PALETTE : o.palette);
      const def = {
        x: cx, z, w, d, floors, key, tint,
        yaw: rr(-(o.yawJit ?? 0.02), o.yawJit ?? 0.02),
        balconies: rnd() < (o.balconyChance ?? 0),
        awning: o.awnings ? rnd() < (o.awnChance ?? 0.5) : false,
        roof: 'flat',
      };
      if (floors <= (o.gableMax ?? 1) && rnd() < (o.gableChance ?? 0)) def.roof = 'gable';
      const setback = o.setbackChance && floors >= 4 && rnd() < o.setbackChance;
      if (setback) {
        const topFloors = 1 + (rnd() < 0.4 ? 1 : 0);
        def.levels = [
          { floors: floors - topFloors, w, d, key, tint },
          { floors: topFloors, w: w * rr(0.64, 0.8), d: d * rr(0.7, 0.84),
            key, tint: key === 'glass' ? tint : pick(o.haze ? HAZE_PALETTE : o.palette), shape: 'chamfer' },
        ];
      }
      const topY = placeBuilding(def);
      if (o.billboardChance && floors <= 5 && w > 6.5 && rnd() < o.billboardChance) {
        addBillboard(cx, topY, z + d * 0.3, w, def.yaw,
          pick([0x1b46e0, 0x8f5a16, 0x0b6353, 0xb8533c, 0x7c2d2a, 0x2f6b3f]));
      }
      // Encourage climbing greenery along the street edge.
      if (o.plazaChance && rnd() < o.plazaChance) {
        addTree(cx + rr(-w * 0.3, w * 0.3), 0.55, z + d / 2 + rr(1.2, 2.2), rr(0.9, 1.5));
      }
    }
  }

  buildStreet();

  // Row A: continuous pastel shopfront wall along the promenade.
  fillRow({
    x0: -352, x1: 356, zBase: -38.4, zJit: 0.45,
    wMin: 4.8, wMax: 9.8, dMin: 5.2, dMax: 7.2,
    seamMin: 0.16, seamMax: 0.34, yawJit: 0.012,
    fMin: 0.8, fMax: 2.9, bonusChance: 0.07, bonus: 1,
    palette: STREET_PALETTE,
    styles: [['plasterA', 0.32], ['plasterB', 0.3], ['modernA', 0.18], ['modernB', 0.12], ['stone', 0.08]],
    awnings: true, awnChance: 0.46, balconyChance: 0.6,
    gableMax: 2, gableChance: 0.26, billboardChance: 0.15,
  });

  // Row B: leafy mid-rise apartments with courtyard gaps.
  fillRow({
    x0: -352, x1: 356, zBase: -48.9, zJit: 1.3,
    wMin: 8, wMax: 14.5, dMin: 6.8, dMax: 9.2,
    seamMin: 0.4, seamMax: 1.2, yawJit: 0.025,
    gapChance: 0.17, gapMin: 4.5, gapMax: 9,
    fMin: 2, fMax: 4.4, bonusChance: 0.14, bonus: 2,
    palette: STREET_PALETTE,
    styles: [['plasterA', 0.25], ['plasterB', 0.23], ['modernA', 0.24], ['modernB', 0.18], ['stone', 0.1]],
    balconyChance: 0.36, gableMax: 2, gableChance: 0.08,
    plazaChance: 0.18, setbackChance: 0.12, billboardChance: 0.08,
  });

  // Row C: taller apartments and offices broken up around tower plazas.
  fillRow({
    x0: -352, x1: 356, zBase: -64.2, zJit: 2.5,
    wMin: 10, wMax: 17.5, dMin: 8.4, dMax: 11.4,
    seamMin: 0.7, seamMax: 2.0, yawJit: 0.035,
    gapChance: 0.28, gapMin: 5, gapMax: 12,
    fMin: 3, fMax: 6.3, bonusChance: 0.15, bonus: 2, glassMin: 6,
    palette: MODERN_PALETTE,
    styles: [['modernA', 0.24], ['modernB', 0.2], ['plasterA', 0.13], ['plasterB', 0.11], ['stone', 0.1], ['glass', 0.22]],
    gableMax: 0, plazaChance: 0.15, setbackChance: 0.2,
    skip: (cx, z, w, d) => slotBlocks(cx, z, w, d, 3),
  });

  // Row D: hazier residential skyline at the foot of the hills.
  fillRow({
    x0: -352, x1: 356, zBase: -84.5, zJit: 3.5,
    wMin: 12, wMax: 19.5, dMin: 9, dMax: 12.8,
    seamMin: 1.2, seamMax: 3.4, yawJit: 0.04,
    gapChance: 0.38, gapMin: 8, gapMax: 16,
    fMin: 3.5, fMax: 6.4, bonusChance: 0.14, bonus: 2.5, glassMin: 6,
    palette: HAZE_PALETTE, haze: true,
    styles: [['modernA', 0.24], ['modernB', 0.2], ['plasterA', 0.13], ['plasterB', 0.11], ['glass', 0.32]],
    skip: (cx, z, w, d) => slotBlocks(cx, z, w, d, 4),
  });

  // Greenery around tower plazas.
  for (const t of towers) {
    const rad = Math.max(t.w, t.d) * 0.5 + rr(3.2, 5.2);
    for (let k = 0; k < 3; k++) {
      const a = rr(0, 6.28);
      addTree(t.x + Math.cos(a) * rad, 0.6, t.z + Math.abs(Math.sin(a)) * rad * 0.6 + 1, rr(1.2, 2.2));
    }
    if (rnd() < 0.45) addPalm(t.x - rad * 0.7, 0.15, t.z + rad * 0.55, rr(5.5, 8), rr(0.02, 0.09));
  }

  // ---- Landmarks on the hills -------------------------------------------
  placeLighthouse(27, -120);
  placeTemple(-112, -134);
  // Small white gopuram-style shrine in the city for foreground texture.
  {
    const sx = 12, sz = -47.5;
    addBox(detail, sx, 0.44, sz, 4.4, 3.2, 4.2, rgb(0xefe4cc));
    addBox(detail, sx, 3.64, sz, 3.2, 1.5, 3.0, rgb(0xe6d4b4));
    addBox(detail, sx, 5.14, sz, 2.1, 1.4, 2.0, rgb(0xefe0c2));
    addBox(detail, sx, 6.54, sz, 1.1, 1.5, 1.0, rgb(0xd6a24e));
    addBox(detail, sx, 8.04, sz, 0.5, 0.9, 0.5, rgb(0xd9b25c));
  }

  // ---- Houses climbing the lower slopes of the hills --------------------
  let houses = 0;
  for (let tries = 0; tries < 900 && houses < 175; tries++) {
    const hx = rr(-345, 348);
    const hz = rr(-138, -100.5);
    const h = hillHeight(hx, hz);
    if (h < 2.2 || h > 24) continue;
    const hw = rr(4.2, 8.2), hd = rr(3.6, 6.2);
    const hfloors = 1 + Math.floor(rnd() * 2.5);
    const hkey = pick(['plasterA', 'plasterB', 'plasterA', 'modernA']);
    const htint = pick(rnd() < 0.72 ? STREET_PALETTE : HAZE_PALETTE);
    placeBuilding({
      x: hx, z: hz, w: hw, d: hd, floors: hfloors, key: hkey, tint: htint,
      yaw: rr(-0.38, 0.38), base: false, baseY: h - 0.55, plain: true,
      roof: rnd() < 0.28 ? 'gable' : 'flat',
    });
    houses++;
    if (rnd() < 0.5) addTree(hx + rr(-6.5, 6.5), h + 0.4, hz + rr(-4, 4), rr(1.3, 2.2));
    if (rnd() < 0.2) addPalm(hx + rr(-5, 5), h - 0.1, hz + rr(-3, 3), rr(4.8, 7.6), rr(0.02, 0.1));
  }

  // Woodland canopy across the ridges and valley.
  for (let i = 0; i < 460; i++) {
    const tx = rr(-404, 404);
    const tz = rr(-192, -98);
    const th = hillHeight(tx, tz);
    if (th < 0.7) continue;
    addTree(tx, th - 0.15, tz, rr(1.2, 2.6));
  }

  // ---- Assemble meshes ---------------------------------------------------
  group.add(buildTerrain());
  group.add(buildTrees());
  group.add(buildPalms());

  for (const [key, batch] of batches.map) {
    if (!batch.pos.length) continue;
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(batch.pos, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(batch.col, 3));
    if (batch.uv) geo.setAttribute('uv', new T.Float32BufferAttribute(batch.uv, 2));
    geo.computeVertexNormals();
    let mat;
    if (key === 'storefront') mat = storefrontMat;
    else if (key === 'detail') mat = detailMat;
    else if (key === 'glow') mat = glowMat;
    else mat = matByKey[key];
    const mesh = new T.Mesh(geo, mat);
    mesh.name = 'City ' + key;
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    group.add(mesh);
  }

  const updateTransit = buildTransit();

  return {
    group,
    update(seconds, dusk) {
      const glow = clamp(dusk ?? 0.7, 0.4, 1.1);
      for (const mat of materials) {
        mat.emissiveIntensity = mat.userData.baseEmissive * (0.62 + 0.52 * glow);
      }
      storefrontMat.emissiveIntensity = storefrontMat.userData.baseEmissive * (0.52 + 0.55 * glow);
      updateTransit(seconds);
    },
  };
}
