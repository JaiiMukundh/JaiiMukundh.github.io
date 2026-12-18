import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createMetalTextures, createConcreteTextures } from './texturesV2.js';

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const UNIT_CYL = new THREE.CylinderGeometry(1, 1, 1, 10);
const UNIT_CYL_LOW = new THREE.CylinderGeometry(1, 1, 1, 6);
const UP = new THREE.Vector3(0, 1, 0);

// Scratch objects reused inside update() — zero per-frame allocations
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vD = new THREE.Vector3();
const _vMid = new THREE.Vector3();
const _qRot = new THREE.Quaternion();
const _qSway = new THREE.Quaternion();
const _m4 = new THREE.Matrix4();
const _mSpreader = new THREE.Matrix4();
const _scale = new THREE.Vector3(1, 1, 1);
const _xAxis = new THREE.Vector3(1, 0, 0);

/**
 * Normalize a geometry so mergeGeometries succeeds unconditionally:
 * non-indexed, with position, normal, uv, and vertex color attributes.
 */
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

/**
 * Vertex-color assembly builder: merges hundreds of crisp steel beams, gussets,
 * wheels, stairs, and fittings into a single indexed/non-indexed BufferGeometry.
 */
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
    if (rot && rot.isQuaternion) {
      obj.quaternion.copy(rot);
    } else if (rot) {
      obj.rotation.set(rot[0], rot[1], rot[2]);
    } else {
      obj.rotation.set(0, 0, 0);
    }
    obj.updateMatrix();
    g.applyMatrix4(obj.matrix);
    parts.push(g);
  }

  function box(color, x, y, z, w, h, d, rot) {
    add(UNIT_BOX, color, [x, y, z], [w, h, d], rot);
  }

  function beam(a, b, width, depth, color, geo = UNIT_BOX) {
    start.set(a[0], a[1], a[2]);
    end.set(b[0], b[1], b[2]);
    delta.subVectors(end, start);
    const len = delta.length();
    if (len < 1e-5) return;
    quat.setFromUnitVectors(UP, delta.multiplyScalar(1 / len));
    start.addScaledVector(delta, len * 0.5);
    add(geo, color, [start.x, start.y, start.z], [width, len, depth], quat);
  }

  function rod(a, b, r, color, lowPoly = false) {
    beam(a, b, r, r, color, lowPoly ? UNIT_CYL_LOW : UNIT_CYL);
  }

  function cyl(color, x, y, z, r, h, rot) {
    add(UNIT_CYL, color, [x, y, z], [r, h, r], rot);
  }

  function finish() {
    if (!parts.length) return new THREE.BoxGeometry(0.01, 0.01, 0.01);
    const merged = mergeGeometries(parts, false);
    for (const p of parts) p.dispose();
    if (!merged) throw new Error('gantryV2: mergeGeometries failed');
    merged.computeBoundingSphere();
    return merged;
  }

  return { box, beam, rod, cyl, add, finish };
}

/**
 * Crisp painted crane fascia signage (05–08 configurable).
 */
function createCraneSignTexture(numberStr = '06') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');

  // Subtle brushed off-white enamel placard
  ctx.fillStyle = '#ece9df';
  ctx.fillRect(0, 0, 512, 128);
  // Subtle grime edge frame
  ctx.strokeStyle = '#334852';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 506, 122);
  // Maritime teal left accent band
  ctx.fillStyle = '#1f5560';
  ctx.fillRect(6, 6, 28, 116);
  // Hazard amber stripe
  ctx.fillStyle = '#d48d2a';
  ctx.fillRect(34, 6, 10, 116);

  // Number
  ctx.fillStyle = '#0f1f2b';
  ctx.font = '800 84px Arial, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(numberStr, 58, 66);

  // Divider
  ctx.fillStyle = '#1f5560';
  ctx.fillRect(174, 22, 4, 84);

  // Typography
  ctx.fillStyle = '#162c3a';
  ctx.font = '800 34px Arial, sans-serif';
  ctx.fillText('QUAYSIDE STS', 196, 48);
  ctx.fillStyle = '#435b6b';
  ctx.font = '700 22px monospace';
  ctx.fillText('SWL 65 T  ·  BERTH 04', 196, 86);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Small crisp corrugated texture baked on canvas for an optional suspended container.
 */
function createSuspendedContainerTexture(label = 'MAERSK', bgHex = '#2a6f97') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 192);
  for (let x = 0; x < 512; x += 14) {
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(x, 10, 4, 172);
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fillRect(x + 4, 10, 3, 172);
  }
  ctx.fillStyle = '#1a3e54';
  ctx.fillRect(0, 0, 512, 12);
  ctx.fillRect(0, 180, 512, 12);
  ctx.fillStyle = 'rgba(250,248,242,0.94)';
  ctx.font = '800 44px Arial, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 38, 72);
  ctx.font = '600 18px monospace';
  ctx.fillStyle = 'rgba(240,246,252,0.82)';
  ctx.fillText('MSKU 482910 3 · 45G1', 38, 122);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const PAL = {
  teal: 0x3b7f87,
  tealDark: 0x28565f,
  cream: 0xeceae2,
  slate: 0x677e91,
  iron: 0x202d3b,
  charcoal: 0x2b3a4a,
  rubber: 0x171c22,
  amber: 0xdc952e,
  yellow: 0xebb134,
  steel: 0xa4b8ca,
  rust: 0x784a2d,
  glass: 0x2d536d,
};

function addRailbedAndRails(asm, halfLen = 2.15) {
  // Low concrete rail plinths + recessed steel crane rails seated at y = 0
  for (const z of [-0.80, 0.80]) {
    asm.box(0xd6dadf, 0, 0.015, z, halfLen * 2, 0.03, 0.28);
    // Steel rail sole plate + head
    asm.box(0x3a4652, 0, 0.034, z, halfLen * 2, 0.012, 0.14);
    asm.box(PAL.steel, 0, 0.050, z, halfLen * 2, 0.022, 0.075);
  }
}

/**
 * Rejigged STS Quayside Gantry Crane (Ship-to-Shore).
 * Base rests squarely at y = 0. Seaward boom extends along +Z; backreach along -Z.
 * Rail gauge = 1.60m (z = -0.80 / +0.80), matching src/harbor/gantry.js.
 */
export function buildGantryCrane(opts = {}) {
  const numberStr = String(opts.number ?? '06').padStart(2, '0');
  const includeRails = opts.includeRails !== false;
  const withContainer = opts.withContainer !== false;
  const showPads = opts.showPads !== false;
  const phaseOffset = opts.phaseOffset ?? 0;
  const startStowed = !!opts.stowed;
  const defaultAction = opts.action || (startStowed ? 'boom-stow' : 'hoist-cycle');
  const padTopY = showPads ? 0.035 : 0.0;
  const sourcePos = opts.sourcePos || [0, padTopY, 3.25];
  const destPos = opts.destPos || [0, padTopY, -0.15];
  const contH = 0.52;
  const contHalfH = contH * 0.5;
  const spreaderContactY = 0.065 + contHalfH; // 0.325: spreader center -> container center
  const spreaderBottomOffset = spreaderContactY + contHalfH; // 0.585: spreader center -> container bottom

  const group = new THREE.Group();
  group.name = `STSGantryCraneV2_${numberStr}`;

  const metalTex = createMetalTextures('painted');
  const concreteTex = createConcreteTextures('quay');

  const bodyMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.50,
    metalness: 0.28,
    roughnessMap: metalTex.roughnessMap,
    bumpMap: metalTex.bumpMap,
    bumpScale: 0.008,
    envMapIntensity: 0.88,
  });

  const cableMat = new THREE.MeshStandardMaterial({
    color: 0x1e2833,
    roughness: 0.42,
    metalness: 0.72,
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x2b516b,
    emissive: 0xffc87d,
    emissiveIntensity: 0.08,
    roughness: 0.14,
    metalness: 0.50,
    envMapIntensity: 1.35,
  });

  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xff5a3d,
    emissive: 0xff3b1f,
    emissiveIntensity: 2.2,
    roughness: 0.22,
  });

  const floodMat = new THREE.MeshStandardMaterial({
    color: 0xfff5e0,
    emissive: 0xffdfb0,
    emissiveIntensity: 0.3,
    roughness: 0.18,
  });

  const railBedMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    map: concreteTex.map,
    roughnessMap: concreteTex.roughnessMap,
    roughness: 0.86,
    metalness: 0.06,
  });

  // ── 1. STATIC PORTAL FRAME, BOGIES, MACHINERY HOUSE, APEX & STAIRWAY ────────
  const frameAsm = createAssembly(true);
  const railZBack = -0.80;
  const railZFront = 0.80;
  const railHeadY = 0.061;
  const legX = 0.64;
  const portalY = 2.74;
  const apexY = 4.62;
  const apexZ = 0.46;
  const boomHingeZ = 0.76;
  const boomLength = 3.92;
  const backreachZ = -1.78;

  for (const side of [-1, 1]) {
    const x = side * legX;
    // Twin articulated bogie wheel trucks resting squarely on crane rails
    for (const z of [railZBack, railZFront]) {
      // Equalizer beam
      frameAsm.box(PAL.charcoal, x, railHeadY + 0.095, z, 0.56, 0.085, 0.16);
      // 4 flanged steel wheels per corner truck
      for (const ox of [-0.21, -0.075, 0.075, 0.21]) {
        frameAsm.cyl(PAL.rubber, x + ox, railHeadY + 0.052, z, 0.052, 0.095, [Math.PI / 2, 0, 0]);
        frameAsm.cyl(PAL.steel, x + ox, railHeadY + 0.052, z, 0.058, 0.018, [Math.PI / 2, 0, 0]);
        frameAsm.cyl(PAL.iron, x + ox, railHeadY + 0.052, z, 0.022, 0.125, [Math.PI / 2, 0, 0]);
      }
      // Wheel guard end bumpers + seismic tie-down lug
      for (const s of [-1, 1]) {
        frameAsm.box(PAL.amber, x + s * 0.295, railHeadY + 0.045, z, 0.032, 0.068, 0.13);
      }
      frameAsm.box(PAL.yellow, x, railHeadY + 0.155, z, 0.34, 0.045, 0.20);
      // Seismic pin bracket
      frameAsm.box(PAL.iron, x + side * 0.10, railHeadY + 0.065, z, 0.05, 0.11, 0.07);

      // Tapered A-frame portal leg (wider box foot tapering gently toward girder)
      const zTop = z < 0 ? -0.46 : 0.62;
      const xTop = side * 0.58;
      frameAsm.beam([x, railHeadY + 0.16, z], [xTop, portalY, zTop], 0.135, 0.165, PAL.teal);
      // Cream visibility collar band + dark gusset plate
      frameAsm.box(PAL.cream, x * 0.99, railHeadY + 0.44, z < 0 ? z + 0.04 : z - 0.03, 0.146, 0.14, 0.175);
      frameAsm.box(PAL.tealDark, xTop, portalY - 0.12, zTop, 0.165, 0.18, 0.21);
      // Subtle rust wash plate near wheel foot
      frameAsm.box(PAL.rust, x, railHeadY + 0.22, z, 0.15, 0.07, 0.18);
    }

    // Horizontal sill beam tying front & back legs (leaving truck lane clear below)
    frameAsm.beam([x, 0.96, railZBack + 0.06], [x, 0.96, railZFront - 0.06], 0.10, 0.085, PAL.tealDark);
    // Clean slim X-bracing between portal legs
    frameAsm.beam([x, 0.98, railZBack + 0.07], [side * 0.59, portalY - 0.06, 0.60], 0.042, 0.042, PAL.cream);
    frameAsm.beam([x, 0.98, railZFront - 0.07], [side * 0.59, portalY - 0.06, -0.44], 0.042, 0.042, PAL.cream);
    // Central gusset ring where X-braces meet
    frameAsm.box(PAL.tealDark, x * 0.96, 1.82, 0.08, 0.075, 0.14, 0.14);

    // Side longitudinal crane girder carrying trolley rails & backreach
    const girderLen = boomHingeZ - backreachZ;
    const girderMidZ = (boomHingeZ + backreachZ) * 0.5;
    frameAsm.box(PAL.teal, x * 0.96, portalY, girderMidZ, 0.135, 0.17, girderLen);
    // Upper slim chord truss on backreach
    frameAsm.box(PAL.cream, x * 0.96, portalY + 0.28, girderMidZ, 0.065, 0.055, girderLen);
    const btCount = 7;
    for (let i = 0; i < btCount; i++) {
      const z0 = backreachZ + (girderLen * i) / btCount;
      const z1 = backreachZ + (girderLen * (i + 1)) / btCount;
      frameAsm.beam([x * 0.96, i % 2 ? portalY + 0.27 : portalY + 0.06, z0], [x * 0.96, i % 2 ? portalY + 0.06 : portalY + 0.27, z1], 0.032, 0.032, PAL.cream);
      frameAsm.beam([x * 0.96, portalY + 0.05, z0], [x * 0.96, portalY + 0.28, z0], 0.028, 0.028, PAL.tealDark);
    }
    // End stanchions / bumper caps at backreach
    frameAsm.box(PAL.cream, x * 0.96, portalY + 0.14, backreachZ, 0.12, 0.30, 0.11);
    frameAsm.box(PAL.amber, x * 0.96, portalY + 0.03, backreachZ - 0.065, 0.13, 0.09, 0.03);

    // Apex A-frame inclined struts converging neatly at sheave beam
    const peak = [side * 0.46, apexY, apexZ];
    frameAsm.beam([x * 0.96, portalY + 0.05, boomHingeZ - 0.04], peak, 0.105, 0.115, PAL.teal);
    frameAsm.beam([x * 0.96, portalY + 0.05, -0.68], peak, 0.072, 0.078, PAL.tealDark);
    // Horizontal cross tie halfway up A-frame
    const midY = (portalY + apexY) * 0.5;
    frameAsm.box(PAL.cream, side * 0.53, midY, 0.08, 0.045, 0.05, 0.72);
    // Twin backstay wire ropes converging from apex to backreach tie-off
    for (const off of [-0.035, 0.035]) {
      frameAsm.rod([peak[0] + off, apexY - 0.02, apexZ - 0.04], [x * 0.96 + off, portalY + 0.30, backreachZ + 0.14], 0.012, PAL.iron, true);
    }
  }

  // Main transverse portal beams (front seaward + rear landward)
  frameAsm.box(PAL.tealDark, 0, portalY, boomHingeZ - 0.04, 1.38, 0.21, 0.20);
  frameAsm.box(PAL.tealDark, 0, portalY, -0.46, 1.38, 0.21, 0.20);
  // Boom hinge ear plates
  for (const side of [-1, 1]) {
    frameAsm.box(PAL.charcoal, side * 0.61, portalY + 0.02, boomHingeZ, 0.09, 0.22, 0.16);
    frameAsm.cyl(PAL.steel, side * 0.61, portalY + 0.02, boomHingeZ + 0.02, 0.045, 0.13, [0, 0, Math.PI / 2]);
  }

  // Apex sheave head beam & twin grooved pulley sheaves
  frameAsm.box(PAL.teal, 0, apexY, apexZ, 1.06, 0.16, 0.20);
  frameAsm.box(PAL.charcoal, 0, apexY + 0.11, apexZ, 0.86, 0.06, 0.12);
  for (const sx of [-0.40, 0.40]) {
    frameAsm.cyl(PAL.iron, sx, apexY + 0.04, apexZ + 0.02, 0.115, 0.065, [0, 0, Math.PI / 2]);
    frameAsm.cyl(PAL.steel, sx, apexY + 0.04, apexZ + 0.02, 0.045, 0.095, [0, 0, Math.PI / 2]);
  }
  // Aircraft warning mast on apex
  frameAsm.rod([0, apexY + 0.12, apexZ], [0, apexY + 0.42, apexZ], 0.014, PAL.steel, true);

  // Backreach machinery house with louvered vents, AC units & roof guardrail
  const mhZ = -0.88;
  frameAsm.box(PAL.iron, 0, portalY + 0.09, mhZ, 1.04, 0.10, 1.44);
  frameAsm.box(PAL.cream, 0, portalY + 0.37, mhZ, 0.96, 0.48, 1.28);
  frameAsm.box(PAL.teal, 0, portalY + 0.61, mhZ, 1.02, 0.09, 1.38);
  // Access door on rear wall
  frameAsm.box(PAL.charcoal, -0.26, portalY + 0.33, mhZ - 0.648, 0.20, 0.34, 0.025);
  frameAsm.box(PAL.amber, -0.26, portalY + 0.40, mhZ - 0.662, 0.12, 0.07, 0.01);
  // Louvered cooling vents along both sides
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      frameAsm.box(PAL.slate, side * 0.486, portalY + 0.35, mhZ - 0.42 + i * 0.12, 0.014, 0.24, 0.065);
    }
  }
  // Twin rooftop AC condenser units
  for (const ax of [-0.24, 0.24]) {
    frameAsm.box(PAL.slate, ax, portalY + 0.72, mhZ - 0.14, 0.28, 0.14, 0.36);
    frameAsm.cyl(PAL.charcoal, ax, portalY + 0.795, mhZ - 0.14, 0.09, 0.02);
  }
  // Thin roof safety railings
  for (const sx of [-0.46, 0.46]) {
    frameAsm.rod([sx, portalY + 0.77, mhZ - 0.63], [sx, portalY + 0.77, mhZ + 0.63], 0.008, PAL.yellow, true);
    for (let rz = -0.6; rz <= 0.61; rz += 0.4) {
      frameAsm.rod([sx, portalY + 0.65, mhZ + rz], [sx, portalY + 0.77, mhZ + rz], 0.008, PAL.yellow, true);
    }
  }

  // Zig-zag switchback access stairway on right side (+X) with thin handrails & landings
  const stairX = 0.77;
  for (let f = 0; f < 4; f++) {
    const lo = 0.28 + f * 0.61;
    const zA = f % 2 === 0 ? 0.56 : -0.44;
    const zB = f % 2 === 0 ? -0.44 : 0.56;
    for (const sx of [stairX, stairX + 0.15]) {
      frameAsm.beam([sx, lo, zA], [sx, lo + 0.61, zB], 0.024, 0.032, PAL.charcoal);
      frameAsm.beam([sx, lo + 0.18, zA], [sx, lo + 0.79, zB], 0.011, 0.011, PAL.yellow);
      frameAsm.rod([sx, lo, zA], [sx, lo + 0.18, zA], 0.009, PAL.yellow, true);
    }
    for (let s = 0; s < 8; s++) {
      const u = (s + 0.5) / 8;
      frameAsm.box(PAL.steel, stairX + 0.075, lo + u * 0.61, zA + (zB - zA) * u, 0.17, 0.018, 0.085);
    }
    // Rest landing with rail
    frameAsm.box(PAL.iron, stairX + 0.075, lo, zA, 0.22, 0.038, 0.26);
    frameAsm.rod([stairX + 0.18, lo + 0.18, zA - 0.12], [stairX + 0.18, lo + 0.18, zA + 0.12], 0.009, PAL.yellow, true);
    frameAsm.rod([stairX + 0.18, lo, zA + (f % 2 === 0 ? 0.12 : -0.12)], [stairX + 0.18, lo + 0.18, zA + (f % 2 === 0 ? 0.12 : -0.12)], 0.009, PAL.yellow, true);
  }

  // Floodlight brackets on portal legs
  const staticFloods = [];
  for (const sx of [-0.54, 0.54]) {
    frameAsm.box(PAL.charcoal, sx, portalY - 0.22, boomHingeZ + 0.12, 0.16, 0.06, 0.10, [0.4, 0, 0]);
    staticFloods.push([sx, portalY - 0.255, boomHingeZ + 0.155, 0.12, 0.025, 0.07, [0.4, 0, 0]]);
  }

  const frameMesh = new THREE.Mesh(frameAsm.finish(), bodyMat);
  frameMesh.castShadow = true;
  frameMesh.receiveShadow = true;
  group.add(frameMesh);

  // Optional low concrete railbed & steel rails + grounded container landing pads (1 merged draw!)
  if (includeRails || showPads) {
    const railAsm = createAssembly(true);
    if (includeRails) addRailbedAndRails(railAsm, 2.35);
    if (showPads) {
      // Painted concrete/steel landing pads at sourcePos (ship deck mock) and destPos (quay chassis bay)
      for (const p of [sourcePos, destPos]) {
        const px = p[0], py = p[1], pz = p[2];
        if (py > 0.005) {
          railAsm.box(0xcfd4d8, px, py * 0.5, pz, 1.72, py, 0.92);
        }
        for (const sx of [-0.74, 0.74]) {
          for (const sz of [-0.34, 0.34]) {
            railAsm.box(PAL.amber, px + sx, py + 0.008, pz + sz, 0.22, 0.016, 0.16);
          }
        }
      }
    }
    const railMesh = new THREE.Mesh(railAsm.finish(), railBedMat);
    railMesh.receiveShadow = true;
    railMesh.castShadow = false;
    group.add(railMesh);
  }

  // Painted crane number signage on both seaward & landward portal girders
  const signTex = createCraneSignTexture(numberStr);
  const signMat = new THREE.MeshStandardMaterial({
    map: signTex,
    roughness: 0.55,
    metalness: 0.12,
  });
  // Merge front+back planes into one draw call
  const sG1 = normalizeForMerge(new THREE.PlaneGeometry(1.10, 0.27));
  sG1.translate(0, portalY + 0.01, boomHingeZ + 0.065);
  const sG2 = normalizeForMerge(new THREE.PlaneGeometry(1.10, 0.27));
  sG2.rotateY(Math.PI);
  sG2.translate(0, portalY + 0.01, -0.568);
  const signsMesh = new THREE.Mesh(mergeGeometries([sG1, sG2], false), signMat);
  sG1.dispose(); sG2.dispose();
  group.add(signsMesh);

  // Static emissive beacons (apex aircraft warning light)
  const beaconMesh = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), beaconMat);
  beaconMesh.position.set(0, apexY + 0.45, apexZ);
  group.add(beaconMesh);

  // Portal floodlight emissive lenses + machinery house worklight merged into one mesh
  const floodAsm = createAssembly(false);
  for (const [x, y, z, w, h, d, rot] of staticFloods) {
    floodAsm.box(undefined, x, y, z, w, h, d, rot);
  }
  floodAsm.box(undefined, -0.26, portalY + 0.51, mhZ - 0.665, 0.24, 0.045, 0.03);
  floodAsm.box(undefined, 0.495, portalY + 0.49, mhZ + 0.35, 0.03, 0.05, 0.18);
  const portalFloodsMesh = new THREE.Mesh(floodAsm.finish(), floodMat);
  group.add(portalFloodsMesh);

  // ── 2. PIVOTING BOOM TRUSS (rotates cleanly around hinge pin!) ──────────────
  const boomPivot = new THREE.Group();
  boomPivot.position.set(0, portalY + 0.02, boomHingeZ);
  group.add(boomPivot);

  const boomAsm = createAssembly(true);
  const bays = 12;
  const bayLen = boomLength / bays;
  const trussH = 0.34;
  for (const side of [-1, 1]) {
    const x = side * 0.61;
    // Slim bottom box rail chord & top chord (NO chunky green stripes!)
    boomAsm.box(PAL.teal, x, 0, boomLength * 0.5, 0.088, 0.098, boomLength);
    boomAsm.box(PAL.cream, x, trussH, boomLength * 0.5, 0.056, 0.058, boomLength);
    // Crisp K/Warren diagonal bracing
    for (let i = 0; i < bays; i++) {
      const z0 = i * bayLen;
      const z1 = (i + 1) * bayLen;
      boomAsm.beam([x, 0.02, z0], [x, trussH - 0.01, z0], 0.026, 0.026, PAL.tealDark);
      if (i % 2 === 0) {
        boomAsm.beam([x, 0.02, z0], [x, trussH - 0.01, z1], 0.028, 0.028, i > 9 ? PAL.amber : PAL.cream);
      } else {
        boomAsm.beam([x, trussH - 0.01, z0], [x, 0.02, z1], 0.028, 0.028, i > 9 ? PAL.amber : PAL.cream);
      }
    }
    boomAsm.beam([x, 0.02, boomLength], [x, trussH - 0.01, boomLength], 0.032, 0.032, PAL.tealDark);

    // Slim cantilevered maintenance catwalk with yellow safety rails
    const walkX = x + side * 0.095;
    boomAsm.box(PAL.charcoal, walkX, 0.025, boomLength * 0.5, 0.095, 0.022, boomLength);
    for (const h of [0.115, 0.21]) {
      boomAsm.rod([walkX + side * 0.04, h, 0], [walkX + side * 0.04, h, boomLength], 0.006, PAL.yellow, true);
    }
    for (let z = 0; z <= boomLength + 0.01; z += 0.49) {
      boomAsm.rod([walkX + side * 0.04, 0.03, z], [walkX + side * 0.04, 0.215, z], 0.007, PAL.yellow, true);
    }
  }
  // Cross-ties and top X-bracing linking left & right boom chords
  for (let i = 0; i <= bays; i += 2) {
    const z = i * bayLen;
    boomAsm.box(PAL.tealDark, 0, -0.02, z, 1.24, 0.068, 0.062);
    if (i < bays) {
      const zn = Math.min(boomLength, (i + 2) * bayLen);
      boomAsm.beam([-0.59, trussH, z], [0.59, trussH, zn], 0.024, 0.024, PAL.cream);
      boomAsm.beam([0.59, trussH, z], [-0.59, trussH, zn], 0.024, 0.024, PAL.cream);
    }
  }
  // Slim boom tip crossbeam with crisp amber/charcoal chevron stops (no clunky stripes!)
  boomAsm.box(PAL.tealDark, 0, 0.09, boomLength + 0.02, 1.38, 0.16, 0.095);
  for (let i = -3; i <= 3; i++) {
    boomAsm.box(Math.abs(i) % 2 === 0 ? PAL.amber : PAL.charcoal, i * 0.175, 0.09, boomLength + 0.072, 0.145, 0.125, 0.012);
  }
  // Boom tip floodlight housings
  const boomFloodAsm = createAssembly(false);
  for (const fx of [-0.46, 0.46]) {
    boomAsm.box(PAL.charcoal, fx, -0.06, boomLength - 0.18, 0.16, 0.055, 0.10);
    boomFloodAsm.box(undefined, fx, -0.092, boomLength - 0.18, 0.13, 0.018, 0.075);
  }

  const boomMesh = new THREE.Mesh(boomAsm.finish(), bodyMat);
  boomMesh.castShadow = true;
  boomMesh.receiveShadow = true;
  boomPivot.add(boomMesh);

  const boomFloodMesh = new THREE.Mesh(boomFloodAsm.finish(), floodMat);
  boomPivot.add(boomFloodMesh);

  // ── 3. LIVE FORESTAY WIRE ROPES (apex -> boom anchor pins) ──────────────────
  // 4 cables: mid-boom pair & tip pair, updated dynamically when boom stows!
  const stayCount = 4;
  const stayMesh = new THREE.InstancedMesh(UNIT_CYL_LOW, cableMat, stayCount);
  stayMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  stayMesh.frustumCulled = false;
  group.add(stayMesh);

  const stayAnchors = [
    { head: [-0.42, apexY + 0.04, apexZ + 0.02], boom: [-0.61, trussH, boomLength * 0.56], r: 0.010 },
    { head: [ 0.42, apexY + 0.04, apexZ + 0.02], boom: [ 0.61, trussH, boomLength * 0.56], r: 0.010 },
    { head: [-0.38, apexY + 0.04, apexZ + 0.02], boom: [-0.61, trussH, boomLength - 0.12], r: 0.012 },
    { head: [ 0.38, apexY + 0.04, apexZ + 0.02], boom: [ 0.61, trussH, boomLength - 0.12], r: 0.012 },
  ];

  // ── 4. MOVING TROLLEY & RECESSED GLASS OPERATOR CAB ─────────────────────────
  const trolleyGroup = new THREE.Group();
  group.add(trolleyGroup);

  const trolAsm = createAssembly(true);
  trolAsm.box(PAL.charcoal, 0, 0.02, 0, 1.22, 0.095, 0.46);
  for (const wx of [-0.55, 0.55]) {
    for (const wz of [-0.15, 0.15]) {
      trolAsm.cyl(PAL.steel, wx, -0.025, wz, 0.056, 0.075, [0, 0, Math.PI / 2]);
      trolAsm.cyl(PAL.iron, wx, -0.025, wz, 0.024, 0.095, [0, 0, Math.PI / 2]);
    }
  }
  for (const dx of [-0.38, 0.38]) {
    trolAsm.box(PAL.yellow, dx, 0.095, 0, 0.19, 0.12, 0.36);
    trolAsm.cyl(PAL.steel, dx, 0.145, 0.02, 0.068, 0.21, [0, 0, Math.PI / 2]);
  }
  // Offset operator cab slung neatly below trolley
  const cabX = 0.42;
  trolAsm.box(PAL.cream, cabX, -0.17, 0.02, 0.29, 0.30, 0.34);
  trolAsm.box(PAL.tealDark, cabX, -0.32, 0.02, 0.32, 0.055, 0.38);
  // Thin window mullions around glass cab
  for (const mx of [cabX - 0.145, cabX + 0.145]) {
    for (const mz of [-0.15, 0.19]) {
      trolAsm.box(PAL.iron, mx, -0.145, mz, 0.014, 0.18, 0.014);
    }
  }
  // Angled cab roof visor
  trolAsm.box(PAL.tealDark, cabX, -0.015, 0.06, 0.32, 0.028, 0.40);
  const trolMesh = new THREE.Mesh(trolAsm.finish(), bodyMat);
  trolMesh.castShadow = true;
  trolleyGroup.add(trolMesh);

  const cabGlassMesh = new THREE.Mesh(new THREE.BoxGeometry(0.296, 0.155, 0.346), glassMat);
  cabGlassMesh.position.set(cabX, -0.145, 0.02);
  trolleyGroup.add(cabGlassMesh);

  // ── 5. DYNAMIC HOIST WIRE CABLES (4 corners) ────────────────────────────────
  const hoistOffsets = [
    [-0.36, -0.14],
    [ 0.36, -0.14],
    [-0.36,  0.14],
    [ 0.36,  0.14],
  ];
  const hoistMesh = new THREE.InstancedMesh(UNIT_CYL_LOW, cableMat, 4);
  hoistMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  hoistMesh.frustumCulled = false;
  group.add(hoistMesh);

  // ── 6. TELESCOPIC SPREADER + OPTIONAL SUSPENDED CONTAINER ───────────────────
  const spreaderGroup = new THREE.Group();
  group.add(spreaderGroup);

  const spAsm = createAssembly(true);
  // Main telescopic beams + end headblocks + twistlock corner housings
  for (const z of [-0.145, 0.145]) {
    spAsm.box(PAL.yellow, 0, 0, z, 0.86, 0.068, 0.056);
    spAsm.box(PAL.charcoal, 0, 0.042, z, 0.62, 0.032, 0.042);
    for (const x of [-0.42, 0.42]) {
      spAsm.box(PAL.charcoal, x, -0.025, z, 0.072, 0.058, 0.072);
      spAsm.cyl(PAL.steel, x, -0.062, z, 0.014, 0.03);
    }
  }
  for (const x of [-0.42, 0, 0.42]) {
    spAsm.box(PAL.yellow, x, 0.004, 0, 0.065, 0.064, 0.34);
  }
  // Central hydraulic power pack & rams
  spAsm.box(PAL.charcoal, 0, 0.054, 0, 0.24, 0.056, 0.15);
  for (const side of [-1, 1]) {
    spAsm.rod([-0.24, 0.064, side * 0.09], [0.24, 0.064, side * 0.09], 0.014, PAL.steel, true);
  }
  // Hoist sheave eyes on top corners
  for (const [ox, oz] of hoistOffsets) {
    spAsm.box(PAL.charcoal, ox, 0.052, oz, 0.055, 0.045, 0.045);
    spAsm.cyl(PAL.steel, ox, 0.070, oz, 0.022, 0.028, [0, 0, Math.PI / 2]);
  }
  const spreaderMesh = new THREE.Mesh(spAsm.finish(), bodyMat);
  spreaderMesh.castShadow = true;
  spreaderGroup.add(spreaderMesh);

  let suspendedContainer = null;
  let sourceBox = null;
  let destBox = null;
  let twistlockMat = null;
  if (withContainer) {
    const cTex = createSuspendedContainerTexture(opts.containerLabel || 'MAERSK', opts.containerColor || '#2c6f9e');
    const cMat = new THREE.MeshStandardMaterial({
      map: cTex,
      roughness: 0.56,
      metalness: 0.26,
    });
    const cGeo = new THREE.BoxGeometry(1.42, contH, 0.62);

    // Three mutually exclusive physical states sharing 1 geometry & 1 material (only 1 visible = 1 draw call!)
    suspendedContainer = new THREE.Mesh(cGeo, cMat);
    suspendedContainer.position.set(0, -spreaderContactY, 0);
    suspendedContainer.castShadow = true;
    suspendedContainer.receiveShadow = true;
    spreaderGroup.add(suspendedContainer);

    sourceBox = new THREE.Mesh(cGeo, cMat);
    sourceBox.position.set(sourcePos[0], sourcePos[1] + contHalfH, sourcePos[2]);
    sourceBox.castShadow = true;
    sourceBox.receiveShadow = true;
    group.add(sourceBox);

    destBox = new THREE.Mesh(cGeo, cMat);
    destBox.position.set(destPos[0], destPos[1] + contHalfH, destPos[2]);
    destBox.castShadow = true;
    destBox.receiveShadow = true;
    group.add(destBox);

    // Small spreader twistlock lock-status LED bar (amber = open, green = locked)
    twistlockMat = new THREE.MeshStandardMaterial({
      color: 0xffb336,
      emissive: 0xff9a1a,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });
    const lockLed = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.032, 0.04), twistlockMat);
    lockLed.position.set(0, 0.095, 0.09);
    spreaderGroup.add(lockLed);

    group.userData.containerState = { sourceBox, suspendedContainer, destBox };
  }

  // ── 7. DRAPED CATENARY FESTOON POWER CABLE (instanced segments!) ────────────
  const festoonSpans = 6;
  const festoonSteps = 7;
  const festoonTotal = festoonSpans * festoonSteps;
  const festoonMesh = new THREE.InstancedMesh(UNIT_CYL_LOW, cableMat, festoonTotal);
  festoonMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  festoonMesh.frustumCulled = false;
  group.add(festoonMesh);

  const festoonStartZ = backreachZ + 0.14;
  const festoonX = -0.58;
  const festoonAnchorY = portalY - 0.03;

  function updateFestoons(trolleyZ) {
    const clampedEnd = Math.max(festoonStartZ + 0.35, trolleyZ);
    const stepZ = (clampedEnd - festoonStartZ) / festoonSpans;
    const sag = Math.sqrt(Math.max(0.025, 0.72 * 0.72 - stepZ * stepZ)) * 0.44;
    let idx = 0;
    for (let s = 0; s < festoonSpans; s++) {
      let prevZ = festoonStartZ + s * stepZ;
      let prevY = festoonAnchorY;
      for (let k = 1; k <= festoonSteps; k++) {
        const u = k / festoonSteps;
        const z = festoonStartZ + (s + u) * stepZ;
        const y = festoonAnchorY - sag * 4.0 * u * (1.0 - u);
        _vA.set(festoonX, prevY, prevZ);
        _vB.set(festoonX, y, z);
        _vD.subVectors(_vB, _vA);
        const len = _vD.length();
        _vMid.addVectors(_vA, _vB).multiplyScalar(0.5);
        _qRot.setFromUnitVectors(UP, _vD.multiplyScalar(1 / Math.max(len, 1e-5)));
        _scale.set(0.011, len, 0.011);
        _m4.compose(_vMid, _qRot, _scale);
        festoonMesh.setMatrixAt(idx++, _m4);
        prevZ = z;
        prevY = y;
      }
    }
    festoonMesh.instanceMatrix.needsUpdate = true;
  }

  function updateForestays(boomAngle) {
    boomPivot.rotation.x = -boomAngle;
    boomPivot.updateMatrix();
    const co = Math.cos(boomAngle);
    const si = Math.sin(boomAngle);
    for (let i = 0; i < stayCount; i++) {
      const a = stayAnchors[i];
      const by = a.boom[1];
      const bz = a.boom[2];
      // Local boom point rotated around hinge (0, portalY+0.02, boomHingeZ) by -boomAngle on X
      const wy = portalY + 0.02 + by * co + bz * si;
      const wz = boomHingeZ + bz * co - by * si;
      _vA.set(a.head[0], a.head[1], a.head[2]);
      _vB.set(a.boom[0], wy, wz);
      _vD.subVectors(_vB, _vA);
      const len = _vD.length();
      _vMid.addVectors(_vA, _vB).multiplyScalar(0.5);
      _qRot.setFromUnitVectors(UP, _vD.multiplyScalar(1 / Math.max(len, 1e-5)));
      _scale.set(a.r, len, a.r);
      _m4.compose(_vMid, _qRot, _scale);
      stayMesh.setMatrixAt(i, _m4);
    }
    stayMesh.instanceMatrix.needsUpdate = true;
  }

  // Initial resting pose
  let currentT = 0;
  function update(t, _dt, updateOpts = {}) {
    const playing = updateOpts.playing !== false;
    const action = updateOpts.action || defaultAction;
    const timeOfDay = updateOpts.timeOfDay || 'day';
    const speed = updateOpts.speed ?? 1;
    if (typeof t === 'number' && playing) currentT = t * speed;
    else if (typeof t === 'number') currentT = t;

    const duskFactor = timeOfDay === 'blue' ? 1.0 : timeOfDay === 'golden' ? 0.55 : 0.0;
    const pulse = Math.pow(Math.max(0, Math.sin(currentT * 2.8 + 0.4)), 4);
    beaconMat.emissiveIntensity = (1.1 + duskFactor * 1.6) + pulse * (2.6 + duskFactor * 2.2);
    floodMat.emissiveIntensity = 0.25 + duskFactor * 3.1;
    glassMat.emissiveIntensity = 0.05 + duskFactor * 1.15;

    let boomAngle = 0;
    let trolleyZ = sourcePos[2];
    let spreaderY = 2.08;
    let sway = 0;
    // Mutually exclusive container state: 'source' | 'air' | 'dest'
    let boxMode = 'source';
    let lockState = 0; // 0 = open (amber), 1 = locked (green)

    const srcZ = sourcePos[2];
    const dstZ = destPos[2];
    const srcLatchY = sourcePos[1] + spreaderBottomOffset;
    const dstLatchY = destPos[1] + spreaderBottomOffset;
    const highY = 2.10;

    if (action === 'boom-stow') {
      // Smoothly pivot boom between working horizontal (0°) and stowed (48°)
      const u = 0.5 - 0.5 * Math.cos(currentT * 0.48 + phaseOffset * Math.PI * 2);
      boomAngle = THREE.MathUtils.smootherstep(u, 0.05, 0.95) * 0.84;
      trolleyZ = THREE.MathUtils.lerp(0.15, -0.35, u);
      spreaderY = 2.08;
      sway = 0.012 * Math.sin(currentT * 1.4);
      boxMode = 'source'; // Rests safely on landing pad — never pops!
      lockState = 0;
    } else if (action === 'idle-sway') {
      boomAngle = startStowed ? 0.84 : 0;
      trolleyZ = startStowed ? -0.30 : srcZ;
      spreaderY = startStowed ? 2.12 : 1.72;
      sway = 0.042 * Math.sin(currentT * 1.35 + phaseOffset * 6.28) * (0.75 + 0.25 * Math.sin(currentT * 0.4));
      boxMode = startStowed ? 'source' : 'air';
      lockState = boxMode === 'air' ? 1 : 0;
    } else {
      // 'hoist-cycle': ZERO-POP C0-continuous closed ping-pong pick & place loop
      const p = THREE.MathUtils.euclideanModulo(currentT * 0.095 + phaseOffset, 1.0);

      if (p < 0.09) {
        // Descend empty spreader at srcZ to kiss top of sourceBox
        const u = THREE.MathUtils.smootherstep(p, 0.0, 0.09);
        trolleyZ = srcZ;
        spreaderY = THREE.MathUtils.lerp(highY, srcLatchY, u);
        boxMode = 'source';
      } else if (p < 0.15) {
        // Latch dwell motionless in exact contact: atomic swap at p = 0.12!
        trolleyZ = srcZ;
        spreaderY = srcLatchY;
        boxMode = p < 0.12 ? 'source' : 'air';
        lockState = p < 0.12 ? 0 : 1;
      } else if (p < 0.24) {
        // Lift container straight up off source pad
        const u = THREE.MathUtils.smootherstep(p, 0.15, 0.24);
        trolleyZ = srcZ;
        spreaderY = THREE.MathUtils.lerp(srcLatchY, highY, u);
        boxMode = 'air';
        lockState = 1;
      } else if (p < 0.38) {
        // Traverse loaded container to quay lane destPos
        const u = THREE.MathUtils.smootherstep(p, 0.24, 0.38);
        trolleyZ = THREE.MathUtils.lerp(srcZ, dstZ, u);
        spreaderY = highY;
        sway = Math.sin(u * Math.PI * 2) * 0.024 * (1 - u * 0.3);
        boxMode = 'air';
        lockState = 1;
      } else if (p < 0.46) {
        // Lower loaded container until bottom physically kisses dest pad
        const u = THREE.MathUtils.smootherstep(p, 0.38, 0.46);
        trolleyZ = dstZ;
        spreaderY = THREE.MathUtils.lerp(highY, dstLatchY, u);
        boxMode = 'air';
        lockState = 1;
      } else if (p < 0.52) {
        // Unlatch dwell motionless in exact contact: atomic swap at p = 0.49!
        trolleyZ = dstZ;
        spreaderY = dstLatchY;
        boxMode = p < 0.49 ? 'air' : 'dest';
        lockState = p < 0.49 ? 1 : 0;
      } else if (p < 0.57) {
        // Lift empty spreader briefly above resting destBox
        const u = THREE.MathUtils.smootherstep(p, 0.52, 0.57);
        trolleyZ = dstZ;
        spreaderY = THREE.MathUtils.lerp(dstLatchY, highY * 0.85, u);
        boxMode = 'dest';
      } else if (p < 0.62) {
        // Return leg: descend onto destBox
        const u = THREE.MathUtils.smootherstep(p, 0.57, 0.62);
        trolleyZ = dstZ;
        spreaderY = THREE.MathUtils.lerp(highY * 0.85, dstLatchY, u);
        boxMode = 'dest';
      } else if (p < 0.67) {
        // Re-latch dwell motionless on destBox: atomic swap at p = 0.645!
        trolleyZ = dstZ;
        spreaderY = dstLatchY;
        boxMode = p < 0.645 ? 'dest' : 'air';
        lockState = p < 0.645 ? 0 : 1;
      } else if (p < 0.74) {
        // Lift straight up from dest pad
        const u = THREE.MathUtils.smootherstep(p, 0.67, 0.74);
        trolleyZ = dstZ;
        spreaderY = THREE.MathUtils.lerp(dstLatchY, highY, u);
        boxMode = 'air';
        lockState = 1;
      } else if (p < 0.86) {
        // Traverse loaded container back over ship sourcePos
        const u = THREE.MathUtils.smootherstep(p, 0.74, 0.86);
        trolleyZ = THREE.MathUtils.lerp(dstZ, srcZ, u);
        spreaderY = highY;
        sway = Math.sin(u * Math.PI * 2) * 0.022 * (1 - u * 0.3);
        boxMode = 'air';
        lockState = 1;
      } else if (p < 0.92) {
        // Lower loaded container to kiss source pad
        const u = THREE.MathUtils.smootherstep(p, 0.86, 0.92);
        trolleyZ = srcZ;
        spreaderY = THREE.MathUtils.lerp(highY, srcLatchY, u);
        boxMode = 'air';
        lockState = 1;
      } else {
        // Unlatch dwell at source pad (swap at p = 0.945!) then lift back to highY at p = 1.0
        const u = THREE.MathUtils.smootherstep(p, 0.955, 1.0);
        trolleyZ = srcZ;
        spreaderY = THREE.MathUtils.lerp(srcLatchY, highY, u);
        boxMode = p < 0.945 ? 'air' : 'source';
        lockState = p < 0.945 ? 1 : 0;
      }
    }

    if (withContainer) {
      sourceBox.visible = boxMode === 'source';
      suspendedContainer.visible = boxMode === 'air';
      destBox.visible = boxMode === 'dest';
      if (twistlockMat) {
        if (lockState === 1) {
          twistlockMat.color.setHex(0x3bff9c);
          twistlockMat.emissive.setHex(0x16db6d);
        } else {
          twistlockMat.color.setHex(0xffb336);
          twistlockMat.emissive.setHex(0xff9a1a);
        }
      }
    }

    updateForestays(boomAngle);
    updateFestoons(trolleyZ);

    // Update trolley position cleanly along horizontal girder/boom
    trolleyGroup.position.set(0, portalY - 0.06, trolleyZ);

    // Update spreader with subtle cable pendulum sway
    const hangLen = Math.max(0.45, portalY - 0.06 - spreaderY);
    const sz = trolleyZ + Math.sin(sway) * hangLen;
    _qSway.setFromAxisAngle(_xAxis, sway);
    spreaderGroup.position.set(0, spreaderY, sz);
    spreaderGroup.quaternion.copy(_qSway);
    spreaderGroup.updateMatrix();
    _mSpreader.copy(spreaderGroup.matrix);

    // Update 4 taut hoist wire ropes between trolley drums & spreader eyes
    for (let k = 0; k < 4; k++) {
      const [ox, oz] = hoistOffsets[k];
      _vA.set(ox, portalY - 0.05, trolleyZ + oz);
      _vB.set(ox, 0.070, oz).applyMatrix4(_mSpreader);
      _vD.subVectors(_vB, _vA);
      const len = _vD.length();
      _vMid.addVectors(_vA, _vB).multiplyScalar(0.5);
      _qRot.setFromUnitVectors(UP, _vD.multiplyScalar(1 / Math.max(len, 1e-5)));
      _scale.set(0.0085, len, 0.0085);
      _m4.compose(_vMid, _qRot, _scale);
      hoistMesh.setMatrixAt(k, _m4);
    }
    hoistMesh.instanceMatrix.needsUpdate = true;
  }

  // Apply frame 0 immediately so bounding box & initial view are crisp
  update(0, 0, { playing: false, action: defaultAction, timeOfDay: opts.timeOfDay || 'day' });

  const animations = [
    { id: 'hoist-cycle', label: 'Hoist Cycle', description: 'Trolley rolls out over ship, lowers spreader, latches container, lifts & returns to quay.' },
    { id: 'boom-stow', label: 'Boom Stow', description: 'Boom pivots smoothly on hinge pin up to 48° stowed angle with live taut forestays.' },
    { id: 'idle-sway', label: 'Idle Sway', description: 'Gentle harbor wind sway on spreader cables and pulsing aviation warning beacon.' },
  ];

  const meta = {
    id: `gantry`,
    name: `STS Gantry Crane #${numberStr}`,
    category: 'Cranes & Shore',
    description: 'Rejigged ship-to-shore quayside gantry crane matching src/harbor/gantry.js rail gauge (1.60m), height (~4.62m apex), and boom outreach (3.92m), with zero-pop continuous pick-and-place.',
    fixes: [
      'Replaced mid-air pop visibility with continuous zero-pop pick-and-place state machine (source pad ↔ spreader ↔ dest pad)',
      'Twistlock status LED flashes amber→green during motionless contact latch/unlatch dwells',
      'Slim K-truss boom with chevron tip bumper, articulated bogies on recessed crane rails & dynamic taut forestays',
      'Detailed louvered machinery house, rooftop AC units, switchback stairway, glazed cab & draped catenary festoon cable',
      'Configurable sourcePos, destPos, showPads & phaseOffset so multiple cranes work out-of-sync smoothly',
    ],
    perfNotes: 'Static frame & boom merged by material with vertex colors; forestays, hoist cables & festoons instanced; 1 active container draw call (~14–16 calls total, ~9.1k tris).',
    cameraOffset: [5.4, 3.6, 5.8],
    targetOffset: [0, 2.0, 0.85],
    originalTris: 4120,
    originalCalls: 11,
  };

  return { group, update, animations, meta };
}

export function buildGantryAssets() {
  return [
    buildGantryCrane({ number: '06', withContainer: true, action: 'hoist-cycle' }),
  ];
}
