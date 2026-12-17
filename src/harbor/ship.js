import * as T from 'three';
import { createSteelPanelTexture } from './textures.js';

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

// 10.8u sleek feeder container ship (x in [-5.4, +5.4], half-beam = 0.93)
export function shipHalfBeamAtU(u) {
  const B = 0.93;
  if (u < 0.22) {
    return B * (0.48 + 0.52 * Math.sin((Math.PI * 0.5 * u) / 0.22));
  }
  if (u <= 0.68) return B;
  return B * Math.pow(Math.cos((Math.PI * 0.5 * (u - 0.68)) / 0.32), 0.72);
}

function hullPoint(u, v, side) {
  let x = -5.4 + 10.8 * u;
  const W = shipHalfBeamAtU(u);

  const yDeck = 0.48 + 0.05 * (1 - smoothstep(0.0, 0.16, u)) + 0.28 * smoothstep(0.78, 0.98, u);
  const yKeel = -0.60 + 0.42 * (1 - smoothstep(0.02, 0.20, u));

  const p = 4.6 * smoothstep(0.0, 0.24, u) * (1 - 0.66 * smoothstep(0.68, 0.98, u)) + 1.35;
  const xi = Math.pow(Math.max(0, 1 - Math.pow(1 - v, p)), 1 / p);
  const eta = Math.pow(v, 1.12);

  // Clipper bow flare above waterline
  const flare = 0.22 * v * v * smoothstep(0.68, 0.96, u) * (1 - smoothstep(0.96, 1.0, u));
  let z = side * (W * xi + flare);
  const y = yKeel + (yDeck - yKeel) * eta;

  // Hydrodynamic bulbous bow lobe
  if (u > 0.89 && v > 0.04 && v < 0.55) {
    const tu = (u - 0.89) / 0.11;
    const tv = Math.exp(-Math.pow((v - 0.24) / 0.14, 2));
    const bulb = Math.sin(Math.PI * tu) * tv;
    x += 0.42 * bulb;
    z += side * 0.11 * bulb;
  }

  return [x, y, z];
}

function buildLoftedHullGeometry(nu = 104, nv = 26) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const stride = nv + 1;

  for (const side of [1, -1]) {
    const baseOffset = positions.length / 3;
    for (let iu = 0; iu <= nu; iu++) {
      const u = iu / nu;
      for (let iv = 0; iv <= nv; iv++) {
        const v = iv / nv;
        const [x, y, z] = hullPoint(u, v, side);
        positions.push(x, y, z);
        const vWorld = Math.max(0.01, Math.min(0.99, (y + 0.60) / 1.42));
        uvs.push(u, vWorld);
      }
    }
    for (let iu = 0; iu < nu; iu++) {
      for (let iv = 0; iv < nv; iv++) {
        const a = baseOffset + iu * stride + iv;
        const b = baseOffset + (iu + 1) * stride + iv;
        const c = baseOffset + (iu + 1) * stride + (iv + 1);
        const d = baseOffset + iu * stride + (iv + 1);
        if (side > 0) indices.push(a, d, b, b, d, c);
        else indices.push(a, b, d, b, c, d);
      }
    }
  }

  // Transom stern cap
  const sternBase = positions.length / 3;
  for (let iv = 0; iv <= nv; iv++) {
    const v = iv / nv;
    const pPos = hullPoint(0, v, 1);
    const pNeg = hullPoint(0, v, -1);
    const vWorld = Math.max(0.01, Math.min(0.99, (pPos[1] + 0.60) / 1.42));
    positions.push(pPos[0], pPos[1], pPos[2], pNeg[0], pNeg[1], pNeg[2]);
    uvs.push(0.02, vWorld, 0.02, vWorld);
  }
  for (let iv = 0; iv < nv; iv++) {
    const a = sternBase + iv * 2;
    const b = sternBase + iv * 2 + 1;
    const c = sternBase + (iv + 1) * 2 + 1;
    const d = sternBase + (iv + 1) * 2;
    indices.push(a, b, d, b, c, d);
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildMainDeckGeometry(nu = 104) {
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let iu = 0; iu <= nu; iu++) {
    const u = iu / nu;
    const pPos = hullPoint(u, 1, 1);
    const pNeg = hullPoint(u, 1, -1);
    positions.push(pPos[0], pPos[1], pPos[2], pNeg[0], pNeg[1], pNeg[2]);
    uvs.push(u, 1, u, 0);
  }
  for (let iu = 0; iu < nu; iu++) {
    const a = iu * 2, b = a + 1, c = (iu + 1) * 2 + 1, d = (iu + 1) * 2;
    indices.push(a, b, d, b, c, d);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function mergeBucket(parts) {
  const pos = [], norm = [], uv = [];
  let total = 0;
  for (const p of parts) {
    const g = p.geometry.index ? p.geometry.toNonIndexed() : p.geometry.clone();
    g.applyMatrix4(p.matrix);
    const pa = g.getAttribute('position');
    const na = g.getAttribute('normal');
    const ua = g.getAttribute('uv');
    pos.push(pa.array);
    norm.push(na.array);
    uv.push(ua ? ua.array : new Float32Array(pa.count * 2));
    total += pa.count;
  }
  const outP = new Float32Array(total * 3);
  const outN = new Float32Array(total * 3);
  const outU = new Float32Array(total * 2);
  let o3 = 0, o2 = 0;
  for (let i = 0; i < pos.length; i++) {
    outP.set(pos[i], o3);
    outN.set(norm[i], o3);
    outU.set(uv[i], o2);
    o3 += pos[i].length;
    o2 += uv[i].length;
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(outP, 3));
  geo.setAttribute('normal', new T.BufferAttribute(outN, 3));
  geo.setAttribute('uv', new T.BufferAttribute(outU, 2));
  return geo;
}

export function createShip(hullTextures) {
  const root = new T.Group();

  const matHull = new T.MeshStandardMaterial({
    map: hullTextures.map,
    normalMap: hullTextures.normalMap,
    normalScale: new T.Vector2(0.85, 0.85),
    roughnessMap: hullTextures.roughnessMap,
    roughness: 1.0,
    metalness: 0.28,
    envMapIntensity: 1.15,
  });

  const matDeck = new T.MeshStandardMaterial({
    color: 0x354152,
    roughness: 0.78,
    metalness: 0.2,
  });

  const superTex = createSteelPanelTexture('#d1d9e3', 2, 1);

  const matWhite = new T.MeshStandardMaterial({
    map: superTex.map,
    normalMap: superTex.normalMap,
    normalScale: new T.Vector2(0.45, 0.45),
    color: 0xffffff,
    roughness: 0.56,
    metalness: 0.16,
    envMapIntensity: 0.9,
  });

  const matSteel = new T.MeshStandardMaterial({
    color: 0x9aa6b5,
    roughness: 0.34,
    metalness: 0.75,
    envMapIntensity: 1.25,
  });

  const matDark = new T.MeshStandardMaterial({
    color: 0x161f2b,
    roughness: 0.56,
    metalness: 0.48,
  });

  const matGlass = new T.MeshStandardMaterial({
    color: 0x091320,
    roughness: 0.05,
    metalness: 0.92,
    envMapIntensity: 1.85,
  });

  const matBronze = new T.MeshStandardMaterial({
    color: 0x718297,
    roughness: 0.3,
    metalness: 0.88,
  });

  const matBeacon = new T.MeshStandardMaterial({
    color: 0xf4f8fc,
    emissive: 0xdcebf7,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });

  const hullMesh = new T.Mesh(buildLoftedHullGeometry(), matHull);
  hullMesh.castShadow = true;
  hullMesh.receiveShadow = true;
  hullMesh.layers.enable(1);
  root.add(hullMesh);

  const buckets = new Map();
  const addPart = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    const obj = new T.Object3D();
    obj.position.set(x, y, z);
    obj.rotation.set(rx, ry, rz);
    obj.scale.set(sx, sy, sz);
    obj.updateMatrix();
    if (!buckets.has(mat)) buckets.set(mat, []);
    buckets.get(mat).push({ geometry: geo, matrix: obj.matrix.clone() });
  };

  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 10);

  const addBox = (mat, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) =>
    addPart(unitBox, mat, x, y, z, rx, ry, rz, w, h, d);

  const addRod = (mat, a, b, r) => {
    const A = new T.Vector3(...a);
    const B = new T.Vector3(...b);
    const d = B.clone().sub(A);
    const len = d.length();
    if (len < 1e-4) return;
    const mid = A.add(B).multiplyScalar(0.5);
    const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    const e = new T.Euler().setFromQuaternion(q);
    addPart(unitCyl, mat, mid.x, mid.y, mid.z, e.x, e.y, e.z, r, len, r);
  };

  // Main deck + 7 Cellular Cargo Hatch Covers (between x = -2.90 and x = +3.80)
  addPart(buildMainDeckGeometry(), matDeck, 0, 0.002, 0);
  for (let b = 0; b < 7; b++) {
    const hx = -2.45 + b * 0.96;
    addBox(matDark, hx, 0.51, 0, 0.88, 0.06, 1.56);
    addBox(matSteel, hx, 0.55, 0, 0.86, 0.025, 1.52);
  }

  // 6 Steel Lashing Bridges between container bays (signature real container-ship silhouette!)
  for (let i = 0; i < 6; i++) {
    const bx = -1.97 + i * 0.96;
    for (const z of [-0.84, -0.42, 0, 0.42, 0.84]) {
      addBox(matSteel, bx, 0.94, z, 0.032, 0.78, 0.032);
    }
    addBox(matSteel, bx, 0.92, 0, 0.04, 0.025, 1.72);
    addBox(matSteel, bx, 1.28, 0, 0.04, 0.025, 1.72);
  }

  // Curved Gunwale & Multi-Rail Tubular Stanchions
  for (const s of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 26; i++) pts.push(hullPoint(i / 26, 1, s));
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1, z1] = pts[i];
      const [x2, y2, z2] = pts[i + 1];
      addRod(matSteel, [x1, y1 + 0.01, z1], [x2, y2 + 0.01, z2], 0.015);
      addRod(matWhite, [x1, y1 + 0.01, z1], [x1, y1 + 0.21, z1], 0.008);
      addRod(matWhite, [x1, y1 + 0.21, z1], [x2, y2 + 0.21, z2], 0.009);
      addRod(matSteel, [x1, y1 + 0.11, z1], [x2, y2 + 0.11, z2], 0.005);
    }
  }

  // Forecastle Breakwater Wave Shield ahead of Bay 6 (+X)
  addBox(matDark, 3.85, 0.74, 0, 0.06, 0.34, 1.32, 0, 0, -0.18);
  addBox(matSteel, 3.86, 0.92, 0, 0.08, 0.03, 1.34);

  // Sculpted 5-Tier Stepped Superstructure (x = -4.25 .. -3.35)
  const tierShape = (w, d, chamfer = 0.08) => {
    const sh = new T.Shape();
    sh.moveTo(-w / 2, -d / 2);
    sh.lineTo(w / 2 - chamfer, -d / 2);
    sh.lineTo(w / 2, -d / 2 + chamfer);
    sh.lineTo(w / 2, d / 2 - chamfer);
    sh.lineTo(w / 2 - chamfer, d / 2);
    sh.lineTo(-w / 2, d / 2);
    sh.closePath();
    return new T.ExtrudeGeometry(sh, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
  };

  const t1 = tierShape(1.06, 1.48); t1.rotateX(-Math.PI / 2);
  addPart(t1, matWhite, -3.96, 0.50, 0);
  const t2 = tierShape(0.98, 1.36); t2.rotateX(-Math.PI / 2);
  addPart(t2, matWhite, -3.92, 0.80, 0);
  const t3 = tierShape(0.90, 1.24); t3.rotateX(-Math.PI / 2);
  addPart(t3, matWhite, -3.88, 1.10, 0);
  const t4 = tierShape(0.84, 1.14); t4.rotateX(-Math.PI / 2);
  addPart(t4, matWhite, -3.84, 1.40, 0);

  // Cantilevered Bridge Wings & Visor Overhang
  addBox(matWhite, -3.76, 1.76, 0, 0.78, 0.22, 2.08);
  addBox(matDark, -3.74, 1.90, 0, 0.88, 0.05, 2.16);
  for (const s of [-1, 1]) {
    addRod(matWhite, [-3.82, 1.44, s * 0.58], [-3.76, 1.68, s * 0.98], 0.025);
    addBox(matBeacon, -3.76, 1.82, s * 1.05, 0.04, 0.04, 0.04); // Wing nav lights
  }

  // Panoramic Mullioned Bridge Windows (forward & sides)
  addBox(matGlass, -3.36, 1.78, 0, 0.02, 0.13, 1.88, 0, 0, -0.18);
  addBox(matBeacon, -3.41, 1.75, 0, 0.02, 0.02, 1.48); // subtle bridge console backlight
  for (let z = -0.84; z <= 0.84; z += 0.21) {
    addBox(matWhite, -3.35, 1.78, z, 0.025, 0.14, 0.018, 0, 0, -0.18); // vertical mullions
  }
  for (const z of [-0.72, 0.72]) {
    for (let x = -4.25; x <= -3.55; x += 0.19) {
      addBox(matGlass, x, 0.66, z * 1.02, 0.09, 0.06, 0.02);
      addBox(matGlass, x, 0.96, z * 0.94, 0.09, 0.06, 0.02);
      addBox(matGlass, x, 1.26, z * 0.86, 0.09, 0.06, 0.02);
      addBox(matGlass, x, 1.56, z * 0.78, 0.09, 0.06, 0.02);
    }
    // Exterior inclined companionway flights + deck walk railings
    const sgn = Math.sign(z);
    addRod(matSteel, [-4.32, 0.52, sgn * 0.74], [-4.02, 0.82, sgn * 0.68], 0.012);
    addRod(matSteel, [-4.28, 0.82, sgn * 0.68], [-3.98, 1.12, sgn * 0.62], 0.012);
    addRod(matSteel, [-4.24, 1.12, sgn * 0.62], [-3.94, 1.42, sgn * 0.56], 0.012);
    addRod(matWhite, [-4.45, 0.88, sgn * 0.69], [-3.48, 0.88, sgn * 0.69], 0.008);
    addRod(matWhite, [-4.41, 1.18, sgn * 0.63], [-3.48, 1.18, sgn * 0.63], 0.008);
  }
  // Aft transom handrail & mooring winches on stern deck
  addRod(matWhite, [-4.86, 0.62, -0.45], [-4.86, 0.62, 0.45], 0.009);
  addBox(matDark, -4.65, 0.58, 0, 0.24, 0.14, 0.36);

  // Streamlined Raked Funnel Casing + Twin Exhausts
  addBox(matDark, -4.42, 1.98, 0, 0.34, 0.44, 0.34, 0, 0, -0.14);
  addBox(matSteel, -4.45, 2.21, 0, 0.38, 0.05, 0.38, 0, 0, -0.14);
  for (const z of [-0.08, 0.08]) {
    addPart(unitCyl, matDark, -4.46, 2.29, z, 0, 0, -0.12, 0.04, 0.16, 0.04);
  }

  // Lattice Radar Mast + SATCOM Domes
  addRod(matSteel, [-3.82, 1.92, 0], [-3.82, 2.75, 0], 0.028);
  addRod(matSteel, [-4.05, 2.48, 0], [-3.58, 2.48, 0], 0.015);
  addBox(matBeacon, -3.82, 2.78, 0, 0.045, 0.045, 0.045);
  const domeGeo = new T.SphereGeometry(0.085, 16, 12);
  for (const z of [-0.46, 0.46]) {
    addPart(unitCyl, matSteel, -4.12, 1.98, z, 0, 0, 0, 0.045, 0.12, 0.045);
    addPart(domeGeo, matWhite, -4.12, 2.08, z, 0, 0, 0, 1, 0.92, 1);
  }

  // Curved Lifeboats on Articulated Davits (LatheGeometry)
  const boatPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    boatPts.push(new T.Vector2(Math.max(0.002, Math.sin(Math.PI * t) * 0.095), (t - 0.5) * 0.58));
  }
  const boatGeo = new T.LatheGeometry(boatPts, 16);
  boatGeo.rotateZ(Math.PI / 2);
  for (const s of [-1, 1]) {
    addPart(boatGeo, matWhite, -3.96, 0.86, s * 0.84, 0, 0, 0, 1, 0.88, 0.88);
    for (const x of [-4.16, -3.76]) {
      addRod(matSteel, [x, 0.52, s * 0.72], [x, 1.02, s * 0.82], 0.014);
      addRod(matSteel, [x, 1.02, s * 0.82], [x, 1.02, s * 0.92], 0.012);
    }
  }

  // Foredeck Mooring Winches, Anchor Chains & Hall Anchors
  for (const s of [-1, 1]) {
    const z = s * 0.30;
    addBox(matDark, 4.28, 0.72, z, 0.32, 0.06, 0.24);
    addPart(unitCyl, matSteel, 4.28, 0.82, z, Math.PI / 2, 0, 0, 0.075, 0.18, 0.075);
    addRod(matDark, [4.38, 0.76, z], [4.75, 0.74, s * 0.26], 0.012); // anchor chain
    // Hall anchor at bow hawsepipe
    addBox(matDark, 4.82, 0.34, s * 0.44, 0.07, 0.24, 0.04, 0, 0, 0.25);
    addBox(matDark, 4.78, 0.24, s * 0.45, 0.15, 0.065, 0.055, 0, 0, 0.25);
  }
  addRod(matSteel, [4.62, 0.72, 0], [4.62, 1.56, 0], 0.018);
  addBox(matBeacon, 4.62, 1.58, 0, 0.04, 0.04, 0.04);

  // 5-Blade Skewed Bronze Propeller (live spinning group) + Streamlined Rudder
  addBox(matDark, -5.18, -0.34, 0, 0.26, 0.36, 0.045);
  const propGroup = new T.Group();
  propGroup.position.set(-4.95, -0.36, 0);
  const hubMesh = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.12, 10), matBronze);
  hubMesh.rotation.z = Math.PI / 2;
  propGroup.add(hubMesh);
  for (let b = 0; b < 5; b++) {
    const ang = (b * Math.PI * 2) / 5;
    const blade = new T.Mesh(new T.BoxGeometry(0.018, 0.105, 0.045), matBronze);
    blade.position.set(0, Math.sin(ang) * 0.08, Math.cos(ang) * 0.08);
    blade.rotation.set(ang, 0.28, 0);
    propGroup.add(blade);
  }
  root.add(propGroup);

  for (const [material, parts] of buckets) {
    const geo = mergeBucket(parts);
    const m = new T.Mesh(geo, material);
    m.castShadow = true;
    m.receiveShadow = true;
    if (material === matWhite || material === matDark) m.layers.enable(1);
    root.add(m);
  }

  // Twin Rotating Radar Bar Scanners
  const radar1 = new T.Mesh(new T.BoxGeometry(0.04, 0.032, 0.32), matWhite);
  radar1.position.set(-3.82, 2.66, 0);
  const radar2 = new T.Mesh(new T.BoxGeometry(0.032, 0.026, 0.20), matWhite);
  radar2.position.set(-3.82, 2.52, 0.22);
  root.add(radar1, radar2);

  function update(seconds, vesselSpeed = 0.4) {
    radar1.rotation.y = seconds * 2.2;
    radar2.rotation.y = -seconds * 3.1;
    propGroup.rotation.x = seconds * (3.5 + vesselSpeed * 11.0);
  }

  return { group: root, update };
}

export function createSeaTitleSign() {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 384;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#0e141e';
  ctx.font = '800 178px "Bricolage Grotesque", sans-serif';
  ctx.fillText('JAII MUKUNDH A.', c.width / 2, c.height * 0.50);

  ctx.font = '600 32px "Martian Mono", monospace';
  ctx.fillStyle = 'rgba(14, 20, 30, 0.65)';
  ctx.fillText('BENGALURU · SYSTEMS & APPLIED ML', c.width / 2, c.height * 0.84);

  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;

  const mat = new T.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity: 0.0,
    depthTest: true,
    depthWrite: false,
  });

  const mesh = new T.Mesh(new T.PlaneGeometry(16.0, 3.0), mat);
  mesh.position.set(-0.2, 2.55, 7.6);
  return { mesh, material: mat, dispose: () => { mesh.geometry.dispose(); mat.dispose(); tex.dispose(); } };
}
