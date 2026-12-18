import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  createConcreteTextures,
  createCorrugatedTextures,
  createMetalTextures,
  createMarkingTextures,
} from './texturesV2.js';

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const UNIT_CYL = new THREE.CylinderGeometry(1, 1, 1, 14);
const UNIT_CYL_LOW = new THREE.CylinderGeometry(1, 1, 1, 8);
const UNIT_CONE = new THREE.ConeGeometry(1, 1, 16);
const UP = new THREE.Vector3(0, 1, 0);

function normalizeForMerge(raw, colorHex) {
  const g = raw.index ? raw.toNonIndexed() : raw.clone();
  const count = g.attributes.position.count;
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) {
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  if (colorHex !== undefined) {
    const c = new THREE.Color(colorHex);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  return g;
}

function createAssembly(hasColor = true) {
  const parts = [];
  const obj = new THREE.Object3D();
  const start = new THREE.Vector3();
  const end = new THREE.Vector3();
  const delta = new THREE.Vector3();
  const quat = new THREE.Quaternion();

  function add(geo, color, pos, scale, rot) {
    const g = normalizeForMerge(geo, hasColor ? color : undefined);
    obj.position.set(pos[0], pos[1], pos[2]);
    obj.scale.set(scale[0], scale[1], scale[2]);
    if (rot && rot.isQuaternion) obj.quaternion.copy(rot);
    else if (rot) obj.rotation.set(rot[0], rot[1], rot[2]);
    else obj.rotation.set(0, 0, 0);
    obj.updateMatrix();
    g.applyMatrix4(obj.matrix);
    parts.push(g);
  }

  function box(color, x, y, z, w, h, d, rot) {
    add(UNIT_BOX, color, [x, y, z], [w, h, d], rot);
  }

  function cyl(color, x, y, z, rTop, rBot, h, rot, segs = 14) {
    const geo = rTop === rBot ? (segs <= 8 ? UNIT_CYL_LOW : UNIT_CYL) : new THREE.CylinderGeometry(rTop, rBot, 1, segs);
    add(geo, color, [x, y, z], [1, h, 1].map((v, i) => (i === 1 ? v : (rTop === rBot ? rTop : 1))), rot);
    if (rTop !== rBot) geo.dispose();
  }

  function cone(color, x, y, z, r, h, rot) {
    add(UNIT_CONE, color, [x, y, z], [r, h, r], rot);
  }

  function torus(color, x, y, z, r, tube = 0.02, rot) {
    const geo = new THREE.TorusGeometry(r, tube, 8, 20);
    add(geo, color, [x, y, z], [1, 1, 1], rot);
    geo.dispose();
  }

  function beam(a, b, w, d, color, geo = UNIT_BOX) {
    start.set(a[0], a[1], a[2]);
    end.set(b[0], b[1], b[2]);
    delta.subVectors(end, start);
    const len = delta.length();
    if (len < 1e-5) return;
    quat.setFromUnitVectors(UP, delta.multiplyScalar(1 / len));
    start.addScaledVector(delta, len * 0.5);
    add(geo, color, [start.x, start.y, start.z], [w, len, d], quat);
  }

  function rod(a, b, r, color) {
    beam(a, b, r, r, color, UNIT_CYL_LOW);
  }

  function finish() {
    if (!parts.length) return new THREE.BoxGeometry(0.01, 0.01, 0.01);
    const merged = mergeGeometries(parts, false);
    for (const p of parts) p.dispose();
    if (!merged) throw new Error('terminalV2: mergeGeometries failed');
    merged.computeBoundingSphere();
    return merged;
  }

  return { box, cyl, cone, torus, beam, rod, add, finish };
}

function createSignCanvasTex(title, subtitle, accent = '#1f5560', bg = '#ece9df', fg = '#102230') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 112;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 112);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 20, 112);
  ctx.fillStyle = '#d48e29';
  ctx.fillRect(20, 0, 8, 112);
  ctx.strokeStyle = '#2e4152';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 108);
  ctx.fillStyle = fg;
  ctx.font = '800 36px Arial, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 44, 42);
  ctx.fillStyle = accent;
  ctx.font = '700 20px monospace';
  ctx.fillText(subtitle, 45, 78);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const C = {
  siloBody: 0xdfe2e4,
  siloTint: 0xcbd1d6,
  concrete: 0xbfc4c9,
  concreteDark: 0x767f87,
  steel: 0x8ea2b5,
  steelDark: 0x2f3e4d,
  iron: 0x1a2530,
  charcoal: 0x222e3a,
  rust: 0x7b4c2d,
  yellow: 0xe3a82b,
  amber: 0xd47c24,
  orange: 0xe05926,
  red: 0xc9352b,
  green: 0x238252,
  teal: 0x2c636d,
  blue: 0x1f55a6,
  navy: 0x162a45,
  cream: 0xece8dd,
  wood: 0xb08452,
  woodDark: 0x7d5a34,
  rubber: 0x171c22,
  glass: 0x23435c,
};

// ─────────────────────────────────────────────────────────────────────────────
// 1. BULK CARGO SILO CLUSTER
// ─────────────────────────────────────────────────────────────────────────────
export function buildSiloCluster() {
  const group = new THREE.Group();
  group.name = 'BulkSiloClusterV2';

  const metalTex = createMetalTextures('galvanized');
  const concreteTex = createConcreteTextures('weathered');
  const corrTex = createCorrugatedTextures();

  const siloMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.44,
    metalness: 0.46,
    roughnessMap: metalTex.roughnessMap,
    bumpMap: metalTex.bumpMap,
    bumpScale: 0.012,
    envMapIntensity: 0.92,
  });

  const concreteMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: concreteTex.map,
    roughnessMap: concreteTex.roughnessMap,
    roughness: 0.88,
    metalness: 0.05,
  });

  const headHouseMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: corrTex.map,
    normalMap: corrTex.normalMap,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.56,
    metalness: 0.36,
  });

  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xff5a3d,
    emissive: 0xff3b1f,
    emissiveIntensity: 2.0,
    roughness: 0.2,
  });

  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xfff0d1,
    emissive: 0xffc980,
    emissiveIntensity: 0.35,
    roughness: 0.2,
  });

  // Concrete plinth base resting cleanly at y = 0
  const plinthAsm = createAssembly(true);
  plinthAsm.box(0xd8dadb, 0, 0.14, 0, 6.2, 0.28, 2.35);
  plinthAsm.box(0xbbc0c4, -2.55, 0.26, 0, 1.05, 0.52, 1.55);
  const plinthMesh = new THREE.Mesh(plinthAsm.finish(), concreteMat);
  plinthMesh.castShadow = true;
  plinthMesh.receiveShadow = true;
  group.add(plinthMesh);

  // Main 4-bin ribbed silo battery + conical hopper roofs + catwalk + caged ladder + pipes
  const asm = createAssembly(true);
  const binXs = [-1.42, -0.32, 0.78, 1.88];
  const binR = 0.50;
  const binH = 3.15;
  const binBaseY = 0.28;
  const binTopY = binBaseY + binH;

  for (let i = 0; i < binXs.length; i++) {
    const x = binXs[i];
    const tint = i % 2 === 0 ? C.siloBody : C.siloTint;
    // Slight concrete collar + lower discharge hopper skirt
    asm.cyl(C.steelDark, x, binBaseY + 0.08, 0, binR + 0.03, binR + 0.04, 0.16);
    asm.cyl(tint, x, binBaseY + binH * 0.5, 0, binR, binR, binH);
    // Subtle weathering/rust ring near base & seam rings up the shaft
    asm.cyl(C.rust, x, binBaseY + 0.24, 0, binR + 0.008, binR + 0.008, 0.10);
    for (let r = 1; r <= 6; r++) {
      const ry = binBaseY + (binH * r) / 7;
      asm.cyl(C.steelDark, x, ry, 0, binR + 0.015, binR + 0.015, 0.036);
    }
    // Vertical stiffener ribs around perimeter (6 per bin)
    for (let s = 0; s < 6; s++) {
      const ang = (s / 6) * Math.PI * 2 + 0.25;
      asm.box(C.steel, x + Math.cos(ang) * (binR + 0.012), binBaseY + binH * 0.5, Math.sin(ang) * (binR + 0.012), 0.025, binH - 0.12, 0.025, [0, -ang, 0]);
    }
    // Conical corrugated hopper roof
    asm.cone(0xc7ced3, x, binTopY + 0.34, 0, binR + 0.055, 0.68);
    // Eave rim collar
    asm.cyl(C.steelDark, x, binTopY + 0.015, 0, binR + 0.06, binR + 0.06, 0.05);
    // Side discharge pipe manifold connecting front apron
    asm.rod([x, binBaseY + 0.65, binR - 0.02], [x, binBaseY + 0.65, binR + 0.36], 0.048, C.steelDark);
    asm.rod([x, binBaseY + 0.65, binR + 0.36], [x, binBaseY + 0.14, binR + 0.36], 0.042, C.steel);
    // Manual valve wheel on pipe
    asm.torus(C.yellow, x + 0.06, binBaseY + 0.42, binR + 0.36, 0.055, 0.011, [0, Math.PI / 2, 0]);
    // Pressure relief hatch on conical roof
    asm.cyl(C.steelDark, x + 0.22, binTopY + 0.48, 0.20, 0.06, 0.06, 0.18);
  }

  // Horizontal discharge manifold header connecting all 4 bins
  asm.rod([binXs[0] - 0.15, binBaseY + 0.18, binR + 0.36], [binXs[3] + 0.25, binBaseY + 0.18, binR + 0.36], 0.055, C.steelDark);

  // Top steel catwalk bridge spanning all 4 bins + head house
  const walkY = binTopY + 0.72;
  const walkX0 = -2.75;
  const walkX1 = 2.38;
  const walkLen = walkX1 - walkX0;
  const walkMid = (walkX0 + walkX1) * 0.5;
  asm.box(C.steelDark, walkMid, walkY, 0, walkLen, 0.055, 0.54);
  for (const x of binXs) {
    for (const side of [-0.22, 0.22]) {
      asm.beam([x, binTopY + 0.38, side], [x, walkY, side], 0.04, 0.04, C.steelDark);
    }
  }
  // Thin catwalk safety handrails + stanchions
  for (const side of [-0.25, 0.25]) {
    asm.rod([walkX0, walkY + 0.24, side], [walkX1, walkY + 0.24, side], 0.011, C.yellow);
    asm.rod([walkX0, walkY + 0.12, side], [walkX1, walkY + 0.12, side], 0.008, C.yellow);
    for (let x = walkX0; x <= walkX1 + 0.01; x += 0.57) {
      asm.rod([x, walkY + 0.02, side], [x, walkY + 0.25, side], 0.010, C.steelDark);
    }
  }
  // Overhead auger / pneumatic feed duct running above catwalk
  asm.box(C.steel, walkMid + 0.12, walkY + 0.14, -0.06, walkLen - 0.3, 0.14, 0.16);
  for (const x of binXs) {
    asm.rod([x, walkY + 0.08, -0.06], [x, binTopY + 0.62, 0], 0.05, C.steelDark);
  }

  // Head house elevator tower on left (-X)
  const hx = -2.55;
  asm.box(C.charcoal, hx, 3.85, 0, 0.96, 1.38, 1.06);
  asm.box(C.teal, hx, 4.56, 0, 1.04, 0.12, 1.14);
  asm.rod([hx, 4.62, 0], [hx, 5.10, 0], 0.018, C.steel);
  // Caged vertical access ladder climbing up front-left side of head house
  const lx = hx + 0.08;
  const lz = 0.62;
  for (const ox of [-0.14, 0.14]) {
    asm.rod([lx + ox, 0.52, lz], [lx + ox, 4.15, lz], 0.012, C.steelDark);
  }
  for (let ly = 0.72; ly <= 4.10; ly += 0.22) {
    asm.rod([lx - 0.14, ly, lz], [lx + 0.14, ly, lz], 0.008, C.steel);
  }
  // Safety cage hoops above y = 1.6
  for (let cy = 1.75; cy <= 3.95; cy += 0.55) {
    asm.torus(C.yellow, lx, cy, lz + 0.12, 0.18, 0.012, [Math.PI / 2, 0, 0]);
  }

  // Overhead inclined conveyor chute coming down from rear side
  asm.beam([-2.55, 3.85, -0.45], [-2.55, 0.65, -1.65], 0.34, 0.24, C.steelDark);
  asm.beam([-2.55, 3.98, -0.45], [-2.55, 0.78, -1.65], 0.22, 0.09, C.steel);
  // Conveyor ground support legs
  for (const ox of [-0.14, 0.14]) {
    asm.rod([-2.55 + ox, 0.0, -1.52], [-2.55 + ox, 0.92, -1.52], 0.025, C.charcoal);
  }

  // Yellow safety bollards guarding concrete plinth corners
  for (const [bx, bz] of [[-2.95, 1.04], [2.95, 1.04], [-2.95, -1.04], [2.95, -1.04], [0.22, 1.04]]) {
    asm.cyl(C.yellow, bx, 0.28 + 0.22, bz, 0.048, 0.048, 0.44);
    asm.cyl(C.charcoal, bx, 0.28 + 0.03, bz, 0.068, 0.068, 0.06);
  }

  const siloMesh = new THREE.Mesh(asm.finish(), siloMat);
  siloMesh.castShadow = true;
  siloMesh.receiveShadow = true;
  group.add(siloMesh);

  // Corrugated steel cladding sleeve on head house
  const hhAsm = createAssembly(true);
  hhAsm.box(0xd9dee2, hx, 2.15, 0, 0.90, 3.25, 0.96);
  const hhMesh = new THREE.Mesh(hhAsm.finish(), headHouseMat);
  hhMesh.castShadow = true;
  hhMesh.receiveShadow = true;
  group.add(hhMesh);

  // Animated spinning roof dust vents (4 turbines on silo peaks!)
  const ventGeoParts = [];
  for (let i = 0; i < 6; i++) {
    const g = normalizeForMerge(UNIT_BOX, C.steel);
    g.scale(0.014, 0.08, 0.08);
    g.translate(0.065, 0.04, 0);
    g.rotateY((i / 6) * Math.PI * 2);
    ventGeoParts.push(g);
  }
  const capG = normalizeForMerge(UNIT_CYL_LOW, C.steelDark);
  capG.scale(0.08, 0.018, 0.08);
  capG.translate(0, 0.09, 0);
  ventGeoParts.push(capG);
  const ventGeo = mergeGeometries(ventGeoParts, false);
  ventGeoParts.forEach((p) => p.dispose());

  const vents = binXs.map((x) => {
    const m = new THREE.Mesh(ventGeo, siloMat);
    m.position.set(x, binTopY + 0.67, 0);
    group.add(m);
    return m;
  });

  // Aviation warning beacon + head house worklamp
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), beaconMat);
  beacon.position.set(hx, 5.14, 0);
  group.add(beacon);

  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.10, 0.04), lampMat);
  lamp.position.set(hx, 3.92, 0.545);
  group.add(lamp);

  function update(t, _dt, updateOpts = {}) {
    const playing = updateOpts.playing !== false;
    const speed = updateOpts.speed ?? 1;
    const timeOfDay = updateOpts.timeOfDay || 'day';
    const dusk = timeOfDay === 'blue' ? 1 : timeOfDay === 'golden' ? 0.55 : 0;
    const sec = playing ? (t ?? 0) * speed : (t ?? 0);

    for (let i = 0; i < vents.length; i++) {
      vents[i].rotation.y = sec * (1.4 + i * 0.18);
    }
    const pulse = Math.pow(Math.max(0, Math.sin(sec * 2.5)), 4);
    beaconMat.emissiveIntensity = 0.9 + dusk * 1.4 + pulse * 3.0;
    lampMat.emissiveIntensity = 0.25 + dusk * 2.8;
  }

  const animations = [
    { id: 'conveyor-pulse', label: 'Active Silos', description: 'Rotating roof dust extractors, pulsing head-house aviation beacon, and dusk worklights.' },
  ];

  const meta = {
    id: 'silos',
    name: 'Bulk Cargo Silo Cluster',
    category: 'Cranes & Shore',
    description: 'Rejigged 4-bin coastal bulk cargo silo battery replacing the plain white cylinders on the left of harbor-0.webp.',
    fixes: [
      'Replaced bare smooth cylinders with ribbed bolted seam rings & vertical stiffeners',
      'Added conical hopper roofs with spinning dust extractor turbines & relief vents',
      'Added top steel catwalk bridge with yellow handrails & overhead auger feed duct',
      'Built corrugated head house tower with caged vertical ladder, inclined conveyor chute & aviation beacon',
      'Added side discharge pipe manifold with valve wheels, concrete plinth & corner safety bollards',
    ],
    perfNotes: 'Merged plinth, silo battery, and head house into 3 primary draw calls + 4 tiny vent rotors (~9 draw calls total).',
    cameraOffset: [6.4, 3.8, 6.2],
    targetOffset: [-0.2, 2.0, 0],
    originalTris: 960,
    originalCalls: 5,
  };

  return { group, update, animations, meta };
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. CORRUGATED PORT TRANSIT WAREHOUSE
// ─────────────────────────────────────────────────────────────────────────────
export function buildWarehouse() {
  const group = new THREE.Group();
  group.name = 'TransitWarehouseV2';

  const corrTex = createCorrugatedTextures();
  const concreteTex = createConcreteTextures('quay');
  const metalTex = createMetalTextures('painted');

  const wallMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: corrTex.map,
    normalMap: corrTex.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.62,
    metalness: 0.34,
  });

  const trimMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.48,
    metalness: 0.42,
    roughnessMap: metalTex.roughnessMap,
    envMapIntensity: 0.88,
  });

  const concreteMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: concreteTex.map,
    roughnessMap: concreteTex.roughnessMap,
    roughness: 0.88,
    metalness: 0.04,
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x203c54,
    emissive: 0xffc67d,
    emissiveIntensity: 0.12,
    roughness: 0.15,
    metalness: 0.52,
    envMapIntensity: 1.3,
  });

  const dockLightMat = new THREE.MeshStandardMaterial({
    color: 0xfff0d4,
    emissive: 0xffd28c,
    emissiveIntensity: 0.3,
    roughness: 0.2,
  });

  // Foundation apron slab at y = 0
  const baseAsm = createAssembly(true);
  baseAsm.box(0xcfd4d8, 0, 0.07, 0.35, 11.4, 0.14, 6.9);
  baseAsm.box(0xbbc2c9, -0.8, 0.20, -0.1, 8.8, 0.14, 4.9);
  const baseMesh = new THREE.Mesh(baseAsm.finish(), concreteMat);
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // Corrugated main shed body + gable end walls + pitched roof panels + roller shutter doors
  const shedX = -0.9;
  const shedW = 8.4;
  const shedD = 4.6;
  const wallH = 2.35;
  const ridgeH = 3.12;
  const wallBaseY = 0.27;

  const wallAsm = createAssembly(true);
  // Main warehouse volume (recessed slightly so gable eaves overhang cleanly)
  wallAsm.box(0x7c93a8, shedX, wallBaseY + wallH * 0.5, -0.1, shedW, wallH, shedD);
  // Pitched corrugated roof slopes (two crisp angled slabs meeting at ridge)
  const slopeHalfD = Math.hypot(shedD * 0.5 + 0.36, ridgeH - wallH);
  const slopeAng = Math.atan2(ridgeH - wallH, shedD * 0.5 + 0.36);
  const midSlopeY = wallBaseY + wallH + (ridgeH - wallH) * 0.5 + 0.03;
  wallAsm.box(0x4b6275, shedX, midSlopeY, -0.1 + (shedD * 0.5 + 0.36) * 0.5, shedW + 0.45, 0.10, slopeHalfD, [slopeAng, 0, 0]);
  wallAsm.box(0x4b6275, shedX, midSlopeY, -0.1 - (shedD * 0.5 + 0.36) * 0.5, shedW + 0.45, 0.10, slopeHalfD, [-slopeAng, 0, 0]);

  // Gable triangular fill plates at left & right ends
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-shedD * 0.5, 0);
  gableShape.lineTo(shedD * 0.5, 0);
  gableShape.lineTo(0, ridgeH - wallH);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.12, bevelEnabled: false });
  gableGeo.rotateY(Math.PI / 2);
  wallAsm.add(gableGeo, 0x72889c, [shedX - shedW * 0.5, wallBaseY + wallH, -0.1], [1, 1, 1]);
  wallAsm.add(gableGeo, 0x72889c, [shedX + shedW * 0.5 - 0.12, wallBaseY + wallH, -0.1], [1, 1, 1]);
  gableGeo.dispose();

  // Recessed roller shutter doors along front loading dock (+Z) at varied open heights
  const bayXs = [-3.9, -1.9, 0.1, 2.1];
  const openFracs = [0.22, 0.85, 0.0, 0.58];
  const doorZ = -0.1 + shedD * 0.5;
  for (let i = 0; i < bayXs.length; i++) {
    const bx = bayXs[i];
    const openH = 1.48 * (1 - openFracs[i]);
    if (openH > 0.08) {
      wallAsm.box(0xd7d6cf, bx, wallBaseY + 1.48 - openH * 0.5, doorZ + 0.015, 1.24, openH, 0.04);
    }
  }
  const wallMesh = new THREE.Mesh(wallAsm.finish(), wallMat);
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  group.add(wallMesh);

  // Structural trim: ridge vent, gutters, downpipes, overhanging loading canopy, dock bumpers, office annex, crates
  const trimAsm = createAssembly(true);
  // Ridge cap & continuous louver ventilator spine
  trimAsm.box(C.charcoal, shedX, wallBaseY + ridgeH + 0.07, -0.1, shedW + 0.48, 0.10, 0.28);
  trimAsm.box(C.steel, shedX, wallBaseY + ridgeH + 0.22, -0.1, shedW - 1.4, 0.22, 0.44);
  trimAsm.box(C.charcoal, shedX, wallBaseY + ridgeH + 0.36, -0.1, shedW - 1.2, 0.06, 0.58);
  // Gutters & vertical downpipes
  for (const side of [-1, 1]) {
    const gz = -0.1 + side * (shedD * 0.5 + 0.34);
    trimAsm.box(C.steelDark, shedX, wallBaseY + wallH - 0.04, gz, shedW + 0.45, 0.09, 0.11);
    for (const dx of [shedX - shedW * 0.5 + 0.25, shedX + shedW * 0.5 - 0.25]) {
      trimAsm.rod([dx, 0.14, gz - side * 0.12], [dx, wallBaseY + wallH - 0.04, gz - side * 0.12], 0.036, C.steelDark);
    }
  }

  // Dark loading bay frames, interior dark recess, yellow rubber dock bumpers & steel bollards
  for (let i = 0; i < bayXs.length; i++) {
    const bx = bayXs[i];
    // Dark recessed interior plane
    trimAsm.box(0x101822, bx, wallBaseY + 0.74, doorZ + 0.002, 1.28, 1.48, 0.03);
    // Steel jambs & header
    trimAsm.box(C.teal, bx, wallBaseY + 1.52, doorZ + 0.05, 1.42, 0.12, 0.10);
    for (const s of [-0.66, 0.66]) {
      trimAsm.box(C.steelDark, bx + s, wallBaseY + 0.74, doorZ + 0.05, 0.10, 1.50, 0.10);
      trimAsm.box(C.yellow, bx + s, wallBaseY + 0.14, doorZ + 0.11, 0.14, 0.24, 0.09);
      trimAsm.cyl(C.yellow, bx + s * 1.15, 0.14 + 0.24, doorZ + 0.48, 0.042, 0.042, 0.48);
    }
  }

  // Overhanging steel loading canopy with angled support brackets
  const canopyZ = doorZ + 0.72;
  trimAsm.box(C.teal, shedX, wallBaseY + 1.94, canopyZ, shedW + 0.15, 0.10, 1.38);
  trimAsm.box(C.cream, shedX, wallBaseY + 1.99, canopyZ + 0.68, shedW + 0.16, 0.09, 0.05);
  for (const cx of [-4.8, -2.9, -0.9, 1.1, 3.1]) {
    trimAsm.rod([cx, wallBaseY + 1.88, canopyZ + 0.56], [cx, 0.14, canopyZ + 0.56], 0.042, C.steelDark);
    trimAsm.beam([cx, wallBaseY + 1.38, doorZ + 0.06], [cx, wallBaseY + 1.88, canopyZ + 0.50], 0.04, 0.04, C.steelDark);
  }

  // Side two-story glazed office annex (+X side)
  const ox = 4.15;
  const oz = 0.65;
  trimAsm.box(C.cream, ox, 0.14 + 1.05, oz, 1.85, 2.10, 2.75);
  trimAsm.box(C.teal, ox, 0.14 + 2.14, oz, 1.98, 0.14, 2.90);
  trimAsm.box(C.blue, ox, 0.14 + 0.30, oz, 1.89, 0.60, 2.79);
  // Window mullions on front face
  for (const wy of [1.05, 1.72]) {
    for (let mx = ox - 0.66; mx <= ox + 0.67; mx += 0.44) {
      trimAsm.box(C.charcoal, mx, wy, oz + 1.39, 0.032, 0.46, 0.04);
    }
  }
  // Small concrete entry canopy & AC condensers on roof
  trimAsm.box(C.steelDark, ox, 0.86, oz + 1.62, 0.92, 0.06, 0.52);
  trimAsm.box(C.steel, ox - 0.32, 2.40, oz - 0.35, 0.44, 0.24, 0.36);
  trimAsm.box(C.steel, ox + 0.34, 2.40, oz - 0.35, 0.44, 0.24, 0.36);

  // Staged wooden cargo crates & pallets on apron
  for (const [px, pz, w, h, d] of [
    [-4.35, 2.95, 0.58, 0.46, 0.52],
    [-3.68, 3.05, 0.46, 0.38, 0.44],
    [-4.02, 2.98, 0.38, 0.32, 0.36],
  ]) {
    const py = px === -4.02 ? 0.14 + 0.46 : 0.14;
    trimAsm.box(C.woodDark, px, py + 0.035, pz, w + 0.06, 0.07, d + 0.06);
    trimAsm.box(C.wood, px, py + 0.07 + h * 0.5, pz, w, h, d);
  }

  const trimMesh = new THREE.Mesh(trimAsm.finish(), trimMat);
  trimMesh.castShadow = true;
  trimMesh.receiveShadow = true;
  group.add(trimMesh);

  // Annex recessed glass panes (single merged mesh)
  const glassAsm = createAssembly(false);
  glassAsm.box(undefined, ox, 1.05, oz + 1.385, 1.34, 0.44, 0.025);
  glassAsm.box(undefined, ox, 1.72, oz + 1.385, 1.34, 0.44, 0.025);
  glassAsm.box(undefined, ox + 0.935, 1.72, oz, 0.025, 0.44, 1.75);
  const glassMesh = new THREE.Mesh(glassAsm.finish(), glassMat);
  group.add(glassMesh);

  // Under-canopy dock lights (single merged emissive mesh)
  const lightAsm = createAssembly(false);
  for (const bx of bayXs) {
    lightAsm.box(undefined, bx, wallBaseY + 1.88, canopyZ + 0.05, 0.44, 0.04, 0.14);
  }
  const lightMesh = new THREE.Mesh(lightAsm.finish(), dockLightMat);
  group.add(lightMesh);

  // Crisp fascia signboard
  const signTex = createSignCanvasTex('FORMCEPT TERMINAL', 'BERTH 04  ·  TRANSIT SHED A');
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 0.72),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.54, metalness: 0.12 })
  );
  signMesh.position.set(shedX, wallBaseY + 2.38, canopyZ + 0.71);
  group.add(signMesh);

  // 3 spinning roof exhaust turbine ventilators
  const rotorParts = [];
  for (let i = 0; i < 8; i++) {
    const g = normalizeForMerge(UNIT_BOX, C.steel);
    g.scale(0.018, 0.16, 0.12);
    g.translate(0.11, 0.10, 0);
    g.rotateY((i / 8) * Math.PI * 2);
    rotorParts.push(g);
  }
  const rCap = normalizeForMerge(UNIT_CYL_LOW, C.steelDark);
  rCap.scale(0.13, 0.03, 0.13);
  rCap.translate(0, 0.19, 0);
  rotorParts.push(rCap);
  const rotorGeo = mergeGeometries(rotorParts, false);
  rotorParts.forEach((p) => p.dispose());

  const turbines = [-3.3, -0.9, 1.5].map((tx) => {
    const m = new THREE.Mesh(rotorGeo, trimMat);
    m.position.set(tx, wallBaseY + ridgeH + 0.39, -0.1);
    group.add(m);
    return m;
  });

  function update(t, _dt, updateOpts = {}) {
    const playing = updateOpts.playing !== false;
    const speed = updateOpts.speed ?? 1;
    const timeOfDay = updateOpts.timeOfDay || 'day';
    const dusk = timeOfDay === 'blue' ? 1 : timeOfDay === 'golden' ? 0.55 : 0;
    const sec = playing ? (t ?? 0) * speed : (t ?? 0);

    for (let i = 0; i < turbines.length; i++) {
      turbines[i].rotation.y = sec * (2.1 + i * 0.35);
    }
    dockLightMat.emissiveIntensity = 0.25 + dusk * 3.0;
    glassMat.emissiveIntensity = 0.05 + dusk * 1.15;
  }

  const animations = [
    { id: 'active-dock', label: 'Active Dock', description: 'Spinning roof exhaust turbines and glowing loading canopy/office windows at golden & blue hour.' },
  ];

  const meta = {
    id: 'warehouse',
    name: 'Transit Warehouse Shed',
    category: 'Cranes & Shore',
    description: 'Rejigged corrugated port transit shed replacing the flat grey boxes behind the container yard.',
    fixes: [
      'Upgraded from flat box to pitched corrugated gable roof with gutters, downpipes & ridge ventilator',
      'Added 3 spinning roof exhaust turbine ventilators & steel overhanging loading canopy',
      'Recessed 4 roller shutter bays at varied open heights with yellow rubber dock bumpers & bollards',
      'Added two-story glazed office annex with mullions, AC units & warm dusk interior glow',
      'Added crisp fascia signboard & staged wooden cargo crates/pallets on concrete apron',
    ],
    perfNotes: 'Merged foundation, corrugated shell, structural trim, glass, lights & sign (~9 draw calls total).',
    cameraOffset: [8.8, 4.4, 9.2],
    targetOffset: [0, 1.5, 0.2],
    originalTris: 512,
    originalCalls: 5,
  };

  return { group, update, animations, meta };
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. QUAY SLAB & FITTINGS INSPECTION SHEET
// ─────────────────────────────────────────────────────────────────────────────
export function buildQuayFittings() {
  const group = new THREE.Group();
  group.name = 'QuayFittingsV2';

  const concreteTex = createConcreteTextures('quay');
  const markTex = createMarkingTextures();
  const metalTex = createMetalTextures('painted');

  const slabMat = new THREE.MeshStandardMaterial({
    map: concreteTex.map,
    normalMap: concreteTex.normalMap,
    normalScale: new THREE.Vector2(0.4, 0.4),
    roughnessMap: concreteTex.roughnessMap,
    color: 0xd0d6db,
    roughness: 0.88,
    metalness: 0.05,
  });

  const markMat = new THREE.MeshStandardMaterial({
    map: markTex.quayMap,
    normalMap: concreteTex.normalMap,
    normalScale: new THREE.Vector2(0.28, 0.28),
    roughnessMap: concreteTex.roughnessMap,
    roughness: 0.86,
    metalness: 0.06,
  });

  const propMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.50,
    metalness: 0.40,
    roughnessMap: metalTex.roughnessMap,
    bumpMap: metalTex.bumpMap,
    bumpScale: 0.008,
    envMapIntensity: 0.9,
  });

  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xfff3dc,
    emissive: 0xffe0ad,
    emissiveIntensity: 0.4,
    roughness: 0.2,
  });

  // Painted concrete apron slab (base at y = 0, top at y = 0.22)
  const deckY = 0.22;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(7.8, deckY, 3.6), slabMat);
  slab.position.set(0, deckY * 0.5, 0);
  slab.receiveShadow = true;
  slab.castShadow = true;
  group.add(slab);

  // Crisp painted apron marking deck covering top of quay slab
  const decal = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 3.6), markMat);
  decal.rotation.x = -Math.PI / 2;
  decal.position.set(0, deckY + 0.002, 0);
  decal.receiveShadow = true;
  group.add(decal);

  const asm = createAssembly(true);

  // Coping edge band + yellow hazard curb along seaward edge (+Z)
  asm.box(C.steelDark, 0, deckY * 0.5, 1.82, 7.8, deckY, 0.08);
  asm.box(C.yellow, 0, deckY + 0.012, 1.72, 7.8, 0.024, 0.14);

  // 1) Cast-iron double-bitt T-head mooring bollard
  const bolX = -2.85;
  const bolZ = 1.25;
  asm.box(C.iron, bolX, deckY + 0.035, bolZ, 0.58, 0.07, 0.34);
  for (const ox of [-0.15, 0.15]) {
    asm.cyl(C.charcoal, bolX + ox, deckY + 0.18, bolZ, 0.095, 0.075, 0.24);
    asm.cyl(C.iron, bolX + ox, deckY + 0.30, bolZ, 0.135, 0.095, 0.055);
  }
  asm.box(C.iron, bolX, deckY + 0.21, bolZ, 0.32, 0.055, 0.075);

  // 2) Coiled mooring hawser next to bollard
  for (let i = 0; i < 3; i++) {
    asm.torus(C.cream, bolX + 0.72, deckY + 0.032 + i * 0.044, bolZ - 0.12, 0.18 - i * 0.028, 0.024, [Math.PI / 2, 0, 0]);
  }

  // 3) Suspended panel fender with chain ties hanging over quay face (+Z)
  const fx = -0.95;
  asm.box(C.rubber, fx, deckY - 0.14, 1.94, 0.72, 0.50, 0.16);
  asm.box(C.steelDark, fx, deckY - 0.14, 2.04, 0.88, 0.58, 0.05);
  for (let r = -2; r <= 2; r++) {
    asm.box(C.rubber, fx + r * 0.16, deckY - 0.14, 2.09, 0.11, 0.48, 0.045);
  }
  for (const s of [-1, 1]) {
    asm.box(C.yellow, fx + s * 0.36, deckY + 0.14, 1.98, 0.10, 0.06, 0.12);
    asm.rod([fx + s * 0.36, deckY + 0.14, 1.96], [fx + s * 0.48, deckY + 0.03, 1.72], 0.014, C.steel);
  }

  // 4) Pneumatic Yokohama fender + D-rubber bumper pad
  const px = 0.55;
  asm.cyl(C.rubber, px, deckY + 0.24, 1.25, 0.24, 0.24, 0.68, [0, 0, Math.PI / 2]);
  for (const sx of [-0.26, 0, 0.26]) {
    asm.torus(C.steel, px + sx, deckY + 0.24, 1.25, 0.248, 0.015, [0, Math.PI / 2, 0]);
  }
  asm.box(C.rubber, 1.55, deckY + 0.11, 1.72, 0.52, 0.22, 0.22);

  // 5) Lifebuoy post & bright orange-white rescue ring
  const lbx = 2.45;
  const lbz = 1.25;
  asm.cyl(C.steelDark, lbx, deckY + 0.55, lbz, 0.032, 0.032, 1.10);
  asm.box(C.cream, lbx, deckY + 0.92, lbz, 0.44, 0.48, 0.10);
  asm.torus(C.orange, lbx, deckY + 0.92, lbz + 0.09, 0.155, 0.038);
  asm.box(C.yellow, lbx, deckY + 0.16, lbz, 0.14, 0.32, 0.14);

  // 6) Quay edge marker bollard lamp & tidal wall mooring ladder
  asm.cyl(C.charcoal, 3.25, deckY + 0.22, 1.52, 0.075, 0.085, 0.44);
  for (const ox of [-0.14, 0.14]) {
    asm.rod([0.0 + ox, 0.0, 1.88], [0.0 + ox, deckY + 0.28, 1.88], 0.018, C.yellow);
  }
  for (let ry = 0.06; ry <= deckY + 0.18; ry += 0.12) {
    asm.rod([-0.14, ry, 1.88], [0.14, ry, 1.88], 0.012, C.yellow);
  }

  // 7) Recessed crane rail segment + steel crane rail bumper stop
  const railZ = -0.68;
  asm.box(C.charcoal, 0, deckY + 0.015, railZ, 7.6, 0.03, 0.16);
  asm.box(C.steel, 0, deckY + 0.04, railZ, 7.6, 0.03, 0.08);
  // Heavy rail bumper stop
  asm.box(C.yellow, -2.55, deckY + 0.18, railZ, 0.34, 0.30, 0.26);
  asm.beam([-2.85, deckY + 0.04, railZ], [-2.55, deckY + 0.30, railZ], 0.08, 0.18, C.charcoal);
  asm.box(C.rubber, -2.36, deckY + 0.21, railZ, 0.08, 0.18, 0.18);

  // 8) High-mast LED floodlight tower (center-rear)
  const mx = -0.35;
  const mz = -1.25;
  asm.box(C.concreteDark, mx, deckY + 0.14, mz, 0.46, 0.28, 0.46);
  asm.cyl(C.steel, mx, deckY + 2.05, mz, 0.042, 0.095, 3.85);
  asm.box(C.steelDark, mx, deckY + 3.98, mz, 1.18, 0.09, 0.11);
  for (const dx of [-0.42, 0, 0.42]) {
    asm.box(C.charcoal, mx + dx, deckY + 3.92, mz + 0.08, 0.26, 0.12, 0.22, [0.42, 0, 0]);
  }

  // 9) Wooden pallets & cargo crates
  for (const [cx, cz, w, h, d] of [
    [1.65, -0.35, 0.68, 0.52, 0.56],
    [2.42, -0.32, 0.52, 0.42, 0.48],
    [2.02, -0.34, 0.44, 0.36, 0.40],
  ]) {
    const cy = cx === 2.02 ? deckY + 0.52 : deckY;
    asm.box(C.woodDark, cx, cy + 0.04, cz, w + 0.06, 0.08, d + 0.06);
    asm.box(C.wood, cx, cy + 0.08 + h * 0.5, cz, w, h, d);
  }

  // 10) Security barrier gate arm
  asm.box(C.blue, -1.6, deckY + 0.26, -1.25, 0.18, 0.52, 0.18);
  for (let i = 0; i < 6; i++) {
    asm.box(i % 2 === 0 ? C.cream : C.red, -1.45 + i * 0.24, deckY + 0.42, -1.25, 0.24, 0.055, 0.045);
  }

  const propMesh = new THREE.Mesh(asm.finish(), propMat);
  propMesh.castShadow = true;
  propMesh.receiveShadow = true;
  group.add(propMesh);

  // Berth marker sign
  const signTex = createSignCanvasTex('BERTH 04', 'DEPTH 14.5 M  ·  MAX LOA 220 M', '#1f5560');
  const signPost = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.85, 0.06), propMat);
  signPost.position.set(2.95, deckY + 0.42, -1.25);
  const signBoard = new THREE.Mesh(
    new THREE.BoxGeometry(1.38, 0.38, 0.045),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.52 })
  );
  signBoard.position.set(2.95, deckY + 0.88, -1.25);
  group.add(signPost, signBoard);

  // Glowing LED lenses on floodlight mast + bollard marker lamp
  const lightAsm = createAssembly(false);
  for (const dx of [-0.42, 0, 0.42]) {
    lightAsm.box(undefined, mx + dx, deckY + 3.86, mz + 0.14, 0.21, 0.03, 0.16, [0.42, 0, 0]);
  }
  lightAsm.cyl(undefined, 3.25, deckY + 0.46, 1.52, 0.06, 0.06, 0.09);
  const lightMesh = new THREE.Mesh(lightAsm.finish(), lampMat);
  group.add(lightMesh);

  function update(t, _dt, updateOpts = {}) {
    const timeOfDay = updateOpts.timeOfDay || 'day';
    const dusk = timeOfDay === 'blue' ? 1 : timeOfDay === 'golden' ? 0.55 : 0;
    const pulse = 0.94 + 0.06 * Math.sin((t ?? 0) * 1.6);
    lampMat.emissiveIntensity = (0.35 + dusk * 3.4) * pulse;
  }

  const animations = [
    { id: 'dusk-lights', label: 'Quay Lights', description: 'High-mast LED floodlights and bollard marker lamp illuminate at golden & blue hour.' },
  ];

  const meta = {
    id: 'quay-fittings',
    name: 'Quay Slab & Fittings',
    category: 'Cranes & Shore',
    description: 'Inspection sheet of every quayside prop from terminal.js, quayFittings.js & dockLife.js on a marked concrete apron slab.',
    fixes: [
      'Built detailed cast-iron double-bitt T-head bollards & coiled mooring hawser',
      'Added suspended panel fender with steel chains, pneumatic Yokohama fender & D-rubber pad',
      'Added lifebuoy rescue station, high-mast LED floodlight tower & quay edge bollard lamp',
      'Added crane rail bumper stop, berth marker sign, security barrier, mooring ladder & cargo crates',
      'Applied procedural concrete PBR maps & crisp painted quay markings decal',
    ],
    perfNotes: 'All static quay hardware merged into 1 vertex-color PBR mesh (~7 draw calls total including slab, markings, sign & LEDs).',
    cameraOffset: [5.4, 3.3, 6.2],
    targetOffset: [0, 0.95, 0.2],
    originalTris: 2800,
    originalCalls: 14,
  };

  return { group, update, animations, meta };
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. PORT VEHICLES, CONTROL TOWER & DOCK LIFE
// ─────────────────────────────────────────────────────────────────────────────
function buildTractorRig(bodyMat, glassMat, lampMat) {
  const rig = new THREE.Group();
  const asm = createAssembly(true);
  // Skeletal trailer chassis + landing gear
  for (const z of [-0.16, 0.16]) {
    asm.box(C.charcoal, -0.32, 0.165, z, 1.38, 0.045, 0.045);
  }
  asm.box(C.yellow, -0.98, 0.17, 0, 0.08, 0.075, 0.42);
  asm.box(C.yellow, 0.32, 0.17, 0, 0.08, 0.075, 0.42);
  for (const z of [-0.15, 0.15]) {
    asm.box(C.steelDark, -0.05, 0.10, z, 0.045, 0.12, 0.045);
  }
  // Tractor cab (chassis deck, stepped hood, rounded cab, roof visor, mudguards, mirrors)
  asm.box(C.charcoal, 0.46, 0.15, 0, 0.56, 0.07, 0.38);
  asm.box(C.teal, 0.52, 0.27, 0, 0.34, 0.21, 0.36);
  asm.box(C.teal, 0.72, 0.21, 0, 0.14, 0.12, 0.30);
  asm.box(C.cream, 0.50, 0.485, 0, 0.32, 0.065, 0.37);
  asm.box(C.yellow, 0.78, 0.155, 0, 0.05, 0.075, 0.37);
  asm.box(C.amber, 0.50, 0.54, 0, 0.06, 0.05, 0.06);
  // Front grill bars & cab side mirrors
  asm.box(C.charcoal, 0.79, 0.22, 0, 0.015, 0.09, 0.22);
  for (const sz of [-0.21, 0.21]) {
    asm.box(C.charcoal, 0.62, 0.36, sz, 0.03, 0.075, 0.035);
    asm.rod([0.62, 0.36, sz * 0.85], [0.62, 0.36, sz], 0.006, C.steelDark);
    // Mudguard fenders over rear drive tires
    asm.box(C.charcoal, 0.18, 0.21, sz * 0.90, 0.24, 0.035, 0.095);
  }
  // Corner window mullions
  for (const mx of [0.36, 0.65]) for (const mz of [-0.18, 0.18]) {
    asm.box(C.charcoal, mx, 0.38, mz, 0.018, 0.16, 0.018);
  }
  // Exhaust stack behind cab
  asm.rod([0.32, 0.24, -0.19], [0.32, 0.58, -0.19], 0.020, C.steel);
  // Wheels with silver hubs
  for (const x of [-0.84, -0.60, 0.18, 0.56]) {
    for (const z of [-0.195, 0.195]) {
      asm.cyl(C.rubber, x, 0.105, z, 0.105, 0.105, 0.08, [Math.PI / 2, 0, 0]);
      asm.cyl(C.steel, x, 0.105, z + Math.sign(z) * 0.042, 0.052, 0.052, 0.02, [Math.PI / 2, 0, 0]);
      asm.cyl(C.charcoal, x, 0.105, z + Math.sign(z) * 0.054, 0.020, 0.020, 0.012, [Math.PI / 2, 0, 0]);
    }
  }
  // Corrugated container carried on chassis with corner castings
  asm.box(0x1f5aa6, -0.34, 0.46, 0, 1.32, 0.52, 0.56);
  for (let i = -5; i <= 5; i++) {
    asm.box(0x174480, -0.34 + i * 0.11, 0.46, 0.285, 0.032, 0.46, 0.014);
    asm.box(0x174480, -0.34 + i * 0.11, 0.46, -0.285, 0.032, 0.46, 0.014);
  }
  for (const sx of [-0.99, 0.31]) for (const sy of [0.21, 0.71]) for (const sz of [-0.275, 0.275]) {
    asm.box(C.steel, sx, sy, sz, 0.045, 0.045, 0.045);
  }
  const mesh = new THREE.Mesh(asm.finish(), bodyMat);
  mesh.castShadow = true;
  rig.add(mesh);

  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.125, 0.366), glassMat);
  glass.position.set(0.51, 0.385, 0);
  rig.add(glass);

  const lamps = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.045, 0.26), lampMat);
  lamps.position.set(0.79, 0.225, 0);
  rig.add(lamps);

  return rig;
}

function buildReachStacker(bodyMat, glassMat) {
  const root = new THREE.Group();
  const asm = createAssembly(true);
  // Stepped heavy chassis + chamfered counterweight + side steps
  asm.box(C.orange, 0.06, 0.27, 0, 1.12, 0.28, 0.58);
  asm.box(C.charcoal, -0.44, 0.31, 0, 0.40, 0.34, 0.62);
  asm.box(C.yellow, -0.63, 0.22, 0, 0.06, 0.12, 0.62);
  // Wheel arches / mudguards
  for (const z of [-0.34, 0.34]) {
    asm.box(C.charcoal, 0.42, 0.40, z, 0.38, 0.04, 0.18);
    asm.box(C.charcoal, -0.42, 0.32, z * 0.90, 0.28, 0.035, 0.14);
    // Boarding step ladder
    asm.box(C.steel, 0.0, 0.16, Math.sign(z) * 0.32, 0.18, 0.025, 0.07);
    asm.box(C.steel, 0.0, 0.28, Math.sign(z) * 0.32, 0.18, 0.025, 0.07);
  }
  // Wide dual front drive tires & steered rear tires with yellow hubs
  for (const z of [-0.35, 0.35]) {
    asm.cyl(C.rubber, 0.42, 0.19, z, 0.19, 0.19, 0.16, [Math.PI / 2, 0, 0]);
    asm.cyl(C.yellow, 0.42, 0.19, z + Math.sign(z) * 0.085, 0.092, 0.092, 0.03, [Math.PI / 2, 0, 0]);
    asm.cyl(C.charcoal, 0.42, 0.19, z + Math.sign(z) * 0.104, 0.036, 0.036, 0.016, [Math.PI / 2, 0, 0]);

    asm.cyl(C.rubber, -0.42, 0.145, z * 0.90, 0.145, 0.145, 0.13, [Math.PI / 2, 0, 0]);
    asm.cyl(C.yellow, -0.42, 0.145, z * 0.90 + Math.sign(z) * 0.07, 0.072, 0.072, 0.025, [Math.PI / 2, 0, 0]);
  }
  // Sleek glazed cab frame + amber beacon
  asm.box(C.charcoal, 0.12, 0.56, 0, 0.46, 0.26, 0.44);
  asm.box(C.charcoal, 0.12, 0.85, 0, 0.48, 0.05, 0.46);
  for (const mx of [-0.08, 0.33]) for (const mz of [-0.21, 0.21]) {
    asm.box(C.charcoal, mx, 0.71, mz, 0.028, 0.28, 0.028);
  }
  asm.box(C.amber, 0.02, 0.91, 0, 0.07, 0.06, 0.07);
  // Boom pivot saddle ears
  for (const sz of [-0.14, 0.14]) {
    asm.box(C.orange, -0.34, 0.49, sz, 0.20, 0.24, 0.05);
  }
  const body = new THREE.Mesh(asm.finish(), bodyMat);
  body.castShadow = true;
  root.add(body);

  const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.24, 0.43), glassMat);
  cabGlass.position.set(0.14, 0.71, 0);
  root.add(cabGlass);

  // Animated telescoping boom + hydraulic lift cylinders + spreader head
  const boomPivot = new THREE.Group();
  boomPivot.position.set(-0.34, 0.48, 0);
  root.add(boomPivot);

  const boomAsm = createAssembly(true);
  boomAsm.box(C.orange, 0.65, 0, 0, 1.38, 0.18, 0.20);
  boomAsm.box(C.charcoal, 1.25, 0, 0, 0.46, 0.135, 0.155);
  // Hydraulic lift rams flanking boom underside
  for (const sz of [-0.13, 0.13]) {
    boomAsm.rod([0.08, -0.22, sz], [0.68, -0.05, sz], 0.026, C.charcoal);
    boomAsm.rod([0.60, -0.08, sz], [0.96, -0.04, sz], 0.014, C.steel);
  }
  const boomMesh = new THREE.Mesh(boomAsm.finish(), bodyMat);
  boomMesh.castShadow = true;
  boomPivot.add(boomMesh);

  const spreaderPivot = new THREE.Group();
  spreaderPivot.position.set(1.42, -0.05, 0);
  boomPivot.add(spreaderPivot);
  const spAsm = createAssembly(true);
  spAsm.box(C.yellow, 0, 0, 0, 0.56, 0.085, 0.88);
  spAsm.box(C.charcoal, 0, 0.06, 0, 0.26, 0.08, 0.30);
  for (const sx of [-0.24, 0.24]) for (const sz of [-0.41, 0.41]) {
    spAsm.box(C.charcoal, sx, -0.045, sz, 0.075, 0.07, 0.075);
  }
  const spMesh = new THREE.Mesh(spAsm.finish(), bodyMat);
  spMesh.castShadow = true;
  spreaderPivot.add(spMesh);

  return { root, boomPivot, spreaderPivot };
}

export function buildDockLife() {
  const group = new THREE.Group();
  group.name = 'DockLifeV2';

  const concreteTex = createConcreteTextures('quay');
  const metalTex = createMetalTextures('painted');

  const slabMat = new THREE.MeshStandardMaterial({
    map: concreteTex.map,
    roughnessMap: concreteTex.roughnessMap,
    color: 0xc9cfd4,
    roughness: 0.88,
  });

  const bodyMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.48,
    metalness: 0.34,
    roughnessMap: metalTex.roughnessMap,
    envMapIntensity: 0.9,
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x21405c,
    emissive: 0xffd08f,
    emissiveIntensity: 0.1,
    roughness: 0.14,
    metalness: 0.56,
    envMapIntensity: 1.35,
  });

  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xfff3d4,
    emissive: 0xffcf82,
    emissiveIntensity: 0.4,
    roughness: 0.2,
  });

  const beaconRedMat = new THREE.MeshStandardMaterial({
    color: 0xff6b52,
    emissive: 0xff3b1f,
    emissiveIntensity: 2.0,
    roughness: 0.2,
  });

  // Concrete yard slab resting at y = 0
  const slab = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.16, 4.6), slabMat);
  slab.position.set(0, 0.08, 0);
  slab.receiveShadow = true;
  group.add(slab);
  const gy = 0.16;

  // Static shore vehicles (forklift + service van) + upgraded Harbor Control Tower
  const staticAsm = createAssembly(true);
  // Subtle lane paint lines
  staticAsm.box(C.yellow, 0, gy + 0.005, 0.85, 8.8, 0.01, 0.06);
  staticAsm.box(C.yellow, 0, gy + 0.005, -0.75, 8.8, 0.01, 0.06);

  // Forklift parked cleanly in middle-right open apron (open ROPS cage, dual mast rails, hub rims, beacon)
  const fx = 2.15, fz = -0.30;
  for (const [dx, r] of [[-0.22, 0.095], [0.22, 0.125]]) for (const dz of [-0.19, 0.19]) {
    staticAsm.cyl(C.rubber, fx + dx, gy + r, fz + dz, r, r, 0.075, [Math.PI / 2, 0, 0]);
    staticAsm.cyl(C.yellow, fx + dx, gy + r, fz + dz + Math.sign(dz) * 0.04, r * 0.48, r * 0.48, 0.02, [Math.PI / 2, 0, 0]);
  }
  staticAsm.box(C.blue, fx, gy + 0.25, fz, 0.62, 0.20, 0.36);
  staticAsm.box(C.yellow, fx - 0.28, gy + 0.32, fz, 0.22, 0.28, 0.38);
  // Open 4-post ROPS roll cage + roof bars + driver seat + steering column + amber beacon
  staticAsm.box(C.charcoal, fx - 0.04, gy + 0.42, fz, 0.16, 0.14, 0.16);
  staticAsm.rod([fx + 0.12, gy + 0.34, fz], [fx + 0.07, gy + 0.52, fz], 0.014, C.charcoal);
  for (const px of [-0.18, 0.14]) for (const pz of [-0.15, 0.15]) {
    staticAsm.rod([fx + px, gy + 0.35, fz + pz], [fx + px, gy + 0.78, fz + pz], 0.016, C.charcoal);
  }
  staticAsm.box(C.charcoal, fx - 0.02, gy + 0.79, fz, 0.38, 0.032, 0.34);
  staticAsm.box(C.amber, fx - 0.08, gy + 0.835, fz, 0.05, 0.055, 0.05);
  // Dual mast rails, backrest carriage & tapered forks
  for (const dz of [-0.11, 0.11]) {
    staticAsm.box(C.charcoal, fx + 0.28, gy + 0.56, fz + dz, 0.065, 0.90, 0.055);
    staticAsm.box(C.steel, fx + 0.50, gy + 0.15, fz + dz, 0.42, 0.028, 0.055);
  }
  staticAsm.rod([fx + 0.26, gy + 0.22, fz], [fx + 0.26, gy + 0.85, fz], 0.022, C.steel);
  staticAsm.box(C.charcoal, fx + 0.32, gy + 0.30, fz, 0.04, 0.26, 0.32);

  // Service van parked at rear (sloped hood, windshield, side windows, roof rack, bumpers, wheel hubs)
  const vx = 0.85, vz = -1.55;
  for (const dx of [-0.32, 0.32]) for (const dz of [-0.215, 0.215]) {
    staticAsm.cyl(C.rubber, vx + dx, gy + 0.115, vz + dz, 0.115, 0.115, 0.075, [Math.PI / 2, 0, 0]);
    staticAsm.cyl(C.steel, vx + dx, gy + 0.115, vz + dz + Math.sign(dz) * 0.04, 0.055, 0.055, 0.018, [Math.PI / 2, 0, 0]);
  }
  staticAsm.box(C.cream, vx - 0.10, gy + 0.36, vz, 0.86, 0.42, 0.43);
  staticAsm.box(C.cream, vx + 0.40, gy + 0.27, vz, 0.22, 0.24, 0.42);
  staticAsm.box(C.blue, vx - 0.02, gy + 0.24, vz, 1.06, 0.075, 0.445);
  staticAsm.box(C.charcoal, vx + 0.52, gy + 0.16, vz, 0.06, 0.075, 0.45);
  staticAsm.box(C.charcoal, vx - 0.54, gy + 0.16, vz, 0.05, 0.075, 0.45);
  // Roof utility rack bars
  for (const rx of [-0.42, -0.10, 0.22]) {
    staticAsm.box(C.steelDark, vx + rx, gy + 0.59, vz, 0.03, 0.035, 0.38);
  }
  for (const rz of [-0.17, 0.17]) {
    staticAsm.box(C.steel, vx - 0.10, gy + 0.61, vz + rz, 0.72, 0.02, 0.02);
  }
  // Recessed dark windshield & front cab side windows (using dark tinted glass tone in merged mesh)
  staticAsm.box(C.glass, vx + 0.33, gy + 0.44, vz, 0.14, 0.16, 0.38, [0, 0, 0.42]);
  staticAsm.box(C.glass, vx + 0.18, gy + 0.43, vz, 0.22, 0.14, 0.442);

  // Upgraded Harbor Control Tower (replaces stacked white/blue cubes!)
  const tx = -2.95, tz = -1.35;
  staticAsm.box(C.concreteDark, tx, gy + 0.22, tz, 1.48, 0.44, 1.48);
  staticAsm.box(C.charcoal, tx, gy + 0.28, tz + 0.75, 0.28, 0.42, 0.04);
  staticAsm.box(C.blue, tx, gy + 0.62, tz, 1.24, 0.38, 1.24);
  // Tapered concrete shaft
  staticAsm.cyl(C.cream, tx, gy + 1.98, tz, 0.56, 0.68, 2.38, undefined, 8);
  // Cantilevered VTS observation cab deck + roof overhang
  staticAsm.box(C.navy, tx, gy + 3.22, tz, 1.66, 0.14, 1.66);
  staticAsm.box(C.cream, tx, gy + 3.92, tz, 1.88, 0.14, 1.88);
  // Vertical window mullions around octagonal glazed observation cab
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const mx = tx + Math.cos(a) * 0.74;
    const mz = tz + Math.sin(a) * 0.74;
    staticAsm.rod([tx + Math.cos(a) * 0.68, gy + 3.29, tz + Math.sin(a) * 0.68], [mx, gy + 3.85, mz], 0.022, C.charcoal);
  }
  // Perimeter catwalk railings around cab
  for (const s of [-0.82, 0.82]) {
    staticAsm.rod([tx - 0.82, gy + 3.48, tz + s], [tx + 0.82, gy + 3.48, tz + s], 0.012, C.steel);
    staticAsm.rod([tx + s, gy + 3.48, tz - 0.82], [tx + s, gy + 3.48, tz + 0.82], 0.012, C.steel);
  }
  // Rooftop equipment housing, white SATCOM radome + mast
  staticAsm.box(C.charcoal, tx, gy + 4.10, tz, 0.86, 0.24, 0.86);
  staticAsm.cyl(C.cream, tx + 0.28, gy + 4.30, tz + 0.22, 0.13, 0.11, 0.18, undefined, 10);
  staticAsm.cyl(C.steel, tx, gy + 4.66, tz, 0.036, 0.052, 0.96);

  const staticMesh = new THREE.Mesh(staticAsm.finish(), bodyMat);
  staticMesh.castShadow = true;
  staticMesh.receiveShadow = true;
  group.add(staticMesh);

  // Control tower observation glass & van windshield
  const towerGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.68, 0.56, 8), glassMat);
  towerGlass.position.set(tx, gy + 3.57, tz);
  group.add(towerGlass);

  // Rotating radar bar on control tower
  const radarBar = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 0.06), bodyMat);
  radarBar.position.set(tx, gy + 5.05, tz);
  group.add(radarBar);

  // Pulsing aviation beacon on control tower
  const towerBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), beaconRedMat);
  towerBeacon.position.set(tx, gy + 5.18, tz);
  group.add(towerBeacon);

  // Animated rolling terminal tractor + container
  const tractor = buildTractorRig(bodyMat, glassMat, lampMat);
  tractor.position.set(-1.0, gy, 1.45);
  group.add(tractor);

  // Animated orange-yellow reach stacker
  const stacker = buildReachStacker(bodyMat, glassMat);
  stacker.root.position.set(0.35, gy, 0.15);
  group.add(stacker.root);

  // Animated shuttle bus along rear lane (separated window bays, pillars, AC pod, wheel hubs, headlights)
  const bus = new THREE.Group();
  const busAsm = createAssembly(true);
  busAsm.box(C.cream, 0, 0.26, 0, 1.28, 0.30, 0.44);
  busAsm.box(C.blue, 0, 0.155, 0, 1.30, 0.075, 0.455);
  busAsm.box(C.charcoal, 0.65, 0.14, 0, 0.04, 0.065, 0.45);
  busAsm.box(C.charcoal, -0.65, 0.14, 0, 0.04, 0.065, 0.45);
  // Destination header sign + rooftop AC pod
  busAsm.box(C.charcoal, 0.56, 0.39, 0, 0.14, 0.055, 0.32);
  busAsm.box(C.cream, -0.04, 0.435, 0, 0.44, 0.055, 0.28);
  // Separated side window pillars + front windshield border
  for (let wx = -0.46; wx <= 0.47; wx += 0.23) {
    busAsm.box(C.cream, wx, 0.31, 0.228, 0.035, 0.125, 0.018);
    busAsm.box(C.cream, wx, 0.31, -0.228, 0.035, 0.125, 0.018);
  }
  busAsm.box(C.glass, 0.642, 0.31, 0, 0.018, 0.13, 0.38);
  // Wheels with silver hubs
  for (const x of [-0.38, 0.38]) for (const z of [-0.215, 0.215]) {
    busAsm.cyl(C.rubber, x, 0.105, z, 0.105, 0.105, 0.07, [Math.PI / 2, 0, 0]);
    busAsm.cyl(C.steel, x, 0.105, z + Math.sign(z) * 0.038, 0.05, 0.05, 0.018, [Math.PI / 2, 0, 0]);
  }
  const busBody = new THREE.Mesh(busAsm.finish(), bodyMat);
  busBody.castShadow = true;
  bus.add(busBody);
  const busGlass = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.11, 0.452), glassMat);
  busGlass.position.set(0.02, 0.31, 0);
  bus.add(busGlass);
  const busLamps = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.04, 0.32), lampMat);
  busLamps.position.set(0.655, 0.195, 0);
  bus.add(busLamps);
  bus.position.set(-0.5, gy, -1.55);
  group.add(bus);

  // 2.5D animated workers, waving marshaller, flapping gulls & pennant (2 draw calls total!)
  const lifeSprites = buildPortLifeSprites({
    quayY: gy,
    gullCount: 4,
    spanX: 6.2,
    workers: [
      { x: -1.6, z: 0.72, y: gy, mode: 'walk', walkSpan: 2.2, spd: 0.55, phase: 0.2, scale: 0.42 },
      { x: 1.15, z: 0.62, y: gy, mode: 'signal', walkSpan: 0, spd: 2.2, phase: 0.0, scale: 0.42 },
      { x: 3.15, z: -0.55, y: gy, mode: 'walk', walkSpan: 1.6, spd: 0.42, phase: 1.8, scale: 0.42 },
    ],
    flags: [
      { x: -3.65, z: -0.85, y: gy + 0.44, scale: 0.72, phase: 0.4 },
    ],
    halos: [
      { x: -2.95, y: gy + 3.57, z: -1.35, s: 0.70 },
    ],
  });
  group.add(lifeSprites.group);

  function update(t, _dt, updateOpts = {}) {
    const playing = updateOpts.playing !== false;
    const speed = updateOpts.speed ?? 1;
    const action = updateOpts.action || 'full-ops';
    const timeOfDay = updateOpts.timeOfDay || 'day';
    const dusk = timeOfDay === 'blue' ? 1 : timeOfDay === 'golden' ? 0.55 : 0;
    const sec = playing ? (t ?? 0) * speed : (t ?? 0);

    // Tractor rolls smoothly back & forth along front lane
    const tr = Math.sin(sec * 0.55);
    tractor.position.x = tr * 3.1;
    tractor.rotation.y = Math.cos(sec * 0.55) >= 0 ? 0 : Math.PI;

    // Bus glides cleanly along rear lane
    const bx = THREE.MathUtils.euclideanModulo(sec * 1.4 + 4.0, 7.6) - 3.8;
    bus.position.x = bx;
    bus.rotation.y = 0;

    // Reach stacker boom cycle
    const liftPhase = action === 'reach-stacker'
      ? 0.5 - 0.5 * Math.cos(sec * 1.1)
      : 0.5 - 0.5 * Math.cos(sec * 0.65);
    stacker.boomPivot.rotation.z = 0.20 + liftPhase * 0.58;
    stacker.spreaderPivot.rotation.z = -stacker.boomPivot.rotation.z;

    // Control tower radar + beacon
    radarBar.rotation.y = sec * 1.35;
    const pulse = Math.pow(Math.max(0, Math.sin(sec * 2.6 + 0.3)), 4);
    beaconRedMat.emissiveIntensity = 1.0 + dusk * 1.5 + pulse * 3.0;
    lampMat.emissiveIntensity = 0.3 + dusk * 3.2;
    glassMat.emissiveIntensity = 0.08 + dusk * 1.05;

    // 2.5D animated workers, marshaller, flapping gulls, pennant & tower halo
    lifeSprites.update(sec, _dt, { playing: false, timeOfDay });
  }

  update(0, 0, { playing: false });

  const animations = [
    { id: 'full-ops', label: 'Full Ops', description: 'Tractor hauls container, shuttle bus loops, reach stacker lifts, tower radar spins & gulls glide.' },
    { id: 'reach-stacker', label: 'Reach Stacker', description: 'Faster lift cycle showcasing the reach stacker boom & leveling spreader head.' },
  ];

  const meta = {
    id: 'dock-life',
    name: 'Port Vehicles & Control Tower',
    category: 'Cranes & Shore',
    description: 'Animated terminal operations: tractor + chassis + container, reach stacker, shuttle bus, forklift, service van, upgraded VTS control tower & gliding harbor gulls.',
    fixes: [
      'Upgraded control tower from plain stacked cubes to tapered concrete shaft with cantilevered glazed VTS cab & spinning radar',
      'Added rolling terminal tractor + skeletal flatbed chassis carrying corrugated 40ft container',
      'Added articulated orange-yellow reach stacker with animated boom & self-leveling spreader',
      'Upgraded shuttle bus, forklift, service van & added 5 gliding harbor gulls with flapping wings',
    ],
    perfNotes: 'Vehicles, tower & yard slab merged cleanly; zero per-frame allocations inside update() (~15 draw calls total).',
    cameraOffset: [6.8, 4.2, 7.6],
    targetOffset: [-0.2, 1.4, 0],
    originalTris: 1940,
    originalCalls: 16,
  };

  return { group, update, animations, meta };
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. CHANNEL BUOY, SPAR MARKER & BREAKWATER BEACON (NAVIGATION AIDS)
// ─────────────────────────────────────────────────────────────────────────────
export function buildBuoyAndBeacon() {
  const group = new THREE.Group();
  group.name = 'BuoyAndBeaconV2';

  const metalTex = createMetalTextures('painted');
  const concreteTex = createConcreteTextures('weathered');

  const bodyMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.45,
    metalness: 0.36,
    roughnessMap: metalTex.roughnessMap,
    envMapIntensity: 0.92,
  });

  const baseMat = new THREE.MeshStandardMaterial({
    map: concreteTex.map,
    roughnessMap: concreteTex.roughnessMap,
    color: 0x9fa9b3,
    roughness: 0.88,
  });

  const redLightMat = new THREE.MeshStandardMaterial({
    color: 0xff5a45,
    emissive: 0xff2b14,
    emissiveIntensity: 2.2,
    roughness: 0.15,
  });

  const greenLightMat = new THREE.MeshStandardMaterial({
    color: 0x4bff9c,
    emissive: 0x16db6d,
    emissiveIntensity: 2.2,
    roughness: 0.15,
  });

  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xfff8dc,
    emissive: 0xffe6a3,
    emissiveIntensity: 1.8,
    roughness: 0.14,
  });

  // Low stone breakwater plinth under the harbor beacon (y = 0 base)
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.32, 0.34, 16), baseMat);
  plinth.position.set(1.65, 0.17, -0.35);
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  group.add(plinth);

  // Breakwater Navigation Beacon / Mini-Lighthouse
  const lhAsm = createAssembly(true);
  const lx = 1.65, lz = -0.35;
  lhAsm.cyl(C.cream, lx, 0.34 + 0.55, lz, 0.62, 0.72, 1.10);
  lhAsm.cyl(C.red, lx, 0.34 + 1.45, lz, 0.54, 0.62, 0.72);
  lhAsm.cyl(C.cream, lx, 0.34 + 2.22, lz, 0.46, 0.54, 0.84);
  lhAsm.cyl(C.red, lx, 0.34 + 2.75, lz, 0.44, 0.46, 0.24);
  // Steel gallery deck + handrail
  lhAsm.cyl(C.charcoal, lx, 0.34 + 2.91, lz, 0.68, 0.68, 0.08);
  lhAsm.torus(C.steelDark, lx, 0.34 + 3.16, lz, 0.64, 0.018, [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    lhAsm.rod([lx + Math.cos(a) * 0.64, 0.34 + 2.95, lz + Math.sin(a) * 0.64], [lx + Math.cos(a) * 0.64, 0.34 + 3.16, lz + Math.sin(a) * 0.64], 0.014, C.steelDark);
  }
  // Conical red lantern roof & finial
  lhAsm.cone(C.red, lx, 0.34 + 3.68, lz, 0.42, 0.34);
  lhAsm.rod([lx, 0.34 + 3.84, lz], [lx, 0.34 + 4.10, lz], 0.016, C.steel);
  const lhMesh = new THREE.Mesh(lhAsm.finish(), bodyMat);
  lhMesh.castShadow = true;
  lhMesh.receiveShadow = true;
  group.add(lhMesh);

  // Fresnel lantern room glow
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.46, 12), lanternMat);
  lantern.position.set(lx, 0.34 + 3.22, lz);
  group.add(lantern);

  // Subtle rotating lighthouse light cone beam
  const beamGeo = new THREE.ConeGeometry(0.55, 3.6, 14, 1, true);
  beamGeo.translate(0, -1.8, 0);
  beamGeo.rotateZ(Math.PI / 2);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffe49c,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const beamPivot = new THREE.Group();
  beamPivot.position.set(lx, 0.34 + 3.24, lz);
  beamPivot.add(new THREE.Mesh(beamGeo, beamMat));
  group.add(beamPivot);

  // Port-hand red lateral channel buoy (bobbing smoothly at y = 0!)
  const portBuoy = new THREE.Group();
  portBuoy.position.set(-1.35, 0, 0.55);
  const pbAsm = createAssembly(true);
  // Bulbous steel float skirt & waterline grime ring
  pbAsm.cyl(C.red, 0, 0.18, 0, 0.62, 0.52, 0.36);
  pbAsm.cyl(C.charcoal, 0, 0.03, 0, 0.55, 0.53, 0.06);
  pbAsm.cyl(C.red, 0, 0.40, 0, 0.42, 0.62, 0.12);
  // Lattice tower legs
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    pbAsm.beam([Math.cos(a) * 0.36, 0.44, Math.sin(a) * 0.36], [Math.cos(a) * 0.16, 1.56, Math.sin(a) * 0.16], 0.038, 0.038, C.red);
  }
  // Cross rings & top plate + solar panel + radar reflector
  pbAsm.torus(C.red, 0, 0.98, 0, 0.26, 0.018, [Math.PI / 2, 0, 0]);
  pbAsm.cyl(C.charcoal, 0, 1.58, 0, 0.22, 0.22, 0.05);
  pbAsm.box(0x1b3a66, 0.20, 1.28, 0.06, 0.26, 0.025, 0.22, [0.55, 0, -0.35]);
  pbAsm.box(C.steel, 0, 1.44, 0, 0.22, 0.22, 0.02);
  pbAsm.box(C.steel, 0, 1.44, 0, 0.02, 0.22, 0.22);
  const pbMesh = new THREE.Mesh(pbAsm.finish(), bodyMat);
  pbMesh.castShadow = true;
  portBuoy.add(pbMesh);
  const redCap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.14, 10), redLightMat);
  redCap.position.set(0, 1.68, 0);
  portBuoy.add(redCap);
  group.add(portBuoy);

  // Starboard-hand green spar marker buoy
  const stbdBuoy = new THREE.Group();
  stbdBuoy.position.set(-2.95, 0, -0.55);
  const sbAsm = createAssembly(true);
  sbAsm.cyl(C.green, 0, 0.16, 0, 0.34, 0.28, 0.32);
  sbAsm.cyl(C.green, 0, 0.92, 0, 0.12, 0.18, 1.26);
  sbAsm.cone(C.green, 0, 1.66, 0, 0.16, 0.22);
  const sbMesh = new THREE.Mesh(sbAsm.finish(), bodyMat);
  sbMesh.castShadow = true;
  stbdBuoy.add(sbMesh);
  const greenCap = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.12, 10), greenLightMat);
  greenCap.position.set(0, 1.82, 0);
  stbdBuoy.add(greenCap);
  group.add(stbdBuoy);

  function update(t, _dt, updateOpts = {}) {
    const playing = updateOpts.playing !== false;
    const speed = updateOpts.speed ?? 1;
    const timeOfDay = updateOpts.timeOfDay || 'day';
    const dusk = timeOfDay === 'blue' ? 1 : timeOfDay === 'golden' ? 0.55 : 0;
    const sec = playing ? (t ?? 0) * speed : (t ?? 0);

    // Gentle wave bob & tilt for both floating buoys
    portBuoy.position.y = Math.sin(sec * 1.45) * 0.045;
    portBuoy.rotation.z = Math.sin(sec * 1.15) * 0.085;
    portBuoy.rotation.x = Math.cos(sec * 0.95) * 0.06;

    stbdBuoy.position.y = Math.sin(sec * 1.7 + 1.8) * 0.05;
    stbdBuoy.rotation.z = Math.sin(sec * 1.3 + 2.1) * 0.10;
    stbdBuoy.rotation.x = Math.cos(sec * 1.1 + 1.2) * 0.07;

    // Rotating breakwater beacon beam
    beamPivot.rotation.y = sec * 1.05;
    beamMat.opacity = 0.05 + dusk * 0.26;
    lanternMat.emissiveIntensity = 0.9 + dusk * 2.4;

    const rFlash = Math.pow(Math.max(0, Math.sin(sec * 2.8)), 6);
    const gFlash = Math.pow(Math.max(0, Math.sin(sec * 2.4 + 1.2)), 6);
    redLightMat.emissiveIntensity = 0.7 + dusk * 1.1 + rFlash * 3.8;
    greenLightMat.emissiveIntensity = 0.7 + dusk * 1.1 + gFlash * 3.8;
  }

  update(0, 0, { playing: false });

  const animations = [
    { id: 'channel-bob', label: 'Wave Bob & Flash', description: 'Floating lateral buoys bob on swells with flashing red/green beacons while the breakwater light sweeps.' },
  ];

  const meta = {
    id: 'buoy-beacon',
    name: 'Channel Buoy & Breakwater Beacon',
    category: 'Cranes & Shore',
    description: 'Coastal navigation aids added alongside the harbor kit (note: src/harbor/threshold.js & passage.js are the container interior & manuscript tunnel, not buoys).',
    fixes: [
      'Added red port-hand lateral channel buoy with lattice tower, radar reflector, solar panel & flashing LED',
      'Added green starboard-hand spar marker buoy with synchronized wave bobbing',
      'Added red-and-white banded breakwater beacon tower with steel gallery & rotating Fresnel beam',
    ],
    perfNotes: 'Merged steel buoys & masonry beacon into ~9 draw calls total with zero per-frame allocations.',
    cameraOffset: [4.8, 3.0, 5.8],
    targetOffset: [-0.1, 1.5, 0],
    originalTris: 0,
    originalCalls: 0,
  };

  return { group, update, animations, meta };
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. 2.5D ANIMATED PORT LIFE SPRITE SYSTEM (shared atlas, 4 draw calls total!)
// ─────────────────────────────────────────────────────────────────────────────
let _cachedPortLifeAtlas = null;

function createPortLifeAtlas() {
  if (_cachedPortLifeAtlas) return _cachedPortLifeAtlas;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);

  // Helper to draw crisp illustrated dock worker / marshaller in 128x128 cell
  const drawWorker = (ox, oy, mode, frame) => {
    ctx.save();
    ctx.translate(ox + 64, oy + 114);
    const swing = frame === 0 ? 1 : -1;
    // Shadow disc on ground
    ctx.fillStyle = 'rgba(10, 18, 28, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 22, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Boots & trousers
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1b2a3b';
    ctx.lineWidth = 11;
    ctx.beginPath();
    if (mode === 'walk') {
      ctx.moveTo(-6, -38);
      ctx.lineTo(-10 - swing * 10, -4);
      ctx.moveTo(6, -38);
      ctx.lineTo(10 + swing * 10, -4);
    } else {
      ctx.moveTo(-8, -38);
      ctx.lineTo(-12, -4);
      ctx.moveTo(8, -38);
      ctx.lineTo(12, -4);
    }
    ctx.stroke();

    // Torso hi-vis vest (lime for walker, orange for crane marshaller)
    ctx.fillStyle = mode === 'walk' ? '#c9e030' : '#ff6b2b';
    ctx.beginPath();
    ctx.roundRect(-15, -72, 30, 38, 6);
    ctx.fill();
    // Reflective silver bands
    ctx.fillStyle = '#e8f0f5';
    ctx.fillRect(-14, -52, 28, 5);
    ctx.fillRect(-14, -64, 28, 4);

    // Arms + marshalling wands
    ctx.strokeStyle = mode === 'walk' ? '#24374a' : '#ff6b2b';
    ctx.lineWidth = 8;
    ctx.beginPath();
    if (mode === 'walk') {
      ctx.moveTo(-14, -66);
      ctx.lineTo(-20 + swing * 8, -42);
      ctx.moveTo(14, -66);
      ctx.lineTo(20 - swing * 8, -42);
    } else {
      const ang = frame === 0 ? -0.35 : -0.95;
      ctx.moveTo(-14, -66);
      ctx.lineTo(-26, -82 - (frame === 0 ? 10 : 0));
      ctx.moveTo(14, -66);
      ctx.lineTo(26 + Math.cos(ang) * 6, -82 - (frame === 1 ? 10 : 0));
    }
    ctx.stroke();

    if (mode === 'signal') {
      ctx.strokeStyle = '#ff9d2e';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-26, -82 - (frame === 0 ? 10 : 0));
      ctx.lineTo(-36, -98 - (frame === 0 ? 8 : 0));
      ctx.moveTo(28, -82 - (frame === 1 ? 10 : 0));
      ctx.lineTo(38, -98 - (frame === 1 ? 8 : 0));
      ctx.stroke();
    }

    // Head + crisp yellow/white safety hardhat
    ctx.fillStyle = '#d49d72';
    ctx.beginPath();
    ctx.arc(0, -83, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = mode === 'walk' ? '#f4c531' : '#f4f5f2';
    ctx.beginPath();
    ctx.arc(0, -86, 12, Math.PI, 0, false);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-15, -87, 30, 4);
    ctx.restore();
  };

  // Row 0 (top, canvas y=0..128): Workers & Marshallers
  drawWorker(0, 0, 'walk', 0);
  drawWorker(128, 0, 'walk', 1);
  drawWorker(256, 0, 'signal', 0);
  drawWorker(384, 0, 'signal', 1);

  // Row 1 (canvas y=128..256): Flapping Harbor Gulls (2 crisp 256x128 wide frames)
  const drawGull = (ox, oy, up) => {
    ctx.save();
    ctx.translate(ox + 128, oy + 72);
    ctx.strokeStyle = '#f4f6f2';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 14;
    ctx.beginPath();
    if (up) {
      ctx.moveTo(-92, -32);
      ctx.quadraticCurveTo(-48, -42, 0, 2);
      ctx.quadraticCurveTo(48, -42, 92, -32);
    } else {
      ctx.moveTo(-94, 24);
      ctx.quadraticCurveTo(-46, -10, 0, -2);
      ctx.quadraticCurveTo(46, -10, 94, 24);
    }
    ctx.stroke();
    // Dark slate outer wingtips
    ctx.strokeStyle = '#36495c';
    ctx.lineWidth = 11;
    ctx.beginPath();
    if (up) {
      ctx.moveTo(-92, -32);
      ctx.lineTo(-68, -36);
      ctx.moveTo(92, -32);
      ctx.lineTo(68, -36);
    } else {
      ctx.moveTo(-94, 24);
      ctx.lineTo(-70, 12);
      ctx.moveTo(94, 24);
      ctx.lineTo(70, 12);
    }
    ctx.stroke();
    // Body silhouette
    ctx.fillStyle = '#eceee8';
    ctx.beginPath();
    ctx.ellipse(0, 4, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawGull(0, 128, true);
  drawGull(256, 128, false);

  // Row 2 (canvas y=256..384): Fluttering Maritime Pennant (2 frames)
  const drawPennant = (ox, oy, wave) => {
    ctx.save();
    ctx.translate(ox + 12, oy + 64);
    ctx.fillStyle = '#3a4a5a';
    ctx.fillRect(-4, -38, 6, 98);
    ctx.fillStyle = '#e35d31';
    ctx.beginPath();
    ctx.moveTo(2, -34);
    ctx.quadraticCurveTo(48, -34 + wave * 12, 98, -20 - wave * 10);
    ctx.lineTo(80, -8 - wave * 6);
    ctx.lineTo(98, 4 - wave * 10);
    ctx.quadraticCurveTo(48, -8 + wave * 12, 2, -2);
    ctx.closePath();
    ctx.fill();
    // Crisp white maritime band
    ctx.fillStyle = '#f2efe6';
    ctx.fillRect(2, -22, 24, 8);
    ctx.restore();
  };
  drawPennant(0, 256, 1);
  drawPennant(128, 256, -1);

  // Row 3 (canvas y=384..512): Soft radial lamp glow halo & wispy puff
  const gHalo = ctx.createRadialGradient(64, 448, 2, 64, 448, 58);
  gHalo.addColorStop(0, 'rgba(255, 242, 200, 0.92)');
  gHalo.addColorStop(0.32, 'rgba(255, 206, 128, 0.44)');
  gHalo.addColorStop(1, 'rgba(255, 180, 96, 0)');
  ctx.fillStyle = gHalo;
  ctx.fillRect(0, 384, 128, 128);

  const gPuff = ctx.createRadialGradient(192, 448, 4, 192, 448, 52);
  gPuff.addColorStop(0, 'rgba(232, 238, 244, 0.65)');
  gPuff.addColorStop(0.55, 'rgba(210, 220, 230, 0.25)');
  gPuff.addColorStop(1, 'rgba(195, 206, 218, 0)');
  ctx.fillStyle = gPuff;
  ctx.fillRect(128, 384, 128, 128);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  _cachedPortLifeAtlas = tex;
  return tex;
}

function createSpriteBatchMaterial(atlas, additive = false) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: atlas },
      uTint: { value: new THREE.Color(0xffffff) },
      uOpacity: { value: 1.0 },
    },
    transparent: additive,
    depthWrite: !additive,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute vec4 aUvRect;
      attribute vec2 aSize;
      varying vec2 vUv;
      void main() {
        vUv = aUvRect.xy + uv * aUvRect.zw;
        // Cylindrical Y-axis billboard facing camera so cards read full-width from any orbit angle
        vec3 center = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vec3 worldCenter = (modelMatrix * vec4(center, 1.0)).xyz;
        vec3 toCam = normalize(vec3(cameraPosition.x - worldCenter.x, 0.0, cameraPosition.z - worldCenter.z));
        vec3 right = vec3(toCam.z, 0.0, -toCam.x);
        vec3 up = vec3(0.0, 1.0, 0.0);
        vec3 wp = worldCenter + right * (position.x * aSize.x) + up * (position.y * aSize.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec3 uTint;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        vec4 tex = texture2D(uMap, vUv);
        ${additive ? 'gl_FragColor = vec4(tex.rgb * uTint, tex.a * uOpacity);' : 'if (tex.a < 0.42) discard; gl_FragColor = vec4(tex.rgb * uTint, 1.0);'}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

/**
 * Reusable ultra-fast 2.5D animated port life layer (workers, waving crane marshallers,
 * 2-frame flapping gulls, fluttering pennants, and warm dusk lamp halos).
 * Uses ONLY 2-3 total draw calls with zero per-frame allocations!
 */
export function buildPortLifeSprites(opts = {}) {
  const group = new THREE.Group();
  group.name = 'PortLifeSprites25D';

  const atlas = createPortLifeAtlas();
  const baseY = opts.quayY ?? 0.44;
  const gullCount = opts.gullCount ?? 6;
  const spanX = opts.spanX ?? 16;

  // Define crisp actors — overrideable via opts.workers / opts.halos / opts.flags
  const workers = opts.workers || [
    { x: -5.2, z: -1.65, y: baseY, mode: 'walk', walkSpan: 3.4, spd: 0.45, phase: 0.2 },
    { x: 1.8, z: -1.55, y: baseY, mode: 'signal', walkSpan: 0, spd: 2.2, phase: 0.0 },
    { x: 6.4, z: -1.70, y: baseY, mode: 'walk', walkSpan: 2.8, spd: 0.38, phase: 1.7 },
    { x: -1.2, z: -3.95, y: baseY, mode: 'signal', walkSpan: 0, spd: 2.5, phase: 1.1 },
  ];

  const flags = opts.flags || [
    { x: -10.5, z: -1.55, y: baseY + 1.05, scale: 0.72, phase: 0.3 },
    { x: 10.2, z: -1.55, y: baseY + 1.05, scale: 0.72, phase: 1.9 },
  ];

  const halos = opts.halos || [];

  const gulls = [];
  for (let i = 0; i < gullCount; i++) {
    gulls.push({
      rx: spanX * (0.42 + (i % 3) * 0.16),
      rz: 3.4 + (i % 2) * 2.2,
      h: baseY + 4.4 + (i % 4) * 0.85,
      spd: 0.34 + (i % 3) * 0.09,
      phase: i * 1.17,
      scale: 0.42 + (i % 2) * 0.14,
    });
  }

  // Build 1 single cutout InstancedMesh for workers + marshallers + gulls + flags!
  const totalCutout = workers.length + gulls.length + flags.length;
  const quadGeo = new THREE.PlaneGeometry(1, 1);
  quadGeo.translate(0, 0.5, 0); // Anchor bottom at y = 0 for grounded workers/flags
  const uvRects = new Float32Array(totalCutout * 4);
  const sizes = new Float32Array(totalCutout * 2);
  quadGeo.setAttribute('aUvRect', new THREE.InstancedBufferAttribute(uvRects, 4));
  quadGeo.setAttribute('aSize', new THREE.InstancedBufferAttribute(sizes, 2));

  const cutoutMat = createSpriteBatchMaterial(atlas, false);
  const cutoutMesh = new THREE.InstancedMesh(quadGeo, cutoutMat, totalCutout);
  cutoutMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  cutoutMesh.frustumCulled = false;
  cutoutMesh.castShadow = false;
  group.add(cutoutMesh);

  // Additive dusk halo InstancedMesh (1 draw call, hidden during bright noon)
  let haloMesh = null;
  let haloMat = null;
  if (halos.length > 0) {
    const hGeo = new THREE.PlaneGeometry(1, 1);
    const hUv = new Float32Array(halos.length * 4);
    const hSz = new Float32Array(halos.length * 2);
    for (let i = 0; i < halos.length; i++) {
      hUv[i * 4 + 0] = 0.0;
      hUv[i * 4 + 1] = 0.0; // Bottom row (y=384..512 in canvas -> v=0..0.25)
      hUv[i * 4 + 2] = 0.25;
      hUv[i * 4 + 3] = 0.25;
      hSz[i * 2 + 0] = halos[i].s;
      hSz[i * 2 + 1] = halos[i].s;
    }
    hGeo.setAttribute('aUvRect', new THREE.InstancedBufferAttribute(hUv, 4));
    hGeo.setAttribute('aSize', new THREE.InstancedBufferAttribute(hSz, 2));
    haloMat = createSpriteBatchMaterial(atlas, true);
    haloMat.uniforms.uTint.value.setHex(0xffd28c);
    haloMat.uniforms.uOpacity.value = 0.0;
    haloMesh = new THREE.InstancedMesh(hGeo, haloMat, halos.length);
    const tmpM = new THREE.Matrix4();
    for (let i = 0; i < halos.length; i++) {
      tmpM.makeTranslation(halos[i].x, halos[i].y, halos[i].z);
      haloMesh.setMatrixAt(i, tmpM);
    }
    haloMesh.instanceMatrix.needsUpdate = true;
    haloMesh.frustumCulled = false;
    haloMesh.castShadow = false;
    group.add(haloMesh);
  }

  const _m = new THREE.Matrix4();
  const uvAttr = quadGeo.getAttribute('aUvRect');
  const szAttr = quadGeo.getAttribute('aSize');

  function update(t, _dt, updateOpts = {}) {
    const playing = updateOpts.playing !== false;
    const speed = updateOpts.speed ?? 1;
    const timeOfDay = updateOpts.timeOfDay || 'day';
    const dusk = timeOfDay === 'blue' ? 1.0 : timeOfDay === 'golden' ? 0.55 : 0.0;
    const sec = playing ? (t ?? 0) * speed : (t ?? 0);

    // Subtle atmospheric tint matching lighting mood while keeping hi-vis crisp
    if (timeOfDay === 'blue') cutoutMat.uniforms.uTint.value.setHex(0xa8c2e0);
    else if (timeOfDay === 'golden') cutoutMat.uniforms.uTint.value.setHex(0xffdec2);
    else cutoutMat.uniforms.uTint.value.setHex(0xffffff);

    if (haloMat) {
      haloMat.uniforms.uOpacity.value = dusk * 0.72;
      haloMesh.visible = dusk > 0.05;
    }

    let idx = 0;
    // Workers & crane marshallers (Row 0: v=0.75..1.0)
    for (let i = 0; i < workers.length; i++) {
      const w = workers[i];
      const wx = w.x + (w.walkSpan ? Math.sin(sec * w.spd + w.phase) * w.walkSpan * 0.5 : 0);
      const frame = Math.floor(sec * (w.mode === 'walk' ? 4.2 : 3.2) + w.phase) & 1;
      const cell = (w.mode === 'walk' ? 0 : 2) + frame;
      _m.makeTranslation(wx, w.y, w.z);
      cutoutMesh.setMatrixAt(idx, _m);
      uvRects[idx * 4 + 0] = cell * 0.25;
      uvRects[idx * 4 + 1] = 0.75;
      uvRects[idx * 4 + 2] = 0.25;
      uvRects[idx * 4 + 3] = 0.25;
      sizes[idx * 2 + 0] = w.scale ?? 0.36;
      sizes[idx * 2 + 1] = w.scale ?? 0.36;
      idx++;
    }

    // 2-frame flapping harbor gulls (Row 1: v=0.50..0.75)
    for (let i = 0; i < gulls.length; i++) {
      const g = gulls[i];
      const ang = sec * g.spd + g.phase;
      const gx = Math.sin(ang) * g.rx;
      const gz = Math.sin(ang * 2.0) * g.rz;
      const gy = g.h + Math.sin(ang * 1.9) * 0.32;
      const flapFrame = Math.sin(sec * 5.6 + g.phase * 2.5) > 0 ? 0 : 1;
      _m.makeTranslation(gx, gy, gz);
      cutoutMesh.setMatrixAt(idx, _m);
      uvRects[idx * 4 + 0] = flapFrame * 0.5;
      uvRects[idx * 4 + 1] = 0.50;
      uvRects[idx * 4 + 2] = 0.50;
      uvRects[idx * 4 + 3] = 0.25;
      sizes[idx * 2 + 0] = g.scale * 2.0;
      sizes[idx * 2 + 1] = g.scale;
      idx++;
    }

    // Fluttering maritime pennants (Row 2: v=0.25..0.50)
    for (let i = 0; i < flags.length; i++) {
      const f = flags[i];
      const flFrame = Math.floor(sec * 4.5 + f.phase) & 1;
      _m.makeTranslation(f.x, f.y, f.z);
      cutoutMesh.setMatrixAt(idx, _m);
      uvRects[idx * 4 + 0] = flFrame * 0.25;
      uvRects[idx * 4 + 1] = 0.25;
      uvRects[idx * 4 + 2] = 0.25;
      uvRects[idx * 4 + 3] = 0.25;
      sizes[idx * 2 + 0] = f.scale;
      sizes[idx * 2 + 1] = f.scale;
      idx++;
    }

    cutoutMesh.instanceMatrix.needsUpdate = true;
    uvAttr.needsUpdate = true;
    szAttr.needsUpdate = true;
  }

  update(0, 0, { playing: false });

  return {
    group,
    update,
    stats: {
      drawCalls: haloMesh ? 2 : 1,
      workers: workers.length,
      gulls: gulls.length,
      flags: flags.length,
      halos: halos.length,
    },
  };
}

export function buildTerminalAssets() {
  return [
    buildSiloCluster(),
    buildWarehouse(),
    buildQuayFittings(),
    buildDockLife(),
    buildBuoyAndBeacon(),
  ];
}
