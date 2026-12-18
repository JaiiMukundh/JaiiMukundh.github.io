import * as THREE from 'three';
import { createMetalTextures } from './texturesV2.js';
import { buildContainerStack } from './containersV2.js';

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

/**
 * Sleek modern feeder container ship profile.
 * Scale matches harbor berth: LOA = 10.8u (x in [-5.4, +5.4], bulb to +5.86),
 * beam = 1.72u (half-beam = 0.86), draft = 0.60u, waterline at y = 0.
 */
export function shipHalfBeamAtU(u) {
  const B = 0.86;
  if (u < 0.22) {
    return B * (0.44 + 0.56 * Math.sin((Math.PI * 0.5 * u) / 0.22));
  }
  if (u <= 0.66) return B;
  return B * Math.pow(Math.cos((Math.PI * 0.5 * (u - 0.66)) / 0.34), 0.78);
}

function hullPoint(u, v, side) {
  let x = -5.4 + 10.8 * u;
  const W = shipHalfBeamAtU(u);

  // Sweeping modern sheer rising modestly aft and sharply into flared clipper bow
  const yDeck = 0.46 + 0.07 * (1 - smoothstep(0.0, 0.18, u)) + 0.34 * smoothstep(0.72, 0.99, u);
  const yKeel = -0.60 + 0.42 * (1 - smoothstep(0.02, 0.22, u));

  const p = 4.4 * smoothstep(0.0, 0.24, u) * (1 - 0.70 * smoothstep(0.66, 0.98, u)) + 1.35;
  const xi = Math.pow(Math.max(0, 1 - Math.pow(1 - v, p)), 1 / p);
  const eta = Math.pow(v, 1.1);

  // Pronounced clipper bow flare above waterline
  const flare = 0.28 * v * v * smoothstep(0.62, 0.95, u) * (1 - smoothstep(0.95, 1.0, u));
  let z = side * (W * xi + flare);
  const y = yKeel + (yDeck - yKeel) * eta;

  // Sculpted hydrodynamic bulbous bow peeking right around waterline
  if (u > 0.87 && v > 0.08 && v < 0.56) {
    const tu = (u - 0.87) / 0.13;
    const tv = Math.exp(-Math.pow((v - 0.30) / 0.15, 2));
    const bulb = Math.sin(Math.PI * tu) * tv;
    x += 0.48 * bulb;
    z += side * 0.13 * bulb;
  }

  return [x, y, z];
}

function buildLoftedHullGeometry(nu = 46, nv = 12) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const stride = nv + 1;

  for (const side of [1, -1]) {
    const base = positions.length / 3;
    for (let iu = 0; iu <= nu; iu++) {
      const u = iu / nu;
      for (let iv = 0; iv <= nv; iv++) {
        const v = iv / nv;
        const [x, y, z] = hullPoint(u, v, side);
        positions.push(x, y, z);
        const vWorld = Math.max(0.01, Math.min(0.99, (y + 0.60) / 1.48));
        uvs.push(u, vWorld * 0.5 + (side > 0 ? 0.5 : 0));
      }
    }
    for (let iu = 0; iu < nu; iu++) {
      for (let iv = 0; iv < nv; iv++) {
        const a = base + iu * stride + iv;
        const b = base + (iu + 1) * stride + iv;
        const c = base + (iu + 1) * stride + (iv + 1);
        const d = base + iu * stride + (iv + 1);
        if (side > 0) indices.push(a, b, d, b, c, d);
        else indices.push(a, d, b, b, d, c);
      }
    }
  }

  // Tapered stern transom cap
  const sternBase = positions.length / 3;
  for (let iv = 0; iv <= nv; iv++) {
    const v = iv / nv;
    const pPos = hullPoint(0, v, 1);
    const pNeg = hullPoint(0, v, -1);
    const vWorld = Math.max(0.01, Math.min(0.99, (pPos[1] + 0.60) / 1.48));
    positions.push(pPos[0], pPos[1], pPos[2], pNeg[0], pNeg[1], pNeg[2]);
    uvs.push(0.01, 0.5 + vWorld * 0.5, 0.025, 0.5 + vWorld * 0.5);
  }
  for (let iv = 0; iv < nv; iv++) {
    const a = sternBase + iv * 2;
    const b = sternBase + iv * 2 + 1;
    const c = sternBase + (iv + 1) * 2 + 1;
    const d = sternBase + (iv + 1) * 2;
    indices.push(a, d, b, b, d, c);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildMainDeckGeometry(nu = 40) {
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let iu = 0; iu <= nu; iu++) {
    const u = iu / nu;
    const pPos = hullPoint(u, 1, 1);
    const pNeg = hullPoint(u, 1, -1);
    positions.push(pPos[0], pPos[1], pPos[2], pNeg[0], pNeg[1], pNeg[2]);
    uvs.push(u * 4, 1, u * 4, 0);
  }
  for (let iu = 0; iu < nu; iu++) {
    const a = iu * 2, b = a + 1, c = (iu + 1) * 2 + 1, d = (iu + 1) * 2;
    indices.push(a, d, b, b, d, c);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function mergeBucket(parts, withColors = false) {
  const pos = [];
  const norm = [];
  const uv = [];
  const col = [];
  let total = 0;
  for (const p of parts) {
    const g = p.geometry.index ? p.geometry.toNonIndexed() : p.geometry.clone();
    g.applyMatrix4(p.matrix);
    const pa = g.getAttribute('position');
    const na = g.getAttribute('normal');
    const ua = g.getAttribute('uv');
    pos.push(pa.array);
    norm.push(na ? na.array : new Float32Array(pa.count * 3));
    uv.push(ua ? ua.array : new Float32Array(pa.count * 2));
    if (withColors) {
      const ca = new Float32Array(pa.count * 3);
      const c = p.color || [1, 1, 1];
      for (let i = 0; i < pa.count; i++) {
        ca[i * 3] = c[0];
        ca[i * 3 + 1] = c[1];
        ca[i * 3 + 2] = c[2];
      }
      col.push(ca);
    }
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
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(outP, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(outN, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(outU, 2));
  if (withColors) {
    const outC = new Float32Array(total * 3);
    let oc = 0;
    for (let i = 0; i < col.length; i++) {
      outC.set(col[i], oc);
      oc += col[i].length;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(outC, 3));
  }
  return geo;
}

let cachedShipHullTex = null;
function createShipHullTextures() {
  if (cachedShipHullTex) return cachedShipHullTex;

  const W = 2048;
  const rowH = 256;
  const H = rowH * 2;
  const cMap = document.createElement('canvas'); cMap.width = W; cMap.height = H;
  const g = cMap.getContext('2d');
  const cRough = document.createElement('canvas'); cRough.width = W; cRough.height = H;
  const rg = cRough.getContext('2d');
  const cBump = document.createElement('canvas'); cBump.width = W; cBump.height = H;
  const bg = cBump.getContext('2d');

  const yAt = (y) => ((0.88 - y) / 1.48) * rowH;

  // Bold weathered slate-navy topsides
  const navy = g.createLinearGradient(0, 0, 0, yAt(0.06));
  navy.addColorStop(0, '#325a82');
  navy.addColorStop(0.45, '#193654');
  navy.addColorStop(1, '#0d2036');
  g.fillStyle = navy;
  g.fillRect(0, 0, W, rowH);

  // Crisp white waterline pinstripe
  g.fillStyle = '#f3ede0';
  g.fillRect(0, yAt(0.088), W, yAt(0.056) - yAt(0.088));

  // Bold coral-orange/crimson anti-fouling boot-top & lower hull
  const boot = g.createLinearGradient(0, yAt(0.056), 0, rowH);
  boot.addColorStop(0, '#c84b2c');
  boot.addColorStop(0.32, '#962f24');
  boot.addColorStop(1, '#551713');
  g.fillStyle = boot;
  g.fillRect(0, yAt(0.056), W, rowH - yAt(0.056));

  // Roughness: matte dry freeboard, glossy wet waterline
  const rw = rg.createLinearGradient(0, 0, 0, rowH);
  rw.addColorStop(0, '#bcbcbc');
  rw.addColorStop(0.54, '#929292');
  rw.addColorStop(0.68, '#464646');
  rw.addColorStop(1, '#686868');
  rg.fillStyle = rw;
  rg.fillRect(0, 0, W, rowH);

  // Staggered welded steel hull plating & rivet bump
  bg.fillStyle = '#808080';
  bg.fillRect(0, 0, W, rowH);
  for (let row = 0; row < 8; row++) {
    const py = row * 32;
    for (let col = -1; col < 20; col++) {
      const px = col * 112 + (row % 2) * 56;
      const shade = ((col * 17 + row * 31) & 7) / 7;
      g.fillStyle = shade < 0.5 ? 'rgba(6,16,28,0.06)' : 'rgba(220,235,248,0.045)';
      g.fillRect(px + 1, py + 1, 110, 30);
      g.fillStyle = 'rgba(4,12,20,0.16)';
      g.fillRect(px, py, 112, 1);
      g.fillRect(px, py, 1, 32);
      bg.fillStyle = '#5c5c5c';
      bg.fillRect(px, py, 112, 1.5);
      bg.fillRect(px, py, 1.5, 32);
      bg.fillStyle = '#a4a4a4';
      bg.fillRect(px + 2, py + 2, 108, 1);
    }
  }

  // Crisp gold-amber sheer stripe curving up toward forecastle
  g.strokeStyle = '#df6528';
  g.lineWidth = 4.2;
  g.beginPath();
  for (let i = 0; i <= 80; i++) {
    const u = i / 80;
    const ys = yAt(0.40 + 0.06 * (1 - smoothstep(0, 0.18, u)) + 0.34 * smoothstep(0.72, 0.99, u));
    if (i === 0) g.moveTo(0, ys);
    else g.lineTo(u * W, ys);
  }
  g.stroke();

  // Subtle weathered scupper runs
  for (let i = 0; i < 28; i++) {
    const u = 0.04 + i * 0.032;
    const x = u * W;
    const y0 = yAt(0.45 + 0.32 * smoothstep(0.72, 0.99, u));
    const len = 14 + ((i * 23) % 38);
    const gr = g.createLinearGradient(0, y0, 0, y0 + len);
    gr.addColorStop(0, 'rgba(110,50,30,0.44)');
    gr.addColorStop(1, 'rgba(110,50,30,0)');
    g.fillStyle = gr;
    g.fillRect(x - 1.5, y0, 3, len);
  }

  // Duplicate broadside
  for (const c of [cMap, cRough, cBump]) {
    c.getContext('2d').drawImage(c, 0, 0, W, rowH, 0, rowH, W, rowH);
  }

  // Unobstructed branding on both flanks
  for (let row = 0; row < 2; row++) {
    const stamp = (u, y, fn) => {
      g.save();
      g.translate(W * u, row * rowH + yAt(y));
      g.scale(row ? -1 : 1, 1);
      fn();
      g.restore();
    };
    stamp(0.815, 0.315, () => {
      g.fillStyle = '#f5f0e3';
      g.font = '800 26px Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('M/V MALABAR', 0, 0);
    });
    stamp(0.145, 0.25, () => {
      g.fillStyle = '#e0e6ec';
      g.font = '700 15px monospace';
      g.textAlign = 'center';
      g.fillText('IMO 9482710', 0, 0);
      g.font = '600 10px Arial, sans-serif';
      g.fillText('VISAKHAPATNAM', 0, 14);
    });
    stamp(0.50, 0.175, () => {
      g.strokeStyle = '#f0eadb';
      g.lineWidth = 2.2;
      g.beginPath();
      g.arc(0, 0, 8, 0, Math.PI * 2);
      g.moveTo(-16, 0); g.lineTo(19, 0);
      g.moveTo(19, -7); g.lineTo(19, 7);
      g.stroke();
    });
    for (const u of [0.055, 0.91]) {
      stamp(u, 0.34, () => {
        g.fillStyle = '#f0eadb';
        g.font = '700 10px monospace';
        for (let k = 0; k < 5; k++) {
          g.fillRect(0, k * 11, 5, 1.4);
          g.fillText(String(10 - k * 2).padStart(2, '0'), 7, k * 11 + 3);
        }
      });
    }
  }

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = 4;
  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.anisotropy = 4;

  cachedShipHullTex = { map, roughnessMap, bumpMap };
  return cachedShipHullTex;
}

let cachedGlowTex = null;
function createGlowSpriteTex() {
  if (cachedGlowTex) return cachedGlowTex;
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1.0)');
  grad.addColorStop(0.28, 'rgba(255,255,255,0.55)');
  grad.addColorStop(1, 'rgba(255,255,255,0.0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  cachedGlowTex = new THREE.CanvasTexture(c);
  cachedGlowTex.colorSpace = THREE.SRGBColorSpace;
  return cachedGlowTex;
}

function createExhaustPlume() {
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 }, uPower: { value: 0.45 } },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uPower;
      varying vec2 vCoord;
      varying float vAge;
      varying float vSeed;
      void main() {
        float id = float(gl_InstanceID);
        vSeed = fract(id * 0.6180339);
        vAge = fract(uTime * (0.14 + uPower * 0.18) + id / 22.0);
        float bend = vAge * vAge;
        vec3 off = vec3(
          -vAge * (1.05 + uPower * 1.55) - bend * (0.45 + uPower * 0.7),
          vAge * (0.98 - uPower * 0.18) + 0.04 * sin(uTime * 1.4 + id) * vAge,
          (mod(id, 2.0) - 0.5) * 0.16 + vAge * 0.11 * sin(id * 5.3 + vAge * 4.0)
        );
        vec4 mvCenter = modelViewMatrix * vec4(off, 1.0);
        float sz = (0.08 + vAge * 0.62) * (0.78 + uPower * 0.42);
        mvCenter.xy += position.xy * sz * vec2(1.36, 1.0);
        vCoord = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * mvCenter;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vCoord;
      varying float vAge;
      varying float vSeed;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(43.71, 17.13))) * 4375.32); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
      }
      void main() {
        vec2 p = vCoord * 2.1 + vSeed * 12.0 + vAge;
        float wisp = 0.65 * noise(p) + 0.35 * noise(p * 2.6);
        float d = 1.0 - smoothstep(0.14, 0.96, length(vCoord) + (wisp - 0.5) * 0.7);
        float alpha = d * 0.18 * smoothstep(0.0, 0.12, vAge) * (1.0 - smoothstep(0.22, 1.0, vAge));
        vec3 col = mix(vec3(0.24, 0.27, 0.31), vec3(0.76, 0.74, 0.70), wisp);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  const geo = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1));
  geo.instanceCount = 22;
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(-4.82, 2.38, 0);
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  return { mesh, material };
}

function createShipWakeCards() {
  const geo = new THREE.PlaneGeometry(14.8, 4.2, 16, 4);
  geo.rotateX(-Math.PI / 2);
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 }, uStrength: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uStrength;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
      }
      void main() {
        float x = vUv.x;
        float y = (vUv.y - 0.5) * 2.0;
        float ay = abs(y);
        float aft = max(0.0, 0.87 - x);
        float spread = 0.22 + aft * 0.82;
        float crest = exp(-pow((ay - spread) / 0.13, 2.0)) * smoothstep(0.0, 0.05, aft) * (1.0 - smoothstep(0.45, 0.92, aft));
        float wash = exp(-ay * ay * 30.0) * smoothstep(0.42, 0.14, x) * smoothstep(0.0, 0.12, x);
        float bowCurl = exp(-pow(x - 0.82, 2.0) * 110.0) * exp(-pow(ay - 0.14, 2.0) * 40.0);
        float n = noise(vec2(x * 22.0 + uTime * 2.4, y * 10.0)) * 0.65 +
                  noise(vec2(x * 48.0 + uTime * 4.0, y * 20.0)) * 0.35;
        float foam = (crest * 0.85 + wash * 0.72 + bowCurl * 1.15) * (0.45 + 0.75 * n);
        float alpha = clamp(foam * uStrength * 0.74, 0.0, 0.74);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(vec3(0.90, 0.95, 0.98), alpha);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(-1.5, 0.025, 0);
  mesh.renderOrder = 3;
  mesh.castShadow = false;
  return { mesh, material };
}

/**
 * Build lean stylized modern feeder container ship (M/V MALABAR).
 * Target: <= 18 draw calls, <= 28k geometry tris, waterline at y = 0.
 */
export function buildShip(opts = {}) {
  const root = new THREE.Group();
  root.name = 'ContainerShipV2';

  const vessel = new THREE.Group();
  vessel.name = 'VesselBody';
  root.add(vessel);

  const hullTex = createShipHullTextures();
  const paintedTex = createMetalTextures('painted');

  const matHull = new THREE.MeshStandardMaterial({
    map: hullTex.map,
    roughnessMap: hullTex.roughnessMap,
    bumpMap: hullTex.bumpMap,
    bumpScale: 0.016,
    roughness: 0.82,
    metalness: 0.28,
    envMapIntensity: 1.05,
  });

  const matWhite = new THREE.MeshStandardMaterial({
    color: 0xf1ede4,
    map: paintedTex.map,
    roughness: 0.52,
    metalness: 0.14,
  });

  const matDark = new THREE.MeshStandardMaterial({
    color: 0x222c37,
    roughness: 0.62,
    metalness: 0.38,
  });

  const matSteel = new THREE.MeshStandardMaterial({
    color: 0x9aa6b2,
    roughness: 0.38,
    metalness: 0.72,
  });

  const matGlass = new THREE.MeshStandardMaterial({
    color: 0x10283d,
    roughness: 0.1,
    metalness: 0.58,
    envMapIntensity: 1.75,
  });

  const matWindow = new THREE.MeshStandardMaterial({
    color: 0x364a5d,
    emissive: 0xffb862,
    emissiveIntensity: 0.1,
    roughness: 0.22,
    metalness: 0.2,
  });

  const matOrange = new THREE.MeshStandardMaterial({
    color: 0xe46224,
    roughness: 0.42,
    metalness: 0.14,
  });

  const matNavEmissive = new THREE.MeshBasicMaterial({ vertexColors: true });

  // 1. Sleek lofted hull (casts shadow)
  const hullMesh = new THREE.Mesh(buildLoftedHullGeometry(46, 12), matHull);
  hullMesh.castShadow = true;
  hullMesh.receiveShadow = true;
  vessel.add(hullMesh);

  // Buckets: keep shadow casting ONLY on big silhouette groups (white super, orange funnel/boats)
  const buckets = new Map();
  const navParts = [];
  const objTmp = new THREE.Object3D();
  const upVec = new THREE.Vector3(0, 1, 0);
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 7);

  const addPart = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    objTmp.position.set(x, y, z);
    objTmp.rotation.set(rx, ry, rz);
    objTmp.scale.set(sx, sy, sz);
    objTmp.updateMatrix();
    let list = buckets.get(mat);
    if (!list) { list = []; buckets.set(mat, list); }
    list.push({ geometry: geo, matrix: objTmp.matrix.clone() });
  };
  const addBox = (mat, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) =>
    addPart(unitBox, mat, x, y, z, rx, ry, rz, w, h, d);
  const addRod = (mat, a, b, r) => {
    const A = new THREE.Vector3(a[0], a[1], a[2]);
    const B = new THREE.Vector3(b[0], b[1], b[2]);
    const d = B.clone().sub(A);
    const len = d.length();
    if (len < 1e-4) return;
    const mid = A.add(B).multiplyScalar(0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(upVec, d.normalize());
    const e = new THREE.Euler().setFromQuaternion(q);
    addPart(unitCyl, mat, mid.x, mid.y, mid.z, e.x, e.y, e.z, r, len, r);
  };
  const addNav = (color, x, y, z, w, h, d) => {
    objTmp.position.set(x, y, z);
    objTmp.rotation.set(0, 0, 0);
    objTmp.scale.set(w, h, d);
    objTmp.updateMatrix();
    navParts.push({ geometry: unitBox, matrix: objTmp.matrix.clone(), color });
  };

  // Main deck + 7 cellular cargo hatch covers (top cleanly at y = 0.562)
  addPart(buildMainDeckGeometry(40), matDark, 0, 0.002, 0);
  for (let b = 0; b < 7; b++) {
    const hx = -2.45 + b * 0.96;
    addBox(matDark, hx, 0.505, 0, 0.89, 0.074, 1.56);
    addBox(matSteel, hx, 0.552, 0, 0.87, 0.02, 1.52);
  }

  // Lean open lashing bridges between cargo bays (slim structural uprights, no heavy clutter)
  for (let i = 0; i < 6; i++) {
    const bx = -1.97 + i * 0.96;
    for (const z of [-0.79, 0, 0.79]) {
      addBox(matSteel, bx, 0.90, z, 0.028, 0.68, 0.028);
    }
    addBox(matSteel, bx, 0.88, 0, 0.032, 0.02, 1.60);
    addBox(matSteel, bx, 1.21, 0, 0.032, 0.02, 1.60);
  }

  // Crisp sheer-following gunwale coaming & slim safety rails
  for (const side of [-1, 1]) {
    const segs = 20;
    for (let i = 0; i < segs; i++) {
      const u1 = i / segs;
      const u2 = (i + 1) / segs;
      const [x1, y1, z1] = hullPoint(u1, 1, side);
      const [x2, y2, z2] = hullPoint(u2, 1, side);
      if (i < 3 || i >= 16) {
        addRod(matDark, [x1, y1 + 0.07, z1 * 0.99], [x2, y2 + 0.07, z2 * 0.99], 0.042);
        addRod(matSteel, [x1, y1 + 0.145, z1 * 0.985], [x2, y2 + 0.145, z2 * 0.985], 0.011);
      } else {
        addRod(matWhite, [x1, y1 + 0.16, z1], [x2, y2 + 0.16, z2], 0.0085);
        addRod(matSteel, [x1, y1 + 0.085, z1], [x2, y2 + 0.085, z2], 0.006);
        if (i % 2 === 0) addRod(matWhite, [x1, y1, z1], [x1, y1 + 0.16, z1], 0.0075);
      }
    }
  }

  // Bold V-shaped forecastle breakwater wave shield ahead of Bay 6
  for (const side of [-1, 1]) {
    addBox(matDark, 3.92, 0.72, side * 0.34, 0.055, 0.32, 0.70, 0, side * -0.22, -0.2);
    addBox(matOrange, 3.93, 0.89, side * 0.34, 0.075, 0.032, 0.72, 0, side * -0.22, 0);
  }

  // =========================================================================
  // Modern Swept-Back Architectural Bridge Superstructure (NOT wedding cake!)
  // =========================================================================
  const makeDeckShape = (w, d, fwd = 0.18, aft = 0.06) => {
    const sh = new THREE.Shape();
    sh.moveTo(-w / 2 + aft, -d / 2);
    sh.lineTo(w / 2 - fwd, -d / 2);
    sh.lineTo(w / 2, -d / 2 + fwd);
    sh.lineTo(w / 2, d / 2 - fwd);
    sh.lineTo(w / 2 - fwd, d / 2);
    sh.lineTo(-w / 2 + aft, d / 2);
    sh.lineTo(-w / 2, d / 2 - aft);
    sh.lineTo(-w / 2, -d / 2 + aft);
    sh.closePath();
    return sh;
  };

  // 2 tall sleek sculpted accommodation blocks + sweeping bridge crown
  const tiers = [
    { x: -3.96, y: 0.48, h: 0.48, w: 1.24, d: 1.46, fwd: 0.20 },
    { x: -3.86, y: 0.98, h: 0.44, w: 1.04, d: 1.30, fwd: 0.18 },
  ];
  tiers.forEach((t, fi) => {
    const ext = new THREE.ExtrudeGeometry(makeDeckShape(t.w, t.d, t.fwd), {
      depth: t.h, bevelEnabled: false,
    });
    ext.rotateX(-Math.PI / 2);
    addPart(ext, matWhite, t.x, t.y, 0);

    // Bold dark architectural fascia ribbon tying levels together horizontally
    addBox(matDark, t.x + 0.02, t.y + t.h - 0.015, 0, t.w + 0.04, 0.036, t.d + 0.04);

    // Continuous sleek recessed window bands (lit warmly at golden/blue hour!)
    const fx = t.x + t.w / 2 + 0.01;
    const span = t.d - t.fwd * 2.0;
    addBox(matDark, fx - 0.008, t.y + t.h * 0.56, 0, 0.02, 0.13, span + 0.04);
    addBox(fi === 1 ? matWindow : matGlass, fx + 0.004, t.y + t.h * 0.56, 0, 0.01, 0.095, span);
    for (let m = -2; m <= 2; m++) {
      addBox(matWhite, fx + 0.01, t.y + t.h * 0.56, m * (span / 5), 0.014, 0.12, 0.02);
    }

    for (const s of [-1, 1]) {
      const sz = s * (t.d / 2 + 0.01);
      const sLen = t.w - t.fwd - 0.12;
      addBox(matDark, t.x - 0.04, t.y + t.h * 0.56, sz - s * 0.008, sLen + 0.04, 0.13, 0.02);
      addBox(matWindow, t.x - 0.04, t.y + t.h * 0.56, sz + s * 0.004, sLen, 0.095, 0.01);
      for (const dx of [-0.26, 0, 0.26]) {
        addBox(matWhite, t.x - 0.04 + dx, t.y + t.h * 0.56, sz + s * 0.01, 0.022, 0.12, 0.014);
      }
      // Subtle exterior companionway diagonal stringer
      addRod(matSteel, [t.x - 0.42, t.y + 0.06, sz + s * 0.04], [t.x - 0.08, t.y + t.h + 0.04, sz + s * 0.04], 0.014);
    }
  });

  // Dramatic Wide Wrap-Around Panoramic Navigation Bridge
  const bY = 1.44;
  addBox(matDark, -3.72, bY + 0.04, 0, 0.90, 0.07, 2.08);
  addBox(matWhite, -3.72, bY + 0.10, 0, 0.86, 0.055, 2.02);
  // Swept-forward panoramic glass ribbon
  addBox(matGlass, -3.66, bY + 0.25, 0, 0.72, 0.22, 1.88);
  addBox(matGlass, -3.28, bY + 0.255, 0, 0.028, 0.215, 1.86, 0, 0, -0.24);
  addBox(matWindow, -3.44, bY + 0.22, 0, 0.08, 0.085, 1.56); // interior helm console glow
  // Crisp thin mullions across panoramic glass
  for (let i = -3; i <= 3; i++) {
    addBox(matWhite, -3.27, bY + 0.255, i * 0.26, 0.026, 0.225, 0.018, 0, 0, -0.24);
  }
  // Flared overhanging cantilevered visor brow
  addBox(matWhite, -3.68, bY + 0.39, 0, 0.98, 0.055, 2.16);
  addBox(matOrange, -3.20, bY + 0.39, 0, 0.032, 0.042, 1.24); // crisp orange bridge-brow stripe!
  addBox(matDark, -3.66, bY + 0.36, 0, 0.92, 0.016, 2.12);

  // Wing diagonal struts, side mullions, lifebuoys & nav lights
  const buoyGeo = new THREE.TorusGeometry(0.052, 0.014, 6, 12);
  for (const s of [-1, 1]) {
    addRod(matWhite, [-3.78, 1.20, s * 0.56], [-3.72, bY + 0.02, s * 0.98], 0.028);
    addBox(matDark, -3.46, bY + 0.16, s * 1.03, 0.10, 0.072, 0.056);
    addNav(s > 0 ? [0.15, 1.0, 0.45] : [1.0, 0.18, 0.12], -3.42, bY + 0.16, s * 1.06, 0.058, 0.044, 0.026);
    addPart(buoyGeo, matOrange, -3.98, bY + 0.12, s * 0.99, 0, Math.PI / 2, 0);
  }

  // Streamlined Raked Aero Funnel (bold coral-orange + white pinstripe + charcoal soot crown)
  const funnelShape = new THREE.Shape();
  funnelShape.moveTo(-0.26, -0.15);
  funnelShape.quadraticCurveTo(0.28, -0.20, 0.38, 0);
  funnelShape.quadraticCurveTo(0.28, 0.20, -0.26, 0.15);
  funnelShape.quadraticCurveTo(-0.36, 0, -0.26, -0.15);

  const funnelBand = (mat, yBot, yTop, sc = 1) => {
    const g = new THREE.ExtrudeGeometry(funnelShape, { depth: yTop - yBot, bevelEnabled: false, curveSegments: 8 });
    g.rotateX(-Math.PI / 2);
    const yMid = (yBot + yTop) * 0.5;
    addPart(g, mat, -4.56 - (yMid - 1.2) * 0.28, yBot, 0, 0, 0, 0.26, sc, 1, sc);
  };
  funnelBand(matDark, 0.54, 1.48, 1.06);
  funnelBand(matOrange, 1.48, 2.02, 1.03);
  funnelBand(matWhite, 2.02, 2.08, 1.02);
  funnelBand(matDark, 2.08, 2.28, 1.04);

  for (const s of [-1, 1]) {
    addBox(matDark, -4.60, 1.32, s * 0.21, 0.28, 0.22, 0.024, 0, 0, 0.26);
    addPart(unitCyl, matSteel, -4.83, 2.31, s * 0.09, 0, 0, 0.18, 0.062, 0.14, 0.062);
    addPart(unitCyl, matDark, -4.86, 2.38, s * 0.09, 0, 0, 0.18, 0.05, 0.05, 0.05);
  }

  // Sculptural Tapered A-Frame Radar Mast & SATCOM Domes
  addRod(matWhite, [-3.74, 1.86, 0], [-3.78, 2.86, 0], 0.032);
  addRod(matSteel, [-4.06, 2.52, 0], [-3.48, 2.52, 0], 0.014);
  for (const s of [-1, 1]) {
    addRod(matWhite, [-3.98, 1.88, s * 0.20], [-3.78, 2.66, 0], 0.018);
  }
  addNav([1.0, 0.94, 0.78], -3.78, 2.89, 0, 0.055, 0.055, 0.055);
  const domeGeo = new THREE.SphereGeometry(0.088, 10, 7);
  for (const [dx, dz] of [[-4.06, -0.46], [-4.06, 0.46]]) {
    addPart(unitCyl, matSteel, dx, 1.90, dz, 0, 0, 0, 0.04, 0.12, 0.04);
    addPart(domeGeo, matWhite, dx, 2.00, dz, 0, 0, 0, 1, 0.92, 1);
  }

  // Foredeck mast + windlass + coiled rope + anchors
  addRod(matWhite, [4.62, 0.74, 0], [4.62, 1.66, 0], 0.022);
  addNav([1.0, 0.94, 0.78], 4.62, 1.68, 0, 0.048, 0.048, 0.048);
  for (const side of [-1, 1]) {
    const z = side * 0.29;
    addBox(matDark, 4.28, 0.73, z, 0.34, 0.068, 0.25);
    addPart(unitCyl, matOrange, 4.28, 0.81, z, Math.PI / 2, 0, 0, 0.088, 0.16, 0.088);
    // Coiled mooring hawser & paired bollards
    addPart(buoyGeo, matWhite, 4.02, 0.70, side * 0.42, Math.PI / 2, 0, 0, 1.1, 1.1, 0.7);
    const [hx, hy, hz] = hullPoint(0.93, 0.78, side);
    addPart(unitCyl, matDark, hx, hy, hz + side * 0.015, Math.PI / 2, 0, 0, 0.056, 0.03, 0.056);
    addRod(matDark, [hx, hy, hz + side * 0.028], [hx - 0.075, hy - 0.16, hz + side * 0.048], 0.024);
    addBox(matDark, hx - 0.075, hy - 0.165, hz + side * 0.048, 0.14, 0.04, 0.034, 0, side * 0.35, -0.2);
  }

  // Twin sleek enclosed orange lifeboats tucked cleanly on davits
  const boatPts = [
    new THREE.Vector2(0.002, -0.28),
    new THREE.Vector2(0.078, -0.18),
    new THREE.Vector2(0.098, 0.0),
    new THREE.Vector2(0.078, 0.18),
    new THREE.Vector2(0.002, 0.28),
  ];
  const boatGeo = new THREE.LatheGeometry(boatPts, 10);
  boatGeo.rotateZ(Math.PI / 2);
  for (const s of [-1, 1]) {
    const bz = s * 0.84;
    addPart(boatGeo, matOrange, -3.96, 0.88, bz, 0, 0, 0, 1.08, 1.02, 0.96);
    addBox(matGlass, -4.00, 0.95, bz + s * 0.055, 0.20, 0.032, 0.016);
    for (const x of [-4.14, -3.78]) {
      addRod(matSteel, [x, 0.50, s * 0.70], [x, 1.00, s * 0.80], 0.014);
    }
  }

  // Stern rudder & bronze prop skeg
  addBox(matDark, -5.20, -0.34, 0, 0.28, 0.38, 0.048);

  // Merge buckets: shadow casting strictly on main structural white/orange silhouettes
  for (const [mat, parts] of buckets) {
    const m = new THREE.Mesh(mergeBucket(parts), mat);
    const cast = (mat === matWhite || mat === matOrange);
    m.castShadow = cast;
    m.receiveShadow = true;
    vessel.add(m);
  }

  // Single vertex-colored nav emissive mesh (1 draw call for red/green/white lights!)
  const navMesh = new THREE.Mesh(mergeBucket(navParts, true), matNavEmissive);
  navMesh.castShadow = false;
  vessel.add(navMesh);

  // Single vertex-colored additive nav-light halo Points mesh (1 draw call for both port & starboard glows!)
  const haloGeo = new THREE.BufferGeometry();
  haloGeo.setAttribute('position', new THREE.Float32BufferAttribute([
    -3.42, bY + 0.16, -1.09,
    -3.42, bY + 0.16, 1.09,
  ], 3));
  haloGeo.setAttribute('color', new THREE.Float32BufferAttribute([
    1.0, 0.2, 0.12,
    0.16, 1.0, 0.54,
  ], 3));
  const haloMat = new THREE.PointsMaterial({
    map: createGlowSpriteTex(),
    size: 0.42,
    sizeAttenuation: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    opacity: 0.45,
  });
  const haloPoints = new THREE.Points(haloGeo, haloMat);
  haloPoints.frustumCulled = false;
  vessel.add(haloPoints);

  // Rotating propeller (minimal tri count, no castShadow)
  const hubGeo = new THREE.CylinderGeometry(0.036, 0.04, 0.11, 8);
  hubGeo.rotateZ(Math.PI / 2);
  const bGeo = new THREE.BoxGeometry(0.012, 0.14, 0.048);
  bGeo.translate(0, 0.08, 0);
  const propParts = [{ geometry: hubGeo, matrix: new THREE.Matrix4() }];
  for (let k = 0; k < 4; k++) {
    const mat4 = new THREE.Matrix4().makeRotationX(k * Math.PI * 0.5).multiply(new THREE.Matrix4().makeRotationY(0.55));
    propParts.push({ geometry: bGeo, matrix: mat4 });
  }
  const propMesh = new THREE.Mesh(mergeBucket(propParts), new THREE.MeshStandardMaterial({
    color: 0xb08a48, roughness: 0.34, metalness: 0.82,
  }));
  propMesh.position.set(-4.95, -0.36, 0);
  propMesh.castShadow = false;
  vessel.add(propMesh);

  // Twin spinning radar scanners (no castShadow)
  const radar1 = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.032, 0.34), matWhite);
  radar1.position.set(-3.78, 2.74, 0);
  radar1.castShadow = false;
  const radar2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.024, 0.20), matWhite);
  radar2.position.set(-3.78, 2.56, 0.25);
  radar2.castShadow = false;
  vessel.add(radar1, radar2);

  // Dynamic fluttering mast pennant + stern ensign (1 shared dynamic geometry = 1 draw call!)
  const flagGeo = new THREE.PlaneGeometry(1, 1, 8, 1);
  const fc = document.createElement('canvas'); fc.width = 64; fc.height = 32;
  const fg = fc.getContext('2d');
  fg.fillStyle = '#18448a'; fg.fillRect(0, 0, 64, 32);
  fg.fillStyle = '#f2e4c4'; fg.fillRect(18, 0, 14, 32);
  fg.fillStyle = '#e46224'; fg.fillRect(32, 0, 8, 32);
  const flagTex = new THREE.CanvasTexture(fc);
  flagTex.colorSpace = THREE.SRGBColorSpace;
  const flagMesh = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({
    map: flagTex, side: THREE.DoubleSide, roughness: 0.9, metalness: 0,
  }));
  flagMesh.position.set(-3.78, 2.78, -0.014);
  flagMesh.frustumCulled = false;
  flagMesh.castShadow = false;
  vessel.add(flagMesh);
  const flagPos = flagGeo.attributes.position;
  const flagUv = flagGeo.attributes.uv;
  flagPos.setUsage(THREE.DynamicDrawUsage);

  // =========================================================================
  // ASYMMETRIC, UNEVEN, ALIVE Deck Cargo Stack + Exported craneSlots!
  // =========================================================================
  const cargoItems = [];
  const craneSlots = [];
  const yBase = 0.562;
  const tierPattern = [
    // 7 bays x 4 rows — tall aft (3–4 high), active open midship working bay, tapered forward (1–2 high)!
    [3, 4, 3, 2], // bay 0 (aft)
    [2, 3, 3, 3], // bay 1
    [2, 3, 2, 1], // bay 2 (open slot on row 3!)
    [2, 2, 1, 0], // bay 3 (ACTIVE open crane landing bay on row 3!)
    [2, 2, 2, 1], // bay 4
    [1, 2, 2, 1], // bay 5
    [1, 2, 1, 1], // bay 6 (fore)
  ];

  for (let bay = 0; bay < 7; bay++) {
    const bx = -2.45 + bay * 0.96;
    for (let row = 0; row < 4; row++) {
      const bz = (row - 1.5) * 0.395;
      const tiers = tierPattern[bay][row];
      let curY = yBase;
      for (let h = 0; h < tiers; h++) {
        const isReefer = bay === 0 && (row === 1 || row === 2) && h === tiers - 1;
        const isPair20 = (bay === 1 || bay === 5) && h === tiers - 1 && row === 0;
        const isHC = !isReefer && !isPair20 && ((bay === 2 && row === 1 && h === tiers - 1) || (bay === 4 && row === 2 && h === tiers - 1));
        if (isReefer) {
          cargoItems.push({ pos: [bx, curY, bz], type: 'reefer' });
          curY += 0.312;
        } else if (isPair20) {
          cargoItems.push({ pos: [bx - 0.22, curY, bz], type: '20ft', livery: (bay + row) % 4, rust: 0.16 });
          cargoItems.push({ pos: [bx + 0.22, curY, bz], type: '20ft', livery: (bay + row + 2) % 4, rust: 0.22 });
          curY += 0.312;
        } else if (isHC) {
          cargoItems.push({ pos: [bx, curY, bz], type: 'hc', livery: bay === 4 ? 7 : 3, rust: 0.14 });
          curY += 0.347;
        } else {
          const liv = (bay * 3 + row * 2 + h * 5) % 8;
          cargoItems.push({ pos: [bx, curY, bz], type: '40ft', livery: liv, rust: ((bay + row + h) % 4) * 0.12 });
          curY += 0.312;
        }
      }
      // Record active landing slots along outboard working side (row 3) for cranes!
      if ((bay === 2 || bay === 3 || bay === 4) && row === 3) {
        craneSlots.push({ bay, row, x: bx, y: curY, z: bz });
      }
    }
  }
  const cargoStack = buildContainerStack({ items: cargoItems, anchor: 'bottom' });
  vessel.add(cargoStack.group);

  // Expose craneSlots on both group and vessel for gantryV2 / full-diorama pick-and-place
  root.userData.craneSlots = craneSlots;
  vessel.userData.craneSlots = craneSlots;

  // Smoke & wake
  const exhaust = createExhaustPlume();
  vessel.add(exhaust.mesh);
  const wake = createShipWakeCards();
  root.add(wake.mesh);

  const animations = [
    {
      id: 'idle',
      label: 'Harbor Idle',
      description: 'Gentle moored heave/pitch/roll, slow radar scan, soft exhaust drift, fluttering pennant.',
    },
    {
      id: 'underway',
      label: 'Underway',
      description: 'Slight bow-up cruising trim, stronger sea motion, fast radars/propeller, bow spray & V-wake.',
    },
    {
      id: 'loading',
      label: 'Cargo Loading',
      description: 'Steady berth trim with subtle ballast sway and warm dusk cabin/bridge glow.',
    },
  ];

  function update(t, _dt, optsIn = {}) {
    const action = optsIn.action || opts.action || 'idle';
    const tod = optsIn.timeOfDay || opts.timeOfDay || 'day';

    const pulse = 0.85 + 0.15 * Math.sin(t * 2.8);
    if (tod === 'blue') {
      matWindow.emissiveIntensity = 2.2;
      matWindow.color.setHex(0xffe0a8);
      haloMat.opacity = 0.85 * pulse;
    } else if (tod === 'golden') {
      matWindow.emissiveIntensity = 1.1;
      matWindow.color.setHex(0xffc97d);
      haloMat.opacity = 0.55 * pulse;
    } else {
      matWindow.emissiveIntensity = 0.08;
      matWindow.color.setHex(0x22384c);
      haloMat.opacity = 0.2 * pulse;
    }

    let heave = 0, pitch = 0, roll = 0, propSpeed = 0, radarMul = 1, power = 0.35, wakeStr = 0;
    if (action === 'underway') {
      heave = Math.sin(t * 1.45) * 0.045;
      pitch = 0.016 + Math.sin(t * 1.15) * 0.016;
      roll = Math.sin(t * 0.82) * 0.028;
      propSpeed = 12.0;
      radarMul = 1.65;
      power = 0.95;
      wakeStr = 1.0;
    } else if (action === 'loading') {
      heave = -0.015 + Math.sin(t * 0.45) * 0.008;
      pitch = Math.sin(t * 0.38) * 0.003;
      roll = Math.sin(t * 0.52) * 0.01;
      propSpeed = 0.0;
      radarMul = 0.6;
      power = 0.22;
      wakeStr = 0.0;
    } else {
      heave = Math.sin(t * 0.9) * 0.022;
      pitch = Math.sin(t * 0.72) * 0.006;
      roll = Math.sin(t * 0.58) * 0.011;
      propSpeed = 1.4;
      radarMul = 1.0;
      power = 0.42;
      wakeStr = 0.0;
    }

    vessel.position.y = heave;
    vessel.rotation.set(roll, 0, pitch);
    radar1.rotation.y = t * 2.1 * radarMul;
    radar2.rotation.y = -t * 3.1 * radarMul;
    propMesh.rotation.x = t * propSpeed;

    const wind = 3.8 + power * 4.5;
    for (let i = 0; i < flagPos.count; i++) {
      const fly = flagUv.getX(i);
      const v = flagUv.getY(i);
      const phase = fly * 7.5 - t * wind + 0.5 * v;
      flagPos.setXYZ(
        i,
        -fly * 0.52,
        (v - 0.5) * (0.14 - 0.095 * fly) - 0.05 * fly + Math.sin(phase * 0.85) * 0.014 * fly,
        Math.sin(phase) * (0.045 + power * 0.03) * fly
      );
    }
    flagPos.needsUpdate = true;
    flagGeo.computeVertexNormals();

    exhaust.material.uniforms.uTime.value = t;
    exhaust.material.uniforms.uPower.value = power;
    wake.material.uniforms.uTime.value = t;
    wake.material.uniforms.uStrength.value = wakeStr;
    wake.mesh.visible = wakeStr > 0.01;
  }

  return {
    group: root,
    update,
    animations,
    meta: {
      id: 'ship',
      name: 'M/V Malabar (Feeder Ship)',
      category: 'Vessels & Cargo',
      description: 'Lean stylized 10.8u coastal feeder ship with dramatic flared clipper bow, swept-back panoramic bridge, coral-orange aero funnel, asymmetric deck stacks, and active crane slots.',
      fixes: [
        'Replaced blocky stacked wedding-cake bridge with 2 tall sleek accommodation tiers & wide wrap-around panoramic glass wheelhouse',
        'Slashed geometry triangles ~75% via lean hull loft, normal-mapped containers, vertex-colored nav lights, and shadow-pass discipline',
        'Asymmetric stepped cargo bays (3–4 high aft, open midship working bay, 1–2 high forward) export craneSlots for live gantry pick-and-place',
        'Streamlined raked coral-orange/charcoal aero funnel, crisp unobstructed M/V MALABAR bow lettering, pulsing nav halos, smoke & V-wake',
      ],
      perfNotes: `Lean hybrid vessel: ${cargoStack.stats.total} instanced containers (${cargoStack.stats.triangles} tris) + low-poly smooth hull. Non-silhouette details skip shadow pass.`,
      cameraOffset: [8.4, 3.8, 9.6],
      targetOffset: [-0.3, 0.9, 0.0],
      originalTris: 38000,
      originalCalls: 19,
    },
  };
}

export function buildShipAssets() {
  return [buildShip()];
}
