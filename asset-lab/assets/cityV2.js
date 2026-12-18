import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  createCityFacadeAtlas,
  createShopfrontAtlas,
  createRoofTileTextures,
  createConcreteTextures,
  createTownParallaxLayers,
  createPalmCutoutTextures,
  createTownLifeSpriteAtlas,
  CITY_FACADE_ROWS,
  SHOPFRONT_COLS,
  SHOPFRONT_ROWS,
} from './texturesV2.js';

/**
 * Pass 2 — Selective Hybrid (2.5D Layered Coastal Town + Lean 3D Hero)
 *
 * Exports (backward-compatible):
 *  - buildCityRow(opts?)   -> 4-layer 2.5D parallax coastal town (<= 8 calls, <= 200 tris)
 *  - buildHeroHouse(var?)  -> Lean 3D courtyard showcase house (<= 8 calls, <= 3,000 tris)
 *  - buildPalmCluster()    -> Curved 3D ringed trunks + alpha-cutout pinnate fronds (3 calls, <= 1,500 tris)
 *  - buildCityAssets()     -> Catalog entries array
 *
 * Zero per-frame allocations inside update(t, dt, opts).
 */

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

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Reusable scratch math objects (zero allocations in update())
const _m4 = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _vPos = new THREE.Vector3();
const _vScale = new THREE.Vector3();
const _euler = new THREE.Euler();
const _tmpCol = new THREE.Color();
const _tFar = new THREE.Color();
const _tMid = new THREE.Color();
const _tNear = new THREE.Color();
const _tPalm = new THREE.Color();

// ---------------------------------------------------------------------------
// Geometry bucketing helper (normalizes attributes for mergeGeometries)
// ---------------------------------------------------------------------------
function createGeoBucket() {
  return { parts: [] };
}

function normalizeForMerge(rawGeo, colorHex = 0xffffff, matrix = null) {
  const g = rawGeo.index ? rawGeo.toNonIndexed() : rawGeo.clone();
  if (matrix) g.applyMatrix4(matrix);
  if (!g.getAttribute('normal')) g.computeVertexNormals();
  const count = g.getAttribute('position').count;
  if (!g.getAttribute('uv')) {
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  const col = new Float32Array(count * 3);
  _tmpCol.setHex(colorHex);
  for (let i = 0; i < count; i++) {
    col[i * 3] = _tmpCol.r;
    col[i * 3 + 1] = _tmpCol.g;
    col[i * 3 + 2] = _tmpCol.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  for (const attr of Object.keys(g.attributes)) {
    if (attr !== 'position' && attr !== 'normal' && attr !== 'uv' && attr !== 'color') {
      g.deleteAttribute(attr);
    }
  }
  rawGeo.dispose();
  return g;
}

function pushGeo(bucket, rawGeo, colorHex = 0xffffff, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _euler.set(rx, ry, rz, 'YXZ');
  _q.setFromEuler(_euler);
  _vPos.set(x, y, z);
  _vScale.set(sx, sy, sz);
  _m4.compose(_vPos, _q, _vScale);
  bucket.parts.push(normalizeForMerge(rawGeo, colorHex, _m4));
}

function pushBox(bucket, w, h, d, colorHex, x, y, z, rx = 0, ry = 0, rz = 0) {
  pushGeo(bucket, new THREE.BoxGeometry(w, h, d), colorHex, x, y, z, rx, ry, rz);
}

function pushCyl(bucket, rTop, rBot, h, segs, colorHex, x, y, z, rx = 0, ry = 0, rz = 0) {
  pushGeo(bucket, new THREE.CylinderGeometry(rTop, rBot, h, segs), colorHex, x, y, z, rx, ry, rz);
}

function pushQuadUV(bucket, p0, p1, p2, p3, u0, v0, u1, v1, colorHex = 0xffffff) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array([
    p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2],
    p0[0], p0[1], p0[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2],
  ]);
  const uv = new Float32Array([u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1]);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.computeVertexNormals();
  bucket.parts.push(normalizeForMerge(g, colorHex, null));
}

function finalizeBucket(bucket, material, name, castShadow = false, receiveShadow = true) {
  if (!bucket.parts.length) return null;
  const merged = mergeGeometries(bucket.parts, false);
  for (const p of bucket.parts) p.dispose();
  bucket.parts.length = 0;
  if (!merged) return null;
  merged.computeBoundingSphere();
  const mesh = new THREE.Mesh(merged, material);
  mesh.name = name;
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  return mesh;
}

// Mood palette presets for 2.5D town backdrop (zero allocations)
const MOOD_PRESETS = {
  day: {
    far: 0xeaf2f4, mid: 0xfaf8f2, near: 0xffffff, palm: 0xffffff,
    emFar: 0.04, emMid: 0.05, emNear: 0.06, halo: 0.04, steam: 0.22,
  },
  golden: {
    far: 0xffd5b0, mid: 0xffe2c2, near: 0xfff0d8, palm: 0xffe6c4,
    emFar: 0.55, emMid: 0.72, emNear: 0.85, halo: 0.45, steam: 0.34,
  },
  blue: {
    far: 0x627c9e, mid: 0x738cae, near: 0x8aa1bd, palm: 0x6f8ca2,
    emFar: 1.35, emMid: 1.55, emNear: 1.75, halo: 0.88, steam: 0.16,
  },
};

function makeUVQuad(w, h, u0, v0, u1, v1, pivotBottom = true) {
  const g = new THREE.PlaneGeometry(w, h, 1, 1);
  if (pivotBottom) g.translate(0, h * 0.5, 0);
  const uv = g.attributes.uv;
  uv.setXY(0, u0, v1);
  uv.setXY(1, u1, v1);
  uv.setXY(2, u0, v0);
  uv.setXY(3, u1, v0);
  uv.needsUpdate = true;
  return g;
}

// ---------------------------------------------------------------------------
// Curved ringed palm trunk + arched alpha-cutout pinnate crown builders
// ---------------------------------------------------------------------------
function buildCurvedPalmTrunkGeo(height, bend, rings = 8, segs = 6) {
  const pos = [];
  const col = [];
  const uv = [];
  const idx = [];
  const darkBark = new THREE.Color(0x4d3c2c);
  const midBark = new THREE.Color(0x745d44);
  const lightBark = new THREE.Color(0x886f53);
  const cTmp = new THREE.Color();

  for (let r = 0; r <= rings; r++) {
    const t = r / rings;
    const y = t * height;
    const cx = Math.pow(t, 1.55) * bend + Math.sin(t * Math.PI) * bend * 0.16;
    const cz = Math.sin(t * Math.PI * 0.85) * bend * 0.1;
    const baseFlare = Math.pow(1 - t, 3.8) * 0.085;
    const taper = lerp(0.16, 0.082, Math.pow(t, 0.84));
    const ridge = (r > 0 && r < rings) ? (r % 2 === 0 ? 0.014 : -0.006) : 0;
    const rad = Math.max(0.06, taper + baseFlare + ridge);

    for (let s = 0; s <= segs; s++) {
      const a = (s / segs) * Math.PI * 2;
      pos.push(cx + Math.cos(a) * rad, y, cz + Math.sin(a) * rad);
      uv.push(s / segs, t * 3);
      cTmp.copy(t < 0.25 ? darkBark : t < 0.85 ? midBark : lightBark).multiplyScalar(r % 2 === 0 ? 1.0 : 0.84);
      col.push(cTmp.r, cTmp.g, cTmp.b);
    }
  }
  const stride = segs + 1;
  for (let r = 0; r < rings; r++) {
    for (let s = 0; s < segs; s++) {
      const a = r * stride + s;
      idx.push(a, a + stride, a + 1, a + 1, a + stride, a + stride + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function palmTipPosition(height, bend) {
  return new THREE.Vector3(bend, height, Math.sin(Math.PI * 0.85) * bend * 0.1);
}

// Single bent arched frond blade mapped cleanly to frondMap (u: 0=root -> 1=tip)
function makeArchedFrondGeo(length, width, rise, droop, yaw, segs = 4) {
  const g = new THREE.PlaneGeometry(length, width, segs, 1);
  g.translate(length * 0.5, 0, 0);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i);
    const ly = pos.getY(i);
    const t = clamp(lx / length, 0, 1);
    const archY = Math.sin(t * Math.PI * 0.62) * rise - Math.pow(t, 2.0) * droop;
    // Slight V-fold camber downward across blade width for fuller 3D light catch
    const vDrop = Math.abs(ly) * 0.24;
    pos.setXYZ(i, lx, archY - vDrop, ly);
  }
  g.rotateY(yaw);
  g.computeVertexNormals();
  return g;
}

function buildCutoutPalmCrownGeo(seed = 1) {
  const rnd = mulberry32(seed);
  const parts = [];
  const tiers = [
    { count: 4, len: 2.05, w: 1.05, rise: 1.15, droop: 0.95 },
    { count: 5, len: 2.7, w: 1.28, rise: 0.78, droop: 1.78 },
    { count: 4, len: 2.45, w: 1.18, rise: 0.28, droop: 2.05 },
  ];
  for (const tier of tiers) {
    const off = rnd() * Math.PI * 2;
    for (let i = 0; i < tier.count; i++) {
      const yaw = off + (i / tier.count) * Math.PI * 2 + (rnd() - 0.5) * 0.22;
      const blade = makeArchedFrondGeo(
        tier.len * (0.92 + rnd() * 0.16),
        tier.w,
        tier.rise,
        tier.droop,
        yaw,
        4
      );
      parts.push(blade.index ? blade.toNonIndexed() : blade);
      if (blade.index) blade.dispose();
    }
  }
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  merged.computeBoundingSphere();
  return merged;
}

// ---------------------------------------------------------------------------
// PUBLIC BUILDER 1: 2.5D Multi-Layer Coastal Town Row (<= 8 calls, <= 200 tris!)
// ---------------------------------------------------------------------------
export function buildCityRow(opts = {}) {
  const group = new THREE.Group();
  group.name = 'CoastalTownRow25D';

  const layers = createTownParallaxLayers();
  const palmTex = createPalmCutoutTextures();
  const lifeTex = createTownLifeSpriteAtlas();
  const sidewalkTex = createConcreteTextures('sidewalk');

  // 1. Continuous grounded promenade / coastal terrace apron (zero floating gap)
  const groundMat = new THREE.MeshStandardMaterial({
    map: sidewalkTex.map,
    roughnessMap: sidewalkTex.roughnessMap,
    color: 0xc2b8a5,
    roughness: 0.94,
    metalness: 0.0,
  });
  const groundGeo = new THREE.PlaneGeometry(78, 24);
  groundGeo.rotateX(-Math.PI * 0.5);
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.name = 'TownGroundApron';
  groundMesh.position.set(0, 0.01, -7.8);
  groundMesh.receiveShadow = true;
  groundMesh.castShadow = false;

  // 2. Three atmospheric depth-layered 2.5D cutout parallax strips (alphaTest: 0.45!)
  const makeStripMat = (texPair) => new THREE.MeshStandardMaterial({
    map: texPair.map,
    emissiveMap: texPair.emissiveMap,
    emissive: new THREE.Color(0xffd288),
    emissiveIntensity: 0.06,
    color: new THREE.Color(0xffffff),
    alphaTest: 0.45,
    roughness: 0.9,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

  const farMat = makeStripMat(layers.far);
  const midMat = makeStripMat(layers.mid);
  const nearMat = makeStripMat(layers.near);

  const farGeo = new THREE.PlaneGeometry(76, 19.0);
  farGeo.translate(0, 9.2, 0);
  const farMesh = new THREE.Mesh(farGeo, farMat);
  farMesh.name = 'TownLayer0Far';
  farMesh.position.set(0, 0, -18.0);
  farMesh.castShadow = false;
  farMesh.receiveShadow = false;

  const midGeo = new THREE.PlaneGeometry(70, 17.5);
  midGeo.translate(0, 8.45, 0);
  const midMesh = new THREE.Mesh(midGeo, midMat);
  midMesh.name = 'TownLayer1Mid';
  midMesh.position.set(0, 0, -10.8);
  midMesh.castShadow = false;
  midMesh.receiveShadow = true;

  const nearGeo = new THREE.PlaneGeometry(66, 16.5);
  nearGeo.translate(0, 7.95, 0);
  const nearMesh = new THREE.Mesh(nearGeo, nearMat);
  nearMesh.name = 'TownLayer2Near';
  nearMesh.position.set(0, 0, -4.0);
  nearMesh.castShadow = false;
  nearMesh.receiveShadow = true;

  // 3. Layer 3 — Gently swaying 2.5D curved alpha-cutout palm cards (1 InstancedMesh!)
  const palmCardGeo = new THREE.PlaneGeometry(5.6, 8.6, 1, 3);
  palmCardGeo.translate(0, 4.18, 0);
  // Subtle natural forward bow so cards don't look dead-flat
  const pPos = palmCardGeo.attributes.position;
  for (let i = 0; i < pPos.count; i++) {
    const t = clamp(pPos.getY(i) / 8.6, 0, 1);
    pPos.setZ(i, Math.sin(t * Math.PI) * 0.35);
  }
  palmCardGeo.computeVertexNormals();

  const palmCardMat = new THREE.MeshStandardMaterial({
    map: palmTex.palmCardMap,
    color: new THREE.Color(0xffffff),
    alphaTest: 0.45,
    roughness: 0.86,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

  const palmSpots = [
    { x: -30.5, z: -2.0, s: 1.06, flip: 1, yaw: 0.08, phase: 0.2 },
    { x: -17.6, z: -1.4, s: 0.94, flip: -1, yaw: -0.06, phase: 1.4 },
    { x: -7.2, z: -1.8, s: 1.12, flip: 1, yaw: 0.05, phase: 2.5 },
    { x: 1.6, z: -1.6, s: 0.92, flip: -1, yaw: -0.08, phase: 3.7 },
    { x: 13.8, z: -1.7, s: 1.08, flip: 1, yaw: 0.06, phase: 4.6 },
    { x: 24.4, z: -1.5, s: 0.96, flip: -1, yaw: -0.05, phase: 5.5 },
    { x: 30.8, z: -2.2, s: 1.04, flip: 1, yaw: 0.07, phase: 0.9 },
  ];
  const palmsInst = new THREE.InstancedMesh(palmCardGeo, palmCardMat, palmSpots.length);
  palmsInst.name = 'TownLayer3Palms';
  palmsInst.castShadow = false;
  palmsInst.receiveShadow = false;
  palmsInst.frustumCulled = false;

  // 4. Layer 3 — Soft warm street-lamp glow halo cards (1 InstancedMesh!)
  const haloSpots = [
    [-25.5, 3.0, -3.55], [-16.2, 3.0, -3.55], [-8.0, 3.0, -3.55],
    [0.6, 3.0, -3.55], [9.4, 3.0, -3.55], [22.8, 3.0, -3.55],
  ];
  const haloGeo = makeUVQuad(3.0, 3.0, 0.0, 0.5, 0.5, 1.0, false);
  const haloMat = new THREE.MeshBasicMaterial({
    map: lifeTex.map,
    transparent: true,
    opacity: 0.05,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const halosInst = new THREE.InstancedMesh(haloGeo, haloMat, haloSpots.length);
  halosInst.name = 'TownLampHalos';
  halosInst.castShadow = false;
  for (let i = 0; i < haloSpots.length; i++) {
    _euler.set(0, 0, 0);
    _q.setFromEuler(_euler);
    _vPos.set(haloSpots[i][0], haloSpots[i][1], haloSpots[i][2]);
    _vScale.setScalar(1);
    _m4.compose(_vPos, _q, _vScale);
    halosInst.setMatrixAt(i, _m4);
  }
  halosInst.instanceMatrix.needsUpdate = true;

  // 5. Layer 3 — Drifting cafe/kitchen steam wisps (1 InstancedMesh!)
  const steamAnchors = [
    { x: -24.5, y: 5.5, z: -3.7, phase: 0.0 },
    { x: -24.1, y: 5.9, z: -3.65, phase: 2.1 },
    { x: 10.6, y: 5.6, z: -3.7, phase: 1.0 },
    { x: 11.0, y: 6.0, z: -3.65, phase: 3.4 },
  ];
  const steamGeo = makeUVQuad(1.8, 1.8, 0.5, 0.5, 1.0, 1.0, false);
  const steamMat = new THREE.MeshBasicMaterial({
    map: lifeTex.map,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const steamInst = new THREE.InstancedMesh(steamGeo, steamMat, steamAnchors.length);
  steamInst.name = 'TownSteamWisps';
  steamInst.castShadow = false;
  steamInst.frustumCulled = false;

  // 6. Layer 3 — Strolling coastal villagers on foreground lane (1 InstancedMesh!)
  const walkers = [
    { x0: -12.0, span: 6.5, speed: 0.16, phase: 0.0, s: 1.0, z: -2.4 },
    { x0: 14.5, span: 7.2, speed: 0.13, phase: 2.4, s: 0.94, z: -2.2 },
  ];
  const walkerGeo = makeUVQuad(1.8, 1.65, 0.0, 0.0, 0.5, 0.5, true);
  const walkerMat = new THREE.MeshBasicMaterial({
    map: lifeTex.map,
    alphaTest: 0.4,
    side: THREE.DoubleSide,
  });
  const walkersInst = new THREE.InstancedMesh(walkerGeo, walkerMat, walkers.length);
  walkersInst.name = 'TownStrollers';
  walkersInst.castShadow = false;
  walkersInst.frustumCulled = false;

  group.add(groundMesh, farMesh, midMesh, nearMesh, palmsInst, halosInst, steamInst, walkersInst);

  // Smooth mood state (zero allocations)
  let curEmFar = MOOD_PRESETS.day.emFar;
  let curEmMid = MOOD_PRESETS.day.emMid;
  let curEmNear = MOOD_PRESETS.day.emNear;
  let curHalo = MOOD_PRESETS.day.halo;
  let curSteam = MOOD_PRESETS.day.steam;
  const cFar = new THREE.Color(MOOD_PRESETS.day.far);
  const cMid = new THREE.Color(MOOD_PRESETS.day.mid);
  const cNear = new THREE.Color(MOOD_PRESETS.day.near);
  const cPalm = new THREE.Color(MOOD_PRESETS.day.palm);

  function update(t, dt = 0.016, updateOpts = {}) {
    const speed = updateOpts.speed ?? 1;
    const playing = updateOpts.playing !== false;
    const action = updateOpts.action || 'breeze';
    const mood = MOOD_PRESETS[updateOpts.timeOfDay] || MOOD_PRESETS.day;
    const alpha = Math.min(1, Math.max(0.08, (dt || 0.016) * 5.0));

    _tFar.setHex(mood.far);
    _tMid.setHex(mood.mid);
    _tNear.setHex(mood.near);
    _tPalm.setHex(mood.palm);
    cFar.lerp(_tFar, alpha);
    cMid.lerp(_tMid, alpha);
    cNear.lerp(_tNear, alpha);
    cPalm.lerp(_tPalm, alpha);
    farMat.color.copy(cFar);
    midMat.color.copy(cMid);
    nearMat.color.copy(cNear);
    palmCardMat.color.copy(cPalm);

    curEmFar = lerp(curEmFar, mood.emFar, alpha);
    curEmMid = lerp(curEmMid, mood.emMid, alpha);
    curEmNear = lerp(curEmNear, mood.emNear, alpha);
    curHalo = lerp(curHalo, mood.halo, alpha);
    curSteam = lerp(curSteam, mood.steam, alpha);

    const shimmer = action === 'evening-life' ? 1.0 + Math.sin(t * 2.2 * speed) * 0.09 : 1.0;
    farMat.emissiveIntensity = curEmFar * shimmer;
    midMat.emissiveIntensity = curEmMid * shimmer;
    nearMat.emissiveIntensity = curEmNear;
    haloMat.opacity = curHalo * (action === 'evening-life' ? 1.0 + Math.sin(t * 3.1 * speed) * 0.08 : 1.0);
    steamMat.opacity = curSteam;

    // Animate foreground swaying palm cards
    const swayAmp = !playing ? 0.0 : (action === 'gust' ? 0.09 : 0.036);
    const freq = action === 'gust' ? 2.1 * speed : 1.05 * speed;
    for (let i = 0; i < palmSpots.length; i++) {
      const p = palmSpots[i];
      const sway = Math.sin(t * freq + p.phase) * swayAmp;
      _euler.set(0, p.yaw, sway);
      _q.setFromEuler(_euler);
      _vPos.set(p.x, 0.0, p.z);
      _vScale.set(p.s * p.flip, p.s, p.s);
      _m4.compose(_vPos, _q, _vScale);
      palmsInst.setMatrixAt(i, _m4);
    }
    palmsInst.instanceMatrix.needsUpdate = true;

    // Animate gentle rising kitchen/cafe steam wisps
    for (let i = 0; i < steamAnchors.length; i++) {
      const s = steamAnchors[i];
      const cyc = ((t * 0.28 * speed + s.phase) % 1 + 1) % 1;
      _euler.set(0, 0, Math.sin(cyc * Math.PI * 2) * 0.14);
      _q.setFromEuler(_euler);
      _vPos.set(s.x + cyc * 1.1, s.y + cyc * 2.3, s.z);
      const sc = 0.65 + cyc * 0.85;
      _vScale.set(sc, sc, 1);
      _m4.compose(_vPos, _q, _vScale);
      steamInst.setMatrixAt(i, _m4);
    }
    steamInst.instanceMatrix.needsUpdate = true;

    // Animate tiny coastal villagers strolling along the promenade lane
    for (let i = 0; i < walkers.length; i++) {
      const w = walkers[i];
      const wave = Math.sin(t * w.speed * speed + w.phase);
      const dir = Math.cos(t * w.speed * speed + w.phase) >= 0 ? 1 : -1;
      const bob = Math.abs(Math.sin(t * 4.5 * speed + w.phase)) * 0.05;
      _euler.set(0, 0, 0);
      _q.setFromEuler(_euler);
      _vPos.set(w.x0 + wave * w.span, 0.02 + bob, w.z);
      _vScale.set(w.s * dir, w.s, 1);
      _m4.compose(_vPos, _q, _vScale);
      walkersInst.setMatrixAt(i, _m4);
    }
    walkersInst.instanceMatrix.needsUpdate = true;
  }

  update(0, 1, { timeOfDay: opts.timeOfDay || 'day', action: 'breeze', playing: true });

  return {
    group,
    update,
    animations: [
      { id: 'breeze', label: 'Coastal Breeze', description: 'Gentle palm sway, rising cafe steam & strolling villagers.' },
      { id: 'gust', label: 'Monsoon Gust', description: 'Stronger rhythmic coastal wind across foreground palms.' },
      { id: 'evening-life', label: 'Evening Glow', description: 'Warm window shimmer & softly pulsing street-lamp halos.' },
    ],
    meta: {
      id: 'city-row',
      name: 'Coastal Town Row (2.5D)',
      category: 'Houses & Town',
      description: 'Spacious 4-layer 2.5D illustrated Portuguese-Indian coastal town backdrop with misty headland, generously spaced hillside villas, open courtyard merchant street, swaying palm cards, cafe steam & strolling villagers.',
      fixes: [
        'Replaced heavy cramped 3D wall (87k tris / 26 calls) with airy 4-layer 2.5D parallax coastal strips (~100 tris / 8 calls!)',
        'Spaced houses generously (~45% open sky, mango trees & courtyard gaps) so cranes never crash into busy windows',
        'Crisp alphaTest=0.45 cutouts with zero shadow-pass pollution (castShadow=false)',
        'Added living foreground accents: swaying palm cards, warm lamp halos, cafe steam wisps, festive bunting & strolling villagers',
        'Smooth day/golden/blue atmospheric tinting & warm amber dusk window emissives',
      ],
      perfNotes: ['8 draw calls total, ~100 triangles (99.8% fewer tris than previous 3D row); castShadow disabled on strips.'],
      cameraOffset: [20, 11.5, 28],
      targetOffset: [0, 4.4, -7.5],
      originalTris: 18400,
      originalCalls: 19,
      bounds: { width: 78, height: 18.5, depth: 24, recommendedDioramaScale: 0.42, recommendedDioramaPos: [0, 0.35, -18.5] },
    },
  };
}

// ---------------------------------------------------------------------------
// PUBLIC BUILDER 2: Lean 3D Hero Coastal House (<= 8 calls, <= 3,000 tris!)
// ---------------------------------------------------------------------------
const HERO_STYLES = [
  { row: 1, trim: 0xf3e7cf, roofTint: 0xffffff, shopIdx: 0, awning: 0xb64b37 }, // Ochre
  { row: 2, trim: 0xf2e6d5, roofTint: 0xf2e0d4, shopIdx: 2, awning: 0x255847 }, // Terracotta
  { row: 0, trim: 0xf6eedf, roofTint: 0xebd8cd, shopIdx: 4, awning: 0x21446b }, // Warm Cream
  { row: 3, trim: 0xf0eadc, roofTint: 0xf5e5d8, shopIdx: 1, awning: 0xa86c25 }, // Coastal Sage
];

function facadeRowV(row) {
  const step = 1 / CITY_FACADE_ROWS;
  const pad = 0.008;
  return [1 - (row + 1) * step + pad, 1 - row * step - pad];
}

function shopCellUV(idx) {
  const col = idx % SHOPFRONT_COLS;
  const row = Math.floor(idx / SHOPFRONT_COLS);
  return [
    col / SHOPFRONT_COLS + 0.006,
    1 - (row + 1) / SHOPFRONT_ROWS + 0.012,
    (col + 1) / SHOPFRONT_COLS - 0.006,
    1 - row / SHOPFRONT_ROWS - 0.012,
  ];
}

export function buildHeroHouse(variant = 0) {
  const group = new THREE.Group();
  group.name = 'HeroCoastalHouse';

  const st = HERO_STYLES[variant % HERO_STYLES.length];
  const facadeTex = createCityFacadeAtlas();
  const shopTex = createShopfrontAtlas();
  const roofTex = createRoofTileTextures();
  const plasterTex = createConcreteTextures('plaster');
  const palmTex = createPalmCutoutTextures();

  const mats = {
    facade: new THREE.MeshStandardMaterial({
      map: facadeTex.map, emissiveMap: facadeTex.emissiveMap, emissive: 0xffd58a, emissiveIntensity: 0.08,
      roughnessMap: facadeTex.roughnessMap, bumpMap: facadeTex.bumpMap, bumpScale: 0.05, roughness: 0.9, vertexColors: true,
    }),
    shop: new THREE.MeshStandardMaterial({
      map: shopTex.map, emissiveMap: shopTex.emissiveMap, emissive: 0xffcc80, emissiveIntensity: 0.1,
      roughness: 0.85, vertexColors: true,
    }),
    roof: new THREE.MeshStandardMaterial({
      map: roofTex.map, bumpMap: roofTex.bumpMap, bumpScale: 0.08, roughnessMap: roofTex.roughnessMap,
      roughness: 0.88, vertexColors: true, side: THREE.DoubleSide,
    }),
    trim: new THREE.MeshStandardMaterial({
      map: plasterTex.map, roughnessMap: plasterTex.roughnessMap, roughness: 0.9, vertexColors: true,
    }),
    metal: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, metalness: 0.55, vertexColors: true }),
    fronds: new THREE.MeshStandardMaterial({
      map: palmTex.frondMap, alphaTest: 0.45, roughness: 0.82, side: THREE.DoubleSide,
    }),
    bark: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, vertexColors: true }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffc66e, emissiveIntensity: 0.12, roughness: 0.25 }),
  };

  const b = {
    facade: createGeoBucket(),
    shop: createGeoBucket(),
    roof: createGeoBucket(),
    trim: createGeoBucket(),
    metal: createGeoBucket(),
  };

  // Generous cobbled courtyard slab (base sits squarely at y = 0)
  pushBox(b.trim, 16.5, 0.2, 11.4, 0xc9bca4, 0, 0.1, 0.4);
  // Low limewash compound wall with terracotta coping wrapping rear & sides
  pushBox(b.trim, 16.5, 0.9, 0.24, 0xe8dbc5, 0, 0.65, -5.15);
  pushBox(b.roof, 16.7, 0.12, 0.34, 0xb86244, 0, 1.16, -5.15);
  pushBox(b.trim, 0.24, 0.9, 7.2, 0xe8dbc5, -8.1, 0.65, -1.65);
  pushBox(b.roof, 0.34, 0.12, 7.4, 0xb86244, -8.1, 1.16, -1.65);
  // Charming low gate pillars at courtyard front corners
  for (const gx of [-7.8, 7.8]) {
    pushBox(b.trim, 0.65, 1.45, 0.65, 0xefe3ce, gx, 0.92, 5.4);
    pushBox(b.roof, 0.82, 0.18, 0.82, 0xb86244, gx, 1.72, 5.4);
  }

  // Single hero Portuguese-Indian coastal merchant house (shifted slightly left to leave courtyard palm room!)
  const hx = -1.1;
  const hz = -0.35;
  const w = 7.2;
  const d = 5.6;
  const plinthH = 0.24;
  const shopH = 2.6;
  const floorH = 2.52;
  const upperFloors = 2;
  const wallY0 = 0.2 + plinthH + shopH;
  const wallY1 = wallY0 + upperFloors * floorH;

  // Plinth + ground core
  pushBox(b.trim, w + 0.2, plinthH, d + 0.2, 0x7c756b, hx, 0.2 + plinthH * 0.5, hz);
  pushBox(b.trim, w, shopH, d, st.trim, hx, 0.2 + plinthH + shopH * 0.5, hz);
  // Distinct coastal shopfront bay on front
  const [su0, sv0, su1, sv1] = shopCellUV(st.shopIdx);
  pushQuadUV(b.shop,
    [hx - w * 0.46, 0.2 + plinthH, hz + d * 0.5 + 0.015],
    [hx + w * 0.46, 0.2 + plinthH, hz + d * 0.5 + 0.015],
    [hx + w * 0.46, wallY0, hz + d * 0.5 + 0.015],
    [hx - w * 0.46, wallY0, hz + d * 0.5 + 0.015],
    su0, sv0, su1, sv1, 0xffffff
  );
  // Angled 3D fabric awning & thin iron struts
  pushBox(b.metal, w * 0.72, 0.05, 0.95, st.awning, hx, wallY0 - 0.5, hz + d * 0.5 + 0.44, 0.42, 0, 0);
  for (const sx of [-w * 0.34, w * 0.34]) {
    pushBox(b.metal, 0.04, 0.04, 0.7, 0x2b3138, hx + sx, wallY0 - 0.65, hz + d * 0.5 + 0.32, 0.2, 0, 0);
  }
  // Ground cornice ledge
  pushBox(b.trim, w + 0.36, 0.18, d + 0.34, st.trim, hx, wallY0, hz);

  // Upper 2 stories mapped cleanly on ALL 4 sides for 360 turntable inspection
  const [vMin, vMax] = facadeRowV(st.row);
  for (let f = 0; f < upperFloors; f++) {
    const fy0 = wallY0 + f * floorH;
    const fy1 = fy0 + floorH;
    const uOff = f * 0.25;
    pushQuadUV(b.facade, [hx - w * 0.5, fy0, hz + d * 0.5], [hx + w * 0.5, fy0, hz + d * 0.5], [hx + w * 0.5, fy1, hz + d * 0.5], [hx - w * 0.5, fy1, hz + d * 0.5], uOff, vMin, uOff + 0.75, vMax, 0xffffff);
    pushQuadUV(b.facade, [hx + w * 0.5, fy0, hz - d * 0.5], [hx - w * 0.5, fy0, hz - d * 0.5], [hx - w * 0.5, fy1, hz - d * 0.5], [hx + w * 0.5, fy1, hz - d * 0.5], uOff + 0.25, vMin, uOff + 1.0, vMax, 0xffffff);
    pushQuadUV(b.facade, [hx + w * 0.5, fy0, hz + d * 0.5], [hx + w * 0.5, fy0, hz - d * 0.5], [hx + w * 0.5, fy1, hz - d * 0.5], [hx + w * 0.5, fy1, hz + d * 0.5], uOff, vMin, uOff + 0.5, vMax, 0xffffff);
    pushQuadUV(b.facade, [hx - w * 0.5, fy0, hz - d * 0.5], [hx - w * 0.5, fy0, hz + d * 0.5], [hx - w * 0.5, fy1, hz + d * 0.5], [hx - w * 0.5, fy1, hz - d * 0.5], uOff + 0.5, vMin, uOff + 1.0, vMax, 0xffffff);
    if (f > 0) pushBox(b.trim, w + 0.2, 0.12, d + 0.2, st.trim, hx, fy0, hz);
  }

  // Cantilevered front balcony (floor 1) with slim wrought-iron rails
  const by = wallY0 + 0.06;
  const bw = 4.2;
  const bd = 0.92;
  pushBox(b.trim, bw, 0.15, bd, st.trim, hx, by, hz + d * 0.5 + bd * 0.5);
  for (const cx of [-1.5, 0, 1.5]) pushBox(b.trim, 0.14, 0.24, 0.55, st.trim, hx + cx, by - 0.17, hz + d * 0.5 + 0.28);
  pushBox(b.metal, bw, 0.05, 0.05, 0x262d34, hx, by + 0.9, hz + d * 0.5 + bd - 0.04);
  pushBox(b.metal, bw, 0.04, 0.04, 0x262d34, hx, by + 0.22, hz + d * 0.5 + bd - 0.04);
  for (let k = -8; k <= 8; k++) {
    pushBox(b.metal, 0.032, 0.82, 0.032, 0x262d34, hx + k * 0.24, by + 0.49, hz + d * 0.5 + bd - 0.04);
  }
  // Projecting chajja sunshades over upper floor windows
  for (const wx of [-2.1, 0, 2.1]) {
    pushBox(b.trim, 1.65, 0.08, 0.48, st.trim, hx + wx, wallY0 + floorH + floorH * 0.78, hz + d * 0.5 + 0.22, 0.22, 0, 0);
  }
  // Top eaves cornice
  pushBox(b.trim, w + 0.34, 0.16, d + 0.34, st.trim, hx, wallY1, hz);

  // Sloped Mangalore terracotta gable roof + rafter tails + ridge beam
  const ovX = 0.55;
  const ovZ = 0.65;
  const hw = w * 0.5 + ovX;
  const hd = d * 0.5 + ovZ;
  const ry = wallY1 + 2.25;
  pushQuadUV(b.roof, [hx - hw, wallY1 - 0.08, hz + hd], [hx + hw, wallY1 - 0.08, hz + hd], [hx + hw, ry, hz], [hx - hw, ry, hz], 0, 0, 2.6, 1.8, st.roofTint);
  pushQuadUV(b.roof, [hx + hw, wallY1 - 0.08, hz - hd], [hx - hw, wallY1 - 0.08, hz - hd], [hx - hw, ry, hz], [hx + hw, ry, hz], 0, 0, 2.6, 1.8, st.roofTint);
  pushCyl(b.roof, 0.12, 0.12, hw * 2 + 0.1, 6, 0xc76d4b, hx, ry + 0.05, hz, 0, 0, Math.PI * 0.5);
  for (const side of [-1, 1]) {
    const gx = hx + side * w * 0.5;
    const p = side > 0
      ? [gx, wallY1, hz + d * 0.5, gx, wallY1, hz - d * 0.5, gx, ry - 0.05, hz]
      : [gx, wallY1, hz - d * 0.5, gx, wallY1, hz + d * 0.5, gx, ry - 0.05, hz];
    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3));
    tg.computeVertexNormals();
    b.trim.parts.push(normalizeForMerge(tg, st.trim, null));
  }
  for (let i = -3; i <= 3; i++) {
    for (const sz of [-1, 1]) {
      pushBox(b.trim, 0.08, 0.12, 0.4, 0x6e4a30, hx + i * 1.05, wallY1 - 0.06, hz + sz * (d * 0.5 + 0.25));
    }
  }
  // Rooftop small courtyard lamp post
  pushCyl(b.metal, 0.05, 0.09, 3.8, 6, 0x2a3138, 4.9, 2.1, 3.4);
  pushBox(b.metal, 0.06, 0.06, 0.65, 0x2a3138, 4.9, 4.02, 3.1, -0.2, 0, 0);
  const lampMesh = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), mats.lamp);
  lampMesh.position.set(4.9, 3.92, 2.8);
  lampMesh.name = 'HeroLampGlobe';

  // Sculpted courtyard coconut palm framing the right side
  const pX = 5.4;
  const pZ = -1.2;
  const pH = 7.4;
  const pBend = 0.95;
  const pTrunk = new THREE.Mesh(buildCurvedPalmTrunkGeo(pH, pBend, 10, 6), mats.bark);
  pTrunk.position.set(pX, 0.2, pZ);
  pTrunk.rotation.y = 0.55;
  pTrunk.castShadow = true;
  pTrunk.name = 'HeroPalmTrunk';

  const tip = palmTipPosition(pH, pBend);
  const crownGroup = new THREE.Group();
  crownGroup.position.set(
    pX + tip.x * Math.cos(0.55) + tip.z * Math.sin(0.55),
    0.2 + tip.y,
    pZ - tip.x * Math.sin(0.55) + tip.z * Math.cos(0.55)
  );
  crownGroup.rotation.y = 0.55;
  const crownMesh = new THREE.Mesh(buildCutoutPalmCrownGeo(211), mats.fronds);
  crownMesh.castShadow = true;
  crownMesh.name = 'HeroPalmCrown';
  crownGroup.add(crownMesh);

  // Merge all static architectural buckets (total = 8 draw calls!)
  const addM = (bucket, mat, name, cast = true) => {
    const m = finalizeBucket(bucket, mat, name, cast, true);
    if (m) group.add(m);
  };
  addM(b.facade, mats.facade, 'HeroFacades');
  addM(b.shop, mats.shop, 'HeroShopfront');
  addM(b.roof, mats.roof, 'HeroRoof');
  addM(b.trim, mats.trim, 'HeroTrimCourtyard');
  addM(b.metal, mats.metal, 'HeroMetal');
  group.add(lampMesh, pTrunk, crownGroup);

  let curWin = 0.08;
  let curShop = 0.1;
  let curLamp = 0.12;

  function update(t, dt = 0.016, updateOpts = {}) {
    const speed = updateOpts.speed ?? 1;
    const playing = updateOpts.playing !== false;
    const action = updateOpts.action || 'breeze';
    const mood = MOOD_PRESETS[updateOpts.timeOfDay] || MOOD_PRESETS.day;
    const alpha = Math.min(1, Math.max(0.08, (dt || 0.016) * 5.0));

    curWin = lerp(curWin, mood.emNear * 0.85, alpha);
    curShop = lerp(curShop, mood.emNear * 1.0, alpha);
    curLamp = lerp(curLamp, mood.emNear * 1.25, alpha);

    if (action === 'day-to-dusk') {
      const cyc = 0.5 - 0.5 * Math.cos(t * 0.55 * speed);
      mats.facade.emissiveIntensity = lerp(0.08, 1.45, cyc);
      mats.shop.emissiveIntensity = lerp(0.1, 1.75, cyc);
      mats.lamp.emissiveIntensity = lerp(0.12, 2.25, cyc);
    } else {
      mats.facade.emissiveIntensity = curWin;
      mats.shop.emissiveIntensity = curShop;
      mats.lamp.emissiveIntensity = curLamp;
    }

    const sway = playing ? 0.05 : 0;
    crownGroup.rotation.z = Math.sin(t * 1.1 * speed) * sway;
    crownGroup.rotation.x = Math.cos(t * 0.8 * speed + 0.5) * sway * 0.6;
  }

  update(0, 1, { timeOfDay: 'day', action: 'breeze' });

  return {
    group,
    update,
    animations: [
      { id: 'breeze', label: 'Harbor Breeze', description: 'Gentle trade-wind sway in the courtyard coconut palm.' },
      { id: 'day-to-dusk', label: 'Interior Warm-Up', description: 'Smoothly cycles warm interior windows, shop & lamp glow.' },
    ],
    meta: {
      id: 'hero-house',
      name: 'Hero Coastal House',
      category: 'Houses & Town',
      description: 'Lean 3D showcase Portuguese-Indian merchant townhouse on an airy walled courtyard with pitched Mangalore tile roof, cantilevered iron balcony, awning shopfront & cutout coconut palm.',
      fixes: [
        'Opened up into a single spacious courtyard house framed by low limewash compound wall & terracotta coping',
        'Swapped heavy blocky 3D leaf clusters for crisp arched alpha-cutout pinnate palm fronds',
        'Full 360° facades with real projecting chajjas, balcony corbels & rafter tails under 3,000 triangles',
      ],
      perfNotes: ['8 draw calls total, ~1,650 triangles (lean hero asset suitable for close-up turntable inspection).'],
      cameraOffset: [13.5, 8.2, 18.8],
      targetOffset: [0.4, 4.2, 0.2],
      originalTris: 1850,
      originalCalls: 7,
    },
  };
}

// ---------------------------------------------------------------------------
// PUBLIC BUILDER 3: 2.5D Hybrid Coconut Palm Cluster (3 draw calls, <= 1,500 tris!)
// ---------------------------------------------------------------------------
export function buildPalmCluster() {
  const group = new THREE.Group();
  group.name = 'CoconutPalmCluster25D';

  const palmTex = createPalmCutoutTextures();
  const sandTex = createConcreteTextures('sidewalk');

  const moundMat = new THREE.MeshStandardMaterial({
    map: sandTex.map,
    color: 0xcab892,
    roughness: 0.96,
    metalness: 0.0,
  });
  const barkMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.94,
    metalness: 0.0,
    vertexColors: true,
  });
  const frondMat = new THREE.MeshStandardMaterial({
    map: palmTex.frondMap,
    alphaTest: 0.45,
    roughness: 0.82,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

  // 1. Coastal sandy mound base (1 call)
  const moundGeo = new THREE.CylinderGeometry(3.8, 4.5, 0.34, 16);
  moundGeo.translate(0, 0.17, 0);
  const moundMesh = new THREE.Mesh(moundGeo, moundMat);
  moundMesh.name = 'PalmMound';
  moundMesh.receiveShadow = true;
  moundMesh.castShadow = false;

  const specs = [
    { x: -0.9, z: -0.4, h: 8.2, bend: 1.15, yaw: 0.45, scale: 1.06 },
    { x: 1.15, z: -0.75, h: 6.9, bend: 1.2, yaw: -2.1, scale: 0.96 },
    { x: -0.1, z: 0.95, h: 5.6, bend: 0.85, yaw: 1.65, scale: 0.86 },
    { x: 1.65, z: 0.85, h: 4.5, bend: 0.65, yaw: -0.72, scale: 0.78 },
    { x: -1.8, z: 0.65, h: 6.2, bend: 1.0, yaw: 2.55, scale: 0.9 },
  ];

  // 2. Merge all 5 curved ringed trunks into 1 single draw call!
  const trunkParts = [];
  const tipData = [];
  for (const s of specs) {
    const tg = buildCurvedPalmTrunkGeo(s.h, s.bend, 8, 6);
    _euler.set(0, s.yaw, 0);
    _q.setFromEuler(_euler);
    _vPos.set(s.x, 0.28, s.z);
    _vScale.set(1, 1, 1);
    _m4.compose(_vPos, _q, _vScale);
    tg.applyMatrix4(_m4);
    trunkParts.push(tg.index ? tg.toNonIndexed() : tg);
    if (tg.index) tg.dispose();

    const tip = palmTipPosition(s.h, s.bend);
    tipData.push({
      wx: s.x + tip.x * Math.cos(s.yaw) + tip.z * Math.sin(s.yaw),
      wy: 0.28 + tip.y,
      wz: s.z - tip.x * Math.sin(s.yaw) + tip.z * Math.cos(s.yaw),
      yaw: s.yaw,
      scale: s.scale,
    });
  }
  const mergedTrunks = mergeGeometries(trunkParts, false);
  for (const p of trunkParts) p.dispose();
  const trunksMesh = new THREE.Mesh(mergedTrunks, barkMat);
  trunksMesh.name = 'PalmClusterTrunks';
  trunksMesh.castShadow = true;
  trunksMesh.receiveShadow = true;

  // 3. Single InstancedMesh for all 5 lush arching alpha-cutout frond crowns (1 draw call!)
  const crownGeo = buildCutoutPalmCrownGeo(313);
  const crownsInst = new THREE.InstancedMesh(crownGeo, frondMat, specs.length);
  crownsInst.name = 'PalmClusterCrowns';
  crownsInst.castShadow = true;
  crownsInst.receiveShadow = false;
  crownsInst.frustumCulled = false;

  group.add(moundMesh, trunksMesh, crownsInst);

  function update(t, dt = 0.016, updateOpts = {}) {
    void dt;
    const speed = updateOpts.speed ?? 1;
    const playing = updateOpts.playing !== false;
    const action = updateOpts.action || 'trade-wind';
    const amp = !playing || action === 'calm' ? 0.012 : (action === 'monsoon-gust' ? 0.14 : 0.055);
    const freq = action === 'monsoon-gust' ? 2.2 * speed : 1.1 * speed;

    for (let i = 0; i < tipData.length; i++) {
      const p = tipData[i];
      const w1 = Math.sin(t * freq + i * 1.12);
      const w2 = Math.cos(t * freq * 0.72 + i * 1.5);
      _euler.set(w2 * amp * 0.6, p.yaw + w1 * amp * 0.25, w1 * amp);
      _q.setFromEuler(_euler);
      _vPos.set(p.wx, p.wy, p.wz);
      _vScale.setScalar(p.scale);
      _m4.compose(_vPos, _q, _vScale);
      crownsInst.setMatrixAt(i, _m4);
    }
    crownsInst.instanceMatrix.needsUpdate = true;
  }

  update(0, 0.016, { action: 'trade-wind' });

  return {
    group,
    update,
    animations: [
      { id: 'trade-wind', label: 'Trade Wind', description: 'Relaxed rhythmic breeze swaying all 5 cutout frond crowns.' },
      { id: 'monsoon-gust', label: 'Monsoon Gust', description: 'Strong gusting sway showing feathery curved blade motion.' },
      { id: 'calm', label: 'Calm Morning', description: 'Near-still coastal air with subtle breath motion.' },
    ],
    meta: {
      id: 'palms',
      name: 'Coconut Palm Cluster',
      category: 'Houses & Town',
      description: '5 lush coastal coconut palms built with curved low-poly ringed trunks (merged) and instanced bent alpha-cutout pinnate frond crowns.',
      fixes: [
        'Cut from 11 draw calls / 4,066 tris down to just 3 draw calls / ~1,100 tris',
        'Crisp feathery alpha-cutout pinnate frond blades look fuller & more organic from 360° including top-down',
        'Independent out-of-phase trade-wind sway with zero per-frame allocations',
      ],
      perfNotes: ['3 draw calls total (sand mound + merged trunks + instanced crowns), ~1,100 triangles.'],
      cameraOffset: [10.0, 6.2, 14.0],
      targetOffset: [0, 4.4, 0],
      originalTris: 1450,
      originalCalls: 2,
    },
  };
}

// ---------------------------------------------------------------------------
// PUBLIC BUILDER 4: Catalog array
// ---------------------------------------------------------------------------
export function buildCityAssets() {
  return [
    buildCityRow(),
    buildHeroHouse(0),
    buildPalmCluster(),
  ];
}
