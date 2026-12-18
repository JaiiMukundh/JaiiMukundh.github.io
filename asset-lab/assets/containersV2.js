import * as THREE from 'three';
import {
  createContainerLiveryAtlas,
  createCorrugatedTextures,
} from './texturesV2.js';

/**
 * Exact scene-scale container dimensions matching ship bay spacing:
 *  - Ship bays sit at x = -2.45 + bay * 0.96 (0.10 clearance for 40ft)
 *  - Hatch tops sit at y = 0.562
 */
export const CONTAINER_DIMS = {
  '40ft': { L: 0.86, H: 0.31, W: 0.38 },
  '20ft': { L: 0.42, H: 0.31, W: 0.38 },
  hc: { L: 0.86, H: 0.345, W: 0.38 },
  reefer: { L: 0.86, H: 0.31, W: 0.38 },
};

const geoCache = new Map();
let extraTexCache = null;

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function createAuxiliaryContainerTextures() {
  if (extraTexCache) return extraTexCache;

  // 1) Crisp unstretched 20ft livery strip atlas (512x512, 4 brands)
  const w20 = 512;
  const h20 = 512;
  const c20 = makeCanvas(w20, h20);
  const g20 = c20.getContext('2d');
  const brands20 = [
    ['#183878', '#0a1b47', '#f7f4eb', 'CMA CGM', 'CMAU 204819 3', '22G1'],
    ['#3d4a66', '#141e38', '#f7f4eb', 'COSCO', 'COSU 208914 7', '22G1'],
    ['#6ca3b3', '#235670', '#f7f4eb', 'MAERSK', 'MSKU 219044 1', '22G1'],
    ['#a84b49', '#5a262a', '#f7f4eb', 'HAPAG', 'HLXU 213490 5', '22G1'],
  ];
  const rH = h20 / 4;
  brands20.forEach(([base, shadow, ink, name, serial, iso], i) => {
    const y0 = i * rH;
    g20.save();
    g20.translate(0, y0);
    g20.fillStyle = base;
    g20.fillRect(0, 0, w20, rH);
    const shade = g20.createLinearGradient(0, 0, 0, rH);
    shade.addColorStop(0, 'rgba(12,16,22,0.3)');
    shade.addColorStop(0.12, 'rgba(255,248,236,0.1)');
    shade.addColorStop(0.75, 'rgba(0,0,0,0.03)');
    shade.addColorStop(1, 'rgba(16,14,12,0.32)');
    g20.fillStyle = shade;
    g20.fillRect(0, 0, w20, rH);

    // Painted subtle corrugation ribs (replaces heavy vertex ribs cleanly!)
    for (let rx = 0; rx < 320; rx += 16) {
      g20.fillStyle = 'rgba(0,0,0,0.09)';
      g20.fillRect(rx, 8, 5, rH - 16);
      g20.fillStyle = 'rgba(255,255,255,0.06)';
      g20.fillRect(rx + 6, 8, 4, rH - 16);
    }

    // Side lettering: pre-compensate horizontal aspect for 20ft wall (2.50:1 UV vs 1.35:1 physical)
    g20.save();
    g20.translate(18, 0);
    g20.scale(1.82, 1.0);
    g20.fillStyle = ink;
    g20.textBaseline = 'middle';
    g20.font = '800 22px Arial, sans-serif';
    g20.fillText(name, 0, 56, 120);
    g20.fillRect(0, 76, 66, 3);
    g20.font = '700 9px monospace';
    g20.fillText(serial, 0, 96, 125);
    g20.fillText(iso, 118, 30);
    g20.restore();

    // Double doors (320..448)
    g20.fillStyle = shadow;
    g20.fillRect(382, 4, 4, rH - 8);
    g20.strokeStyle = shadow;
    g20.lineWidth = 2;
    for (const dx of [332, 392]) {
      for (const sy of [16, 44, 72, 98]) g20.strokeRect(dx, sy, 44, 14);
    }
    g20.fillStyle = '#aeb5ba';
    for (const bx of [342, 368, 400, 426]) {
      g20.fillRect(bx, 6, 3, rH - 12);
    }

    // Steel strip (448..480) & dark casting strip (480..512)
    g20.fillStyle = '#9aa3a7';
    g20.fillRect(448, 0, 32, rH);
    g20.fillStyle = shadow;
    g20.fillRect(480, 0, 32, rH);

    // Subtle edge weathering
    g20.fillStyle = 'rgba(72,44,28,0.25)';
    g20.fillRect(0, rH - 6, 448, 6);
    g20.fillRect(0, 0, 448, 4);
    g20.restore();
  });

  const tex20 = new THREE.CanvasTexture(c20);
  tex20.colorSpace = THREE.SRGBColorSpace;
  tex20.anisotropy = 4;
  tex20.wrapS = tex20.wrapT = THREE.ClampToEdgeWrapping;

  // 2) Crisp Reefer Texture Atlas (1024x256):
  const rw = 1024;
  const rh = 256;
  const rc = makeCanvas(rw, rh);
  const rg = rc.getContext('2d');
  const rrC = makeCanvas(rw, rh);
  const rrg = rrC.getContext('2d');

  rg.fillStyle = '#f0eee8';
  rg.fillRect(0, 0, rw, rh);
  rrg.fillStyle = '#8c8c8c';
  rrg.fillRect(0, 0, rw, rh);

  for (let x = 24; x < 606; x += 48) {
    rg.fillStyle = 'rgba(130,138,146,0.16)';
    rg.fillRect(x, 14, 2, rh - 28);
    rg.fillStyle = 'rgba(255,255,255,0.45)';
    rg.fillRect(x + 2, 14, 1, rh - 28);
  }
  const rGrad = rg.createLinearGradient(0, 0, 0, rh);
  rGrad.addColorStop(0, 'rgba(38,48,58,0.18)');
  rGrad.addColorStop(0.1, 'rgba(255,255,255,0.12)');
  rGrad.addColorStop(0.84, 'rgba(0,0,0,0.02)');
  rGrad.addColorStop(1, 'rgba(54,50,46,0.22)');
  rg.fillStyle = rGrad;
  rg.fillRect(0, 0, 810, rh);

  // Cyan-navy thermal stripe & branding
  rg.fillStyle = '#17648f';
  rg.fillRect(0, 152, 606, 26);
  rg.fillStyle = '#38a7c7';
  rg.fillRect(0, 144, 606, 8);
  rg.fillStyle = '#123e5c';
  rg.font = '800 44px Arial, sans-serif';
  rg.textBaseline = 'middle';
  rg.fillText('REEFER', 42, 86);
  rg.fillStyle = '#2c88a8';
  rg.font = '700 18px monospace';
  rg.fillText('-25°C  COLD CHAIN', 238, 86);
  rg.fillStyle = '#263442';
  rg.font = '700 15px monospace';
  rg.fillText('MRKU 884210 9', 432, 42);
  rg.fillText('45R1', 432, 64);

  // Rear doors (614..810)
  rg.fillStyle = '#e6e4de';
  rg.fillRect(614, 0, 196, rh);
  rg.fillStyle = '#5c6670';
  rg.fillRect(710, 6, 4, rh - 12);
  rg.strokeStyle = '#aeb6bc';
  rg.lineWidth = 3;
  rg.strokeRect(628, 14, 72, rh - 28);
  rg.strokeRect(724, 14, 72, rh - 28);
  rg.fillStyle = '#9aa4ac';
  for (const bx of [644, 682, 742, 780]) rg.fillRect(bx, 10, 5, rh - 20);
  rg.fillStyle = '#17648f';
  rg.fillRect(626, 152, 172, 22);

  // Front cooling machinery unit (810..994)
  rg.fillStyle = '#cfd5da';
  rg.fillRect(810, 0, 184, rh);
  rrg.fillStyle = '#686868';
  rrg.fillRect(810, 0, 184, rh);
  rg.fillStyle = '#222b33';
  rg.fillRect(822, 18, 160, rh - 36);
  for (const fx of [864, 940]) {
    const fy = 82;
    rg.fillStyle = '#12181f';
    rg.beginPath();
    rg.arc(fx, fy, 31, 0, Math.PI * 2);
    rg.fill();
    rg.strokeStyle = '#8b96a0';
    rg.lineWidth = 4;
    rg.stroke();
    rg.strokeStyle = '#48525c';
    rg.lineWidth = 2;
    for (const r of [12, 22]) {
      rg.beginPath();
      rg.arc(fx, fy, r, 0, Math.PI * 2);
      rg.stroke();
    }
    rg.beginPath();
    rg.moveTo(fx - 29, fy); rg.lineTo(fx + 29, fy);
    rg.moveTo(fx, fy - 29); rg.lineTo(fx, fy + 29);
    rg.stroke();
  }
  rg.fillStyle = '#182028';
  rg.fillRect(834, 134, 96, 86);
  rg.fillStyle = '#6e7a85';
  for (let ly = 140; ly < 218; ly += 8) rg.fillRect(838, ly, 88, 3);
  rg.fillStyle = '#dde2e6';
  rg.fillRect(938, 134, 38, 86);
  rg.fillStyle = '#17232c';
  rg.fillRect(943, 144, 28, 22);
  rg.fillStyle = '#38d39f';
  rg.fillRect(946, 149, 10, 6);
  rg.fillStyle = '#f5a623';
  rg.fillRect(959, 149, 8, 6);
  rg.fillStyle = '#2c353d';
  rg.fillRect(944, 178, 26, 30);
  rg.fillStyle = '#d4a63a';
  rg.fillRect(947, 182, 20, 4);

  rg.fillStyle = '#9aa4aa';
  rg.fillRect(994, 0, 15, rh);
  rg.fillStyle = '#232c34';
  rg.fillRect(1009, 0, 15, rh);

  const reeferMap = new THREE.CanvasTexture(rc);
  reeferMap.colorSpace = THREE.SRGBColorSpace;
  reeferMap.anisotropy = 4;
  reeferMap.wrapS = reeferMap.wrapT = THREE.ClampToEdgeWrapping;

  const reeferRough = new THREE.CanvasTexture(rrC);
  reeferRough.colorSpace = THREE.NoColorSpace;
  reeferRough.anisotropy = 4;
  reeferRough.wrapS = reeferRough.wrapT = THREE.ClampToEdgeWrapping;

  extraTexCache = { tex20, reeferMap, reeferRough };
  return extraTexCache;
}

/**
 * Lean hybrid container geometry (~110–140 tris per container, down ~7x from ~850 tris!).
 * Relies on the procedural corrugated normal map for fine rib micro-relief while retaining
 * crisp 3D end locking bars, corner rail collars, and corner block silhouettes.
 */
function buildDryContainerGeometry(L, H, W, uvLongEnd, uvDoorStart, uvDoorEnd, uvRoofStart, uvRoofEnd, uvSteel, uvDark) {
  const key = `leanDry:${L}:${H}:${W}:${uvLongEnd}`;
  if (geoCache.has(key)) return geoCache.get(key);

  const hx = L / 2;
  const hy = H / 2;
  const hz = W / 2;
  const positions = [];
  const normals = [];
  const uvs = [];

  const pushTri = (a, b, c, n, ua, ub, uc) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    normals.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]);
    uvs.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
  };
  const pushQuad = (a, b, c, d, u0, v0, u1, v1) => {
    const ab0 = b[0] - a[0], ab1 = b[1] - a[1], ab2 = b[2] - a[2];
    const ac0 = c[0] - a[0], ac1 = c[1] - a[1], ac2 = c[2] - a[2];
    let nx = ab1 * ac2 - ab2 * ac1;
    let ny = ab2 * ac0 - ab0 * ac2;
    let nz = ab0 * ac1 - ab1 * ac0;
    const len = Math.hypot(nx, ny, nz) || 1;
    const n = [nx / len, ny / len, nz / len];
    pushTri(a, b, c, n, [u0, v0], [u1, v0], [u1, v1]);
    pushTri(a, c, d, n, [u0, v0], [u1, v1], [u0, v1]);
  };
  // Lightweight outward-facing strip helper (avoids unnecessary hidden back/bottom faces)
  const addBar = (cx, cy, cz, sx, sy, sz, u0, u1, endDir = 0) => {
    const x0 = cx - sx / 2, x1 = cx + sx / 2;
    const y0 = cy - sy / 2, y1 = cy + sy / 2;
    const z0 = cz - sz / 2, z1 = cz + sz / 2;
    if (endDir >= 0) pushQuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], u0, 0.06, u1, 0.9);
    if (endDir <= 0) pushQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], u0, 0.06, u1, 0.9);
    pushQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], u0, 0.06, u1, 0.9);
    pushQuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], u0, 0.06, u1, 0.9);
  };

  // Main 6 faces (normal-mapped corrugated side walls + roof + doors)
  pushQuad([-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz], 0.006, 0.02, 0.006 + uvLongEnd, 0.98);
  pushQuad([hx, -hy, -hz], [-hx, -hy, -hz], [-hx, hy, -hz], [hx, hy, -hz], 0.006, 0.02, 0.006 + uvLongEnd, 0.98);
  pushQuad([-hx, hy, hz], [hx, hy, hz], [hx, hy, -hz], [-hx, hy, -hz], uvRoofStart, 0.04, uvRoofEnd, 0.96);
  pushQuad([-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz], uvDark, 0.1, uvDark + 0.004, 0.4);
  pushQuad([hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz], uvDoorStart, 0.02, uvDoorEnd, 0.98);
  pushQuad([-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz], uvDoorStart, 0.02, uvDoorEnd, 0.98);

  // Crisp subtle raised top/bottom side edge rails (catches sunlight glint nicely)
  for (const side of [-1, 1]) {
    const zRail = side * (hz + 0.003);
    pushQuad(
      side > 0 ? [-hx, hy - 0.015, zRail] : [hx, hy - 0.015, zRail],
      side > 0 ? [hx, hy - 0.015, zRail] : [-hx, hy - 0.015, zRail],
      side > 0 ? [hx, hy, zRail] : [-hx, hy, zRail],
      side > 0 ? [-hx, hy, zRail] : [hx, hy, zRail],
      0.01, 0.92, uvLongEnd * 0.8, 0.98
    );
    pushQuad(
      side > 0 ? [-hx, -hy, zRail] : [hx, -hy, zRail],
      side > 0 ? [hx, -hy, zRail] : [-hx, -hy, zRail],
      side > 0 ? [hx, -hy + 0.015, zRail] : [-hx, -hy + 0.015, zRail],
      side > 0 ? [-hx, -hy + 0.015, zRail] : [hx, -hy + 0.015, zRail],
      0.01, 0.02, uvLongEnd * 0.8, 0.08
    );
  }

  // 4 corner vertical post caps (read cleanly as steel ISO corner frames from any angle)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBar(sx * (hx - 0.01), 0, sz * (hz - 0.008), 0.028, H + 0.002, 0.026, uvDark, uvDark + 0.004, sx);
    }
  }

  // Twin vertical locking bars per end door (strong close-up door silhouette for tiny tri cost!)
  for (const end of [-1, 1]) {
    const fx = end * (hx + 0.005);
    for (const z of [-0.115, -0.042, 0.042, 0.115]) {
      addBar(fx, 0, z, 0.008, H - 0.032, 0.008, uvSteel, uvSteel + 0.005, end);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeBoundingSphere();
  geoCache.set(key, geo);
  return geo;
}

/**
 * Smooth insulated Reefer geometry with recessed cooling machinery end housing.
 * Both flanks use 0.01..0.585 UVs so `REEFER -25°C COLD CHAIN` reads left-to-right on BOTH sides!
 */
function buildReeferGeometry() {
  const key = 'reefer:lean40ft';
  if (geoCache.has(key)) return geoCache.get(key);

  const { L, H, W } = CONTAINER_DIMS.reefer;
  const hx = L / 2;
  const hy = H / 2;
  const hz = W / 2;
  const positions = [];
  const normals = [];
  const uvs = [];

  const pushTri = (a, b, c, n, ua, ub, uc) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    normals.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]);
    uvs.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
  };
  const pushQuad = (a, b, c, d, u0, v0, u1, v1) => {
    const ab0 = b[0] - a[0], ab1 = b[1] - a[1], ab2 = b[2] - a[2];
    const ac0 = c[0] - a[0], ac1 = c[1] - a[1], ac2 = c[2] - a[2];
    let nx = ab1 * ac2 - ab2 * ac1;
    let ny = ab2 * ac0 - ab0 * ac2;
    let nz = ab0 * ac1 - ab1 * ac0;
    const len = Math.hypot(nx, ny, nz) || 1;
    const n = [nx / len, ny / len, nz / len];
    pushTri(a, b, c, n, [u0, v0], [u1, v0], [u1, v1]);
    pushTri(a, c, d, n, [u0, v0], [u1, v1], [u0, v1]);
  };
  const addBox = (cx, cy, cz, sx, sy, sz, u0, u1, v0 = 0.05, v1 = 0.95) => {
    const x0 = cx - sx / 2, x1 = cx + sx / 2;
    const y0 = cy - sy / 2, y1 = cy + sy / 2;
    const z0 = cz - sz / 2, z1 = cz + sz / 2;
    pushQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], u0, v0, u1, v1);
    pushQuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], u0, v0, u1, v1);
    pushQuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], u0, v0, u1, v1);
    pushQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], u0, v0, u1, v1);
    pushQuad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], u0, v0, u1, v1);
  };

  const bodyMaxX = hx;
  const bodyMinX = -hx + 0.036;
  // Both flanks read left-to-right cleanly!
  pushQuad([bodyMinX, -hy, hz], [bodyMaxX, -hy, hz], [bodyMaxX, hy, hz], [bodyMinX, hy, hz], 0.01, 0.02, 0.585, 0.98);
  pushQuad([bodyMaxX, -hy, -hz], [bodyMinX, -hy, -hz], [bodyMinX, hy, -hz], [bodyMaxX, hy, -hz], 0.01, 0.02, 0.585, 0.98);
  // Clean spotless white roof band (no stencil bleed)
  pushQuad([bodyMinX, hy, hz], [bodyMaxX, hy, hz], [bodyMaxX, hy, -hz], [bodyMinX, hy, -hz], 0.02, 0.90, 0.56, 0.98);
  pushQuad([-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz], 0.988, 0.1, 0.996, 0.4);
  // Rear doors (+X) & recessed cooling machinery unit (-X)
  pushQuad([hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz], 0.60, 0.02, 0.79, 0.98);
  pushQuad([bodyMinX, -hy, -hz], [bodyMinX, -hy, hz], [bodyMinX, hy, hz], [bodyMinX, hy, -hz], 0.795, 0.04, 0.968, 0.96);

  // Projecting machinery shroud frame
  addBox(-hx + 0.018, hy - 0.014, 0, 0.036, 0.028, W, 0.972, 0.984);
  addBox(-hx + 0.018, -hy + 0.014, 0, 0.036, 0.028, W, 0.972, 0.984);
  addBox(-hx + 0.018, 0, -hz + 0.014, 0.036, H, 0.028, 0.972, 0.984);
  addBox(-hx + 0.018, 0, hz - 0.014, 0.036, H, 0.028, 0.972, 0.984);
  addBox(-hx + 0.022, -0.025, -0.105, 0.022, 0.095, 0.085, 0.972, 0.984);

  // 4 corner posts (clean silhouette)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(sx * (hx - 0.012), 0, sz * (hz - 0.012), 0.032, H, 0.032, 0.988, 0.996);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeBoundingSphere();
  geoCache.set(key, geo);
  return geo;
}

function createDry40Material(atlas) {
  const mat = new THREE.MeshStandardMaterial({
    map: atlas.map,
    normalMap: atlas.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughnessMap: atlas.roughnessMap,
    roughness: 0.72,
    metalness: 0.28,
    envMapIntensity: 1.0,
  });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aVariant;\nvarying vec2 vVariant;\nvarying float vEdgeAo;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vVariant = aVariant;
        float hAo = smoothstep(-0.16, -0.07, position.y);
        float cAo = 1.0 - smoothstep(0.36, 0.43, abs(position.x)) * 0.16;
        vEdgeAo = mix(0.76, 1.0, hAo) * cAo;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec2 vVariant;
        varying float vEdgeAo;
        vec2 cAtlasUv(vec2 uvIn, float rowIdx) {
          return vec2(uvIn.x, (7.0 - rowIdx + clamp(uvIn.y, 0.012, 0.988)) / 8.0);
        }`)
      .replace('#include <map_fragment>', `#ifdef USE_MAP
        vec2 cUv = cAtlasUv(vMapUv, vVariant.x);
        vec4 sampledDiffuseColor = texture2D(map, cUv);
        float grimeMask = vVariant.y * (1.0 - smoothstep(0.0, 0.55, vMapUv.y));
        sampledDiffuseColor.rgb *= mix(1.0, 0.78, grimeMask) * vEdgeAo;
        diffuseColor *= sampledDiffuseColor;
      #endif`)
      .replace('#include <roughnessmap_fragment>', `
        float roughnessFactor = roughness;
        #ifdef USE_ROUGHNESSMAP
          roughnessFactor *= texture2D(roughnessMap, cAtlasUv(vRoughnessMapUv, vVariant.x)).g;
        #endif`)
      .replace('#include <normal_fragment_maps>', `#ifdef USE_NORMALMAP_OBJECTSPACE
        normal = texture2D(normalMap, cAtlasUv(vNormalMapUv, vVariant.x)).xyz * 2.0 - 1.0;
        #ifdef FLIP_SIDED
          normal = -normal;
        #endif
        #ifdef DOUBLE_SIDED
          normal = normal * faceDirection;
        #endif
        normal = normalize(normalMatrix * normal);
      #elif defined(USE_NORMALMAP_TANGENTSPACE)
        vec3 mapN = texture2D(normalMap, cAtlasUv(vNormalMapUv, vVariant.x)).xyz * 2.0 - 1.0;
        mapN.xy *= normalScale;
        normal = normalize(tbn * mapN);
      #endif`);
  };
  return mat;
}

function createDry20Material(tex20, corrTex) {
  const mat = new THREE.MeshStandardMaterial({
    map: tex20,
    normalMap: corrTex.normalMap,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.62,
    metalness: 0.26,
    envMapIntensity: 0.95,
  });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aVariant;\nvarying vec2 vVariant;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvVariant = aVariant;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vVariant;')
      .replace('#include <map_fragment>', `#ifdef USE_MAP
        float r20 = mod(vVariant.x, 4.0);
        vec2 u20 = vec2(vMapUv.x, (3.0 - r20 + clamp(vMapUv.y, 0.015, 0.985)) / 4.0);
        vec4 sampledDiffuseColor = texture2D(map, u20);
        sampledDiffuseColor.rgb *= mix(1.0, 0.82, vVariant.y * (1.0 - vMapUv.y));
        diffuseColor *= sampledDiffuseColor;
      #endif`);
  };
  return mat;
}

/**
 * Reusable ultra-fast InstancedMesh container stack builder.
 * Renders 50-200+ mixed 40ft, High-Cube, 20ft, and Reefer containers in 3 draw calls!
 */
export function buildContainerStack(layoutSpec = []) {
  const items = Array.isArray(layoutSpec) ? layoutSpec : (layoutSpec.items || []);
  const anchor = (!Array.isArray(layoutSpec) && layoutSpec.anchor) || 'center';

  const atlas = createContainerLiveryAtlas();
  const corrTex = createCorrugatedTextures();
  const { tex20, reeferMap, reeferRough } = createAuxiliaryContainerTextures();

  const list40 = [];
  const list20 = [];
  const listReefer = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const type = it.type || '40ft';
    if (type === '20ft') list20.push(it);
    else if (type === 'reefer') listReefer.push(it);
    else list40.push(it);
  }

  const group = new THREE.Group();
  group.name = 'ContainerStackV2';
  const dummy = new THREE.Object3D();
  let drawCalls = 0;
  let triangles = 0;

  if (list40.length > 0) {
    const geoBase = buildDryContainerGeometry(
      0.86, 0.31, 0.38,
      0.582, 0.594, 0.788, 0.794, 0.968, 0.978, 0.990
    );
    const geo = geoBase.clone();
    const vars = new Float32Array(list40.length * 2);
    const mesh = new THREE.InstancedMesh(geo, createDry40Material(atlas), list40.length);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    for (let i = 0; i < list40.length; i++) {
      const it = list40[i];
      const isHC = it.type === 'hc';
      const sx = it.scale ? it.scale[0] : 1;
      const sy = (it.scale ? it.scale[1] : 1) * (isHC ? 0.345 / 0.31 : 1);
      const sz = it.scale ? it.scale[2] : 1;
      const halfH = 0.155 * sy;
      dummy.position.set(it.pos[0], it.pos[1] + (anchor === 'bottom' ? halfH : 0), it.pos[2]);
      dummy.rotation.set(0, it.rotY || 0, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      vars[i * 2] = Math.floor(Math.abs(it.livery ?? (i % 8))) % 8;
      vars[i * 2 + 1] = it.rust ?? 0.2;
    }
    geo.setAttribute('aVariant', new THREE.InstancedBufferAttribute(vars, 2));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.name = 'Containers40Dry';
    group.add(mesh);
    drawCalls += 1;
    triangles += (geo.attributes.position.count / 3) * list40.length;
  }

  if (list20.length > 0) {
    const geoBase = buildDryContainerGeometry(
      0.42, 0.31, 0.38,
      0.618, 0.625, 0.875, 0.88, 0.91, 0.90, 0.96
    );
    const geo = geoBase.clone();
    const vars = new Float32Array(list20.length * 2);
    const mesh = new THREE.InstancedMesh(geo, createDry20Material(tex20, corrTex), list20.length);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    for (let i = 0; i < list20.length; i++) {
      const it = list20[i];
      const sx = it.scale ? it.scale[0] : 1;
      const sy = it.scale ? it.scale[1] : 1;
      const sz = it.scale ? it.scale[2] : 1;
      dummy.position.set(it.pos[0], it.pos[1] + (anchor === 'bottom' ? 0.155 * sy : 0), it.pos[2]);
      dummy.rotation.set(0, it.rotY || 0, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      vars[i * 2] = Math.floor(Math.abs(it.livery ?? (i % 4))) % 4;
      vars[i * 2 + 1] = it.rust ?? 0.15;
    }
    geo.setAttribute('aVariant', new THREE.InstancedBufferAttribute(vars, 2));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.name = 'Containers20Dry';
    group.add(mesh);
    drawCalls += 1;
    triangles += (geo.attributes.position.count / 3) * list20.length;
  }

  if (listReefer.length > 0) {
    const geo = buildReeferGeometry();
    const mat = new THREE.MeshStandardMaterial({
      map: reeferMap,
      roughnessMap: reeferRough,
      roughness: 0.56,
      metalness: 0.24,
      envMapIntensity: 1.05,
    });
    const mesh = new THREE.InstancedMesh(geo, mat, listReefer.length);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    for (let i = 0; i < listReefer.length; i++) {
      const it = listReefer[i];
      const sx = it.scale ? it.scale[0] : 1;
      const sy = it.scale ? it.scale[1] : 1;
      const sz = it.scale ? it.scale[2] : 1;
      dummy.position.set(it.pos[0], it.pos[1] + (anchor === 'bottom' ? 0.155 * sy : 0), it.pos[2]);
      dummy.rotation.set(0, it.rotY || 0, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.name = 'ContainersReefer';
    group.add(mesh);
    drawCalls += 1;
    triangles += (geo.attributes.position.count / 3) * listReefer.length;
  }

  return {
    group,
    stats: {
      total: items.length,
      count40: list40.length,
      count20: list20.length,
      countReefer: listReefer.length,
      drawCalls,
      triangles: Math.round(triangles),
    },
  };
}

/**
 * Asymmetric, lively ISO container showcase featuring 40ft dry, High-Cube, paired 20ft,
 * an angled stray unit, and a hero Reefer with cooling machinery facing the 3/4 camera.
 */
export function buildContainerShowcase() {
  const group = new THREE.Group();
  group.name = 'ContainerShowcaseV2';

  const items = [
    // Tall rear stack (3 high on left, open 1-high step on right for natural asymmetry!)
    { pos: [-0.54, 0.0, -0.46], type: '40ft', livery: 0, rust: 0.28 },
    { pos: [-0.54, 0.312, -0.46], type: '40ft', livery: 4, rust: 0.18 },
    { pos: [-0.76, 0.624, -0.46], type: '20ft', livery: 0, rust: 0.16 },
    { pos: [-0.32, 0.624, -0.46], type: '20ft', livery: 1, rust: 0.24 },
    { pos: [0.48, 0.0, -0.46], type: 'hc', livery: 3, rust: 0.22 },
    { pos: [0.48, 0.347, -0.46], type: '40ft', livery: 5, rust: 0.32 },
    // Mid lane (stepped heights + natural slight weathering variety)
    { pos: [-0.52, 0.0, 0.02], type: 'hc', livery: 7, rust: 0.12 },
    { pos: [-0.30, 0.347, 0.02], type: '20ft', livery: 3, rust: 0.18 },
    { pos: [0.46, 0.0, 0.02], type: '40ft', livery: 1, rust: 0.34 },
    // Angled stray 20ft box off to the left foreground (generous clearance from CMA CGM)
    { pos: [-0.98, 0.0, 0.60], rotY: 0.22, type: '20ft', livery: 2, rust: 0.20 },
    // Hero Reefer angled cleanly forward-right (zero overlap with CMA CGM or MSC behind!)
    { pos: [0.80, 0.0, 0.68], rotY: Math.PI - 0.44, type: 'reefer' },
    // Extra weathered 40ft tucked cleanly left-front
    { pos: [-0.22, 0.0, 0.50], rotY: -0.05, type: '40ft', livery: 2, rust: 0.42 },
  ];

  const stack = buildContainerStack({ items, anchor: 'bottom' });
  group.add(stack.group);

  // Twin spinning evaporator fans (1 InstancedMesh = 1 draw call!) + status LED on hero Reefer
  const fanGroup = new THREE.Group();
  fanGroup.position.set(0.80, 0.155, 0.68);
  fanGroup.rotation.y = Math.PI - 0.44;
  group.add(fanGroup);

  const fanMat = new THREE.MeshStandardMaterial({
    color: 0x3a4652,
    roughness: 0.42,
    metalness: 0.72,
  });
  const fanBladeGeo = new THREE.BoxGeometry(0.008, 0.056, 0.012);
  const fanInst = new THREE.InstancedMesh(fanBladeGeo, fanMat, 4);
  fanInst.castShadow = false;
  const fanCenters = [-0.078, 0.072];
  const fanDummy = new THREE.Object3D();
  fanGroup.add(fanInst);

  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x45e0a8,
    emissive: 0x2fd696,
    emissiveIntensity: 1.4,
    roughness: 0.25,
  });
  const ledMesh = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.016, 0.022), ledMat);
  ledMesh.position.set(-0.415, -0.005, -0.105);
  ledMesh.castShadow = false;
  fanGroup.add(ledMesh);

  const animations = [
    {
      id: 'reefer-run',
      label: 'Reefer Active',
      description: 'Dual evaporator fans spinning with green cold-chain indicator steady.',
    },
    {
      id: 'defrost',
      label: 'Defrost Pulse',
      description: 'Low-speed fan idle with pulsing amber defrost diagnostic LED.',
    },
    {
      id: 'static',
      label: 'Static Stack',
      description: 'Parked yard inspection with fans stopped.',
    },
  ];

  let fanAngle = 0;
  function update(t, _dt, opts = {}) {
    const action = opts.action || 'reefer-run';
    const tod = opts.timeOfDay || 'day';
    const ledBoost = tod === 'blue' ? 2.8 : tod === 'golden' ? 2.0 : 1.3;

    if (action === 'reefer-run') {
      fanAngle = t * 14.0;
      ledMat.color.setHex(0x45e0a8);
      ledMat.emissive.setHex(0x2fd696);
      ledMat.emissiveIntensity = ledBoost * (0.9 + 0.1 * Math.sin(t * 2.4));
    } else if (action === 'defrost') {
      fanAngle = t * 2.2;
      const blink = Math.sin(t * 5.0) > 0 ? 1.0 : 0.25;
      ledMat.color.setHex(0xffb547);
      ledMat.emissive.setHex(0xff9224);
      ledMat.emissiveIntensity = ledBoost * blink;
    } else {
      ledMat.color.setHex(0x45e0a8);
      ledMat.emissive.setHex(0x2fd696);
      ledMat.emissiveIntensity = tod === 'day' ? 0.5 : ledBoost * 0.6;
    }

    for (let f = 0; f < 2; f++) {
      const base = f === 0 ? fanAngle : -fanAngle * 1.07;
      for (let b = 0; b < 2; b++) {
        fanDummy.position.set(-0.402, 0.052, fanCenters[f]);
        fanDummy.rotation.set(base + b * Math.PI * 0.5, 0, 0);
        fanDummy.updateMatrix();
        fanInst.setMatrixAt(f * 2 + b, fanDummy.matrix);
      }
    }
    fanInst.instanceMatrix.needsUpdate = true;
  }

  return {
    group,
    update,
    animations,
    meta: {
      id: 'containers',
      name: 'Shipping Containers',
      category: 'Vessels & Cargo',
      description: 'Lean hybrid ISO fleet showcase featuring asymmetric stepped 40ft dry, High-Cube, paired 20ft, an angled stray unit, and a hero Reefer with cooling machinery.',
      fixes: [
        'Lean normal-mapped shells cut container triangle count ~7x while preserving crisp 3D corner frames & locking bars',
        'Asymmetric stepped heights and angled foreground 20ft box break up stiff grid uniformity',
        'Un-mirrored REEFER -25°C COLD CHAIN stencil reads cleanly left-to-right on both flanks with cooling fans facing camera',
        'Aspect-compensated 20ft texture eliminates horizontal text compression',
      ],
      perfNotes: `Instanced stack renders ${stack.stats.total} containers (~${stack.stats.triangles} tris) in ${stack.stats.drawCalls} draw calls (+1 instanced fan + 1 LED = 5 total).`,
      cameraOffset: [2.25, 1.35, 2.55],
      targetOffset: [0.02, 0.34, 0.08],
      originalTris: 12000,
      originalCalls: 2,
    },
  };
}

export function buildContainerAssets() {
  return [buildContainerShowcase()];
}
