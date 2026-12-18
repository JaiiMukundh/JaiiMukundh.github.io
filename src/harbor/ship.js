import * as T from 'three';
import { fitDeck, createExhaust } from './shipOutfit.js';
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
        uvs.push(u, vWorld * 0.5 + (side > 0 ? 0.5 : 0));
      }
    }
    for (let iu = 0; iu < nu; iu++) {
      for (let iv = 0; iv < nv; iv++) {
        const a = baseOffset + iu * stride + iv;
        const b = baseOffset + (iu + 1) * stride + iv;
        const c = baseOffset + (iu + 1) * stride + (iv + 1);
        const d = baseOffset + iu * stride + (iv + 1);
        if (side > 0) indices.push(a, b, d, b, c, d);
        else indices.push(a, d, b, b, d, c);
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
    uvs.push(0.012, 0.5 + vWorld * 0.5, 0.024, 0.5 + vWorld * 0.5);
  }
  for (let iv = 0; iv < nv; iv++) {
    const a = sternBase + iv * 2;
    const b = sternBase + iv * 2 + 1;
    const c = sternBase + (iv + 1) * 2 + 1;
    const d = sternBase + (iv + 1) * 2;
    indices.push(a, d, b, b, d, c);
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
    indices.push(a, d, b, b, d, c);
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
    normalScale: new T.Vector2(0.52, 0.52),
    roughnessMap: hullTextures.roughnessMap,
    roughness: 1.0,
    metalness: 0.28,
    envMapIntensity: 1.15,
  });

  const matDeck = new T.MeshStandardMaterial({
    color: 0x36475b,
    roughness: 0.78,
    metalness: 0.2,
  });

  const superTex = createSteelPanelTexture('#e6e4da', 2, 1);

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
    color: 0x1c3a58,
    roughness: 0.14,
    metalness: 0.38,
    envMapIntensity: 1.85,
  });

  const matBronze = new T.MeshStandardMaterial({
    color: 0x987943,
    roughness: 0.3,
    metalness: 0.88,
  });

  const matBeacon = new T.MeshStandardMaterial({
    color: 0xf4f8fc,
    emissive: 0xdcebf7,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });

  const matOrange = new T.MeshStandardMaterial({
    color: 0xb06b24, roughness: 0.62, metalness: 0.15,
  });
  const matCobalt = new T.MeshStandardMaterial({
    color: 0x2b5aa3, roughness: 0.44, metalness: 0.3, envMapIntensity: 0.95,
  });
  const matWindow = new T.MeshStandardMaterial({
    color: 0xd6b784, emissive: 0xf9b261, emissiveIntensity: 0.75,
    roughness: 0.28, metalness: 0.15,
  });
  const matBulwark = new T.MeshStandardMaterial({
    color: 0x254b73, roughness: 0.63, metalness: 0.23,
    side: T.DoubleSide,
  });
  const matNavRed = new T.MeshBasicMaterial({ color: new T.Color(2.1, 0.035, 0.014) });
  const matNavGreen = new T.MeshBasicMaterial({ color: new T.Color(0.02, 1.6, 0.42) });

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

  // Plated bulwarks at the working ends, open rails alongside the cargo.
  for (const side of [-1, 1]) {
    const skirt = [], index = [];
    for (let i = 0; i < 55; i++) {
      const u = i / 55;
      const [x1, y1, z1] = hullPoint(u, 1, side);
      const [x2, y2, z2] = hullPoint((i + 1) / 55, 1, side);
      if (i < 6 || i >= 46) {
        const base = skirt.length / 3;
        const bottom = i === 2 || i === 49 || i === 52 ? .07 : 0;
        skirt.push(x1, y1 + bottom, z1, x2, y2 + bottom, z2,
          x1, y1 + .153, z1 * .988, x2, y2 + .153, z2 * .988);
        if (side > 0) index.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
        else index.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
        addRod(matSteel, [x1, y1 + .153, z1 * .988], [x2, y2 + .153, z2 * .988], .012);
        if (i % 2 === 0 && i < 54) {
          addRod(matDeck, [x1, y1 + .14, z1 * .974], [x1, y1, z1 * .9], .018);
        }
      } else {
        for (const [height, radius, material] of [[.015, .014, matDark], [.11, .006, matSteel], [.20, .009, matWhite]]) {
          addRod(material, [x1, y1 + height, z1], [x2, y2 + height, z2], radius);
        }
        if (i % 2 === 0) addRod(matWhite, [x1, y1, z1], [x1, y1 + .2, z1], .009);
      }
    }
    const plate = new T.BufferGeometry();
    plate.setAttribute('position', new T.Float32BufferAttribute(skirt, 3));
    plate.setIndex(index);
    plate.computeVertexNormals();
    addPart(plate, matBulwark);
    // Painted ladders and triangular knee braces at the lashing bridges.
    for (let bay = 0; bay < 6; bay++) {
      const x = -1.97 + bay * .96, z = side * .838;
      addRod(matSteel, [x, .55, z], [x, 1.26, z * .54], .013);
      for (const dx of [-.038, .038]) addBox(matSteel, x + dx, .88, z, .009, .64, .009);
      for (let rung = 0; rung < 6; rung++) addBox(matSteel, x, .61 + rung * .105, z, .085, .009, .012);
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
  addBox(matWhite, -3.76, 1.693, 0, 0.84, 0.085, 2.08);
  addBox(matGlass, -3.76, 1.81, 0, 0.78, 0.16, 1.83);
  addBox(matWhite, -3.74, 1.917, 0, 0.90, 0.044, 2.14);
  addBox(matDark, -3.74, 1.891, 0, 0.88, 0.014, 2.13);
  for (const s of [-1, 1]) {
    addRod(matWhite, [-3.82, 1.44, s * 0.58], [-3.76, 1.68, s * 0.98], 0.025);
    addBox(s > 0 ? matNavGreen : matNavRed, -3.54, 1.748, s * 1.036, .06, .044, .023);
    for (const dx of [-.33, -.14, .05, .24, .36]) {
      addBox(matWhite, -3.76 + dx, 1.81, s * .917, .017, .163, .016);
    }
  }

  // Panoramic Mullioned Bridge Windows (forward & sides)
  addBox(matGlass, -3.36, 1.78, 0, 0.02, 0.13, 1.88, 0, 0, -0.18);
  addBox(matBeacon, -3.41, 1.75, 0, 0.02, 0.02, 1.48); // subtle bridge console backlight
  for (let z = -0.84; z <= 0.84; z += 0.21) {
    addBox(matWhite, -3.35, 1.78, z, 0.025, 0.14, 0.018, 0, 0, -0.18); // vertical mullions
  }
  // Forward bulkheads face the cargo stacks. The first opening camera angle
  // looks directly into their window recesses and projecting deck edges.
  for (let floor = 0; floor < 4; floor++) {
    const front = -3.96 + floor * .04 + [1.06, .98, .90, .84][floor] / 2;
    const y = .50 + floor * .30;
    const span = 1.48 - floor * .115;
    addBox(matWhite, front + .022, y + .268, 0, .11, .025, span);
    addBox(matDeck, front + .04, y + .282, 0, .07, .008, span - .018);
    for (let j = -2; j <= 2; j++) {
      const z = j * .2;
      addBox(matDark, front + .017, y + .16, z, .016, .1, .115);
      addBox((floor + j + 3) % 5 === 0 ? matWindow : matGlass, front + .03, y + .16, z, .01, .07, .09);
    }
    if (floor < 3) {
      addRod(matWhite, [front + .069, y + .36, -.5], [front + .069, y + .36, .5], .007);
      for (const z of [-.5, 0, .5]) addBox(matSteel, front + .069, y + .32, z, .012, .075, .012);
    }
  }
  // Deckhouse galleries have deep eaves, inset cabin lights and exterior stairs.
  for (const side of [-1, 1]) {
    for (let floor = 0; floor < 4; floor++) {
      const cx = -3.96 + floor * .04;
      const y = .50 + floor * .30;
      const edge = [.74, .68, .62, .57][floor];
      addBox(matWhite, cx, y + .272, side * (edge + .034), 1.04 - floor * .056, .023, .10);
      addBox(matDeck, cx, y + .288, side * (edge + .033), 1.04 - floor * .056, .008, .095);
      for (let n = 0; n < 5; n++) {
        const x = cx - .36 + n * .162;
        const illuminated = (n + floor * 3 + side + 1) % 7 < 2;
        addBox(matDark, x, y + .16, side * (edge + .015), .107, .097, .015);
        addBox(illuminated ? matWindow : matGlass, x, y + .16, side * (edge + .025), .085, .068, .009);
      }
      if (floor < 3) {
        const z = side * (edge + .062);
        for (let n = 0; n < 7; n++) addBox(matSteel, cx - .41 + n * .032, y + .043 * n, z, .044, .012, .075);
        addRod(matWhite, [cx - .43, y + .076, z + side * .034], [cx - .20, y + .376, z + side * .034], .008);
      }
    }
  }
  // Aft transom handrail & mooring winches on stern deck
  addRod(matWhite, [-4.86, 0.62, -0.45], [-4.86, 0.62, 0.45], 0.009);
  addBox(matDark, -4.65, 0.58, 0, 0.24, 0.14, 0.36);

  // Aft uptake and raked funnel. The dark cap extends down its trailing edge.
  const stackX = y => -4.43 - (y - 1.3) * .20;
  const casing = new T.CylinderGeometry(1, 1, 1, 8, 1, false, Math.PI / 8);
  const stackBand = (material, bottom, top, length, width) => {
    const mid = (bottom + top) / 2;
    addPart(casing, material, stackX(mid), mid, 0, 0, 0, .196, length, (top - bottom) * 1.02, width);
  };
  stackBand(matWhite, .55, 1.62, .263, .265);
  stackBand(matCobalt, 1.62, 1.99, .255, .255);
  stackBand(matOrange, 1.99, 2.045, .256, .256);
  stackBand(matWhite, 2.045, 2.11, .256, .256);
  stackBand(matDark, 2.11, 2.24, .259, .258);
  for (const z of [-.093, .093]) {
    addPart(unitCyl, matSteel, stackX(2.27), 2.27, z, 0, 0, .14, .064, .12, .064);
    addPart(unitCyl, matDark, stackX(2.35), 2.35, z, 0, 0, .14, .051, .063, .051);
  }

  // Lattice Radar Mast + SATCOM Domes
  addRod(matSteel, [-3.82, 1.92, 0], [-3.82, 2.75, 0], 0.028);
  addRod(matSteel, [-4.05, 2.48, 0], [-3.58, 2.48, 0], 0.015);
  addBox(matBeacon, -3.82, 2.78, 0, 0.045, 0.045, 0.045);
  for (const side of [-1, 1]) {
    addRod(matWhite, [-3.99, 1.94, side * .16], [-3.82, 2.59, 0], .018);
    addRod(matDark, [-4.55, 2.20, side * .18], [-3.82, 2.73, 0], .005);
  }
  addRod(matSteel, [-3.82, 2.52, 0], [-3.82, 2.52, .22], .016);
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
    addPart(boatGeo, matOrange, -3.96, .90, s * .86, 0, 0, 0, 1.12, 1.05, .96);
    addBox(matOrange, -4.02, .981, s * .86, .27, .076, .12);
    addBox(matGlass, -4.02, .993, s * .922, .20, .028, .008);
    addBox(matDark, -3.96, .88, s * .95, .34, .012, .009);
    for (const x of [-4.16, -3.76]) {
      addRod(matSteel, [x, 0.52, s * 0.72], [x, 1.02, s * 0.82], 0.014);
      addRod(matSteel, [x, 1.02, s * 0.82], [x, 1.02, s * 0.92], 0.012);
    }
  }

  // Brake drums, warping heads and paired mooring bitts follow the raised bow.
  const hawseRim = new T.TorusGeometry(.070, .012, 6, 20);
  for (const side of [-1, 1]) {
    const z = side * .30;
    addBox(matDark, 4.28, .72, z, .32, .06, .24);
    addPart(unitCyl, matDark, 4.28, .806, z, Math.PI / 2, 0, 0, .067, .19, .067);
    for (const dz of [-.093, -.055, -.025, .005, .035, .065, .093]) {
      const flange = Math.abs(dz) > .08;
      const r = flange ? .092 : .072;
      addPart(unitCyl, flange ? matOrange : matSteel, 4.28, .806, z + dz, Math.PI / 2, 0, 0, r, .014, r);
    }
    addRod(matDark, [4.34, .77, z], [4.86, .76, side * .218], .015);
    const [hx, hy, hz] = hullPoint(.94, .79, side);
    const yaw = side > 0 ? .57 : Math.PI - .57;
    addPart(hawseRim, matSteel, hx, hy, hz + side * .01, 0, yaw, .12, 1, .9, 1);
    addRod(matDark, [hx, hy + .02, hz + side * .025], [hx - .064, hy - .16, hz + side * .043], .025);
    for (const dx of [-.086, .086]) {
      addRod(matDark, [hx - .064, hy - .16, hz + side * .043],
        [hx - .064 + dx, hy - .093, hz + side * (.045 - dx * .52)], .030);
    }
    for (const x of [3.99, -5.08]) {
      const baseY = x > 0 ? .647 : .526;
      const baseZ = side * (x > 0 ? .46 : .39);
      addBox(matDark, x, baseY + .015, baseZ, .26, .032, .135);
      for (const dx of [-.066, .066]) {
        addPart(unitCyl, matSteel, x + dx, baseY + .071, baseZ, 0, 0, 0, .036, .105, .036);
        addPart(unitCyl, matDark, x + dx, baseY + .127, baseZ, 0, 0, 0, .043, .018, .043);
      }
    }
  }
  addRod(matWhite, [4.62, .72, 0], [4.62, 1.56, 0], .021);
  addRod(matSteel, [4.62, 1.38, -.19], [4.62, 1.38, .19], .009);
  for (const side of [-1, 1]) addRod(matDark, [4.62, 1.43, 0], [4.35, .77, .32 * side], .004);
  addBox(matBeacon, 4.62, 1.58, 0, .045, .046, .045);

  // Merge all five twisted propeller blades and their hub into one rotating mesh.
  addBox(matDark, -5.18, -.34, 0, .26, .36, .045);
  const blade = new T.Shape();
  blade.moveTo(0, 0); blade.quadraticCurveTo(-.06, .065, -.044, .133);
  blade.quadraticCurveTo(-.025, .176, .022, .136); blade.lineTo(.014, .018); blade.closePath();
  const bladeGeo = new T.ExtrudeGeometry(blade, { depth: .009, bevelEnabled: false, curveSegments: 4 });
  bladeGeo.rotateY(Math.PI / 2.7);
  const hub = new T.CylinderGeometry(.038, .042, .12, 12);
  hub.rotateZ(Math.PI / 2);
  const propParts = [{ geometry: hub, matrix: new T.Matrix4() }];
  for (let k = 0; k < 5; k++) {
    propParts.push({ geometry: bladeGeo, matrix: new T.Matrix4().makeRotationX(k * Math.PI * .4) });
  }
  const propGroup = new T.Mesh(mergeBucket(propParts), matBronze);
  propGroup.position.set(-4.95, -.36, 0);
  root.add(propGroup);

  fitDeck({addPart, addRod, addBox, steel:matSteel, enamel:matWhite, dark:matDark, orange:matOrange});
  const exhaust = createExhaust();
  root.add(exhaust.mesh);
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

  // A signal pennant streams aft. Only the free edge moves at the masthead.
  const pennant = new T.PlaneGeometry(1, 1, 14, 2);
  const cloth = document.createElement('canvas');
  cloth.width = 64; cloth.height = 32;
  const ink = cloth.getContext('2d');
  ink.fillStyle = '#1b46e0'; ink.fillRect(0, 0, 64, 32);
  ink.fillStyle = '#f6e7c5'; ink.fillRect(16, 0, 16, 32);
  const flagMap = new T.CanvasTexture(cloth);
  flagMap.colorSpace = T.SRGBColorSpace;
  const flag = new T.Mesh(pennant, new T.MeshStandardMaterial({
    map: flagMap, side: T.DoubleSide, roughness: .95, metalness: 0,
  }));
  flag.position.set(-3.82, 2.70, -.014);
  flag.frustumCulled = false;
  root.add(flag);
  const clothPos = pennant.attributes.position, clothUv = pennant.attributes.uv;
  clothPos.setUsage(T.DynamicDrawUsage);

  function update(seconds, vesselSpeed = 0.4) {
    exhaust.update(seconds, vesselSpeed);
    for (let i = 0; i < clothPos.count; i++) {
      const fly = clothUv.getX(i), v = clothUv.getY(i);
      const phase = fly * 8.2 - seconds * 4.4 + .55 * v;
      clothPos.setXYZ(i, -fly * .49, (v - .5) * (.133 - .099 * fly) - .075 * fly
        + Math.sin(phase * .84) * .017 * fly, Math.sin(phase) * .067 * fly);
    }
    clothPos.needsUpdate = true;
    pennant.computeVertexNormals();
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
