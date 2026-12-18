import * as THREE from 'three';

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

// Smooth 18-station deep-V chine pilot hull (LOA 2.34u, beam 0.75u, draft 0.18u, waterline y = 0)
function hullStation(u) {
  const x = -1.18 + u * 2.34;
  let w;
  if (u < 0.35) w = 0.255 + 0.12 * Math.sin((u / 0.35) * Math.PI * 0.5);
  else if (u < 0.62) w = 0.375;
  else w = Math.max(0.018, 0.375 * Math.pow(Math.max(0, Math.cos(((u - 0.62) / 0.38) * Math.PI * 0.5)), 0.72));
  const sheer = 0.21 + 0.04 * smoothstep(0.35, 0.72, u) + 0.155 * Math.pow(smoothstep(0.55, 1.0, u), 1.45);
  const chineY = -0.045 + 0.105 * Math.pow(smoothstep(0.55, 1.0, u), 1.6);
  const keelY = -0.18 + 0.11 * Math.pow(smoothstep(0.75, 1.0, u), 1.8);
  const flare = 0.048 * smoothstep(0.58, 0.94, u) * (1 - smoothstep(0.95, 1.0, u));
  return { x, w, sheer, chineY, keelY, flare };
}

function buildPilotHullGeometry(nu = 18) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (const side of [1, -1]) {
    const base = positions.length / 3;
    for (let i = 0; i <= nu; i++) {
      const u = i / nu;
      const st = hullStation(u);
      const pts = [
        [st.x, st.keelY, 0],
        [st.x, st.chineY, side * st.w * 0.84],
        [st.x, st.sheer - 0.055, side * (st.w + st.flare * 0.75)],
        [st.x, st.sheer, side * (st.w + st.flare)],
      ];
      for (let j = 0; j < pts.length; j++) {
        const [px, py, pz] = pts[j];
        positions.push(px, py, pz);
        const vCoord = Math.max(0.01, Math.min(0.99, (py + 0.19) / 0.62));
        uvs.push(u, vCoord * 0.5 + (side > 0 ? 0.5 : 0));
      }
    }
    const stride = 4;
    for (let i = 0; i < nu; i++) {
      for (let j = 0; j < 3; j++) {
        const a = base + i * stride + j;
        const b = base + (i + 1) * stride + j;
        const c = base + (i + 1) * stride + (j + 1);
        const d = base + i * stride + (j + 1);
        if (side > 0) indices.push(a, b, d, b, c, d);
        else indices.push(a, d, b, b, d, c);
      }
    }
  }

  const tBase = positions.length / 3;
  const st0 = hullStation(0);
  const tPts = [
    [st0.x, st0.keelY, 0],
    [st0.x, st0.chineY, st0.w * 0.84],
    [st0.x, st0.sheer, st0.w],
    [st0.x, st0.sheer, -st0.w],
    [st0.x, st0.chineY, -st0.w * 0.84],
  ];
  for (const p of tPts) {
    positions.push(p[0], p[1], p[2]);
    uvs.push(0.015, 0.5 + Math.max(0.02, Math.min(0.98, (p[1] + 0.19) / 0.62)) * 0.5);
  }
  indices.push(tBase, tBase + 2, tBase + 1, tBase, tBase + 3, tBase + 2, tBase, tBase + 4, tBase + 3);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildPilotDeckGeometry(nu = 18) {
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= nu; i++) {
    const u = i / nu;
    const st = hullStation(u);
    const z = st.w + st.flare;
    positions.push(st.x, st.sheer - 0.008, z, st.x, st.sheer - 0.008, -z);
    uvs.push(u * 2, 1, u * 2, 0);
  }
  for (let i = 0; i < nu; i++) {
    const a = i * 2, b = a + 1, c = (i + 1) * 2 + 1, d = (i + 1) * 2;
    indices.push(a, d, b, b, d, c);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

let cachedPilotHullTex = null;
function createPilotHullTexture() {
  if (cachedPilotHullTex) return cachedPilotHullTex;
  const W = 1024;
  const rowH = 256;
  const H = rowH * 2;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const yAt = (y) => ((0.43 - y) / 0.62) * rowH;

  const navy = g.createLinearGradient(0, 0, 0, yAt(0.02));
  navy.addColorStop(0, '#123e56');
  navy.addColorStop(0.55, '#0b293b');
  navy.addColorStop(1, '#061824');
  g.fillStyle = navy;
  g.fillRect(0, 0, W, rowH);

  g.fillStyle = '#e86820';
  g.fillRect(0, yAt(0.24), W, yAt(0.145) - yAt(0.24));
  g.fillStyle = '#f4ebd4';
  g.fillRect(0, yAt(0.145), W, 6);
  g.fillRect(0, yAt(0.032), W, yAt(0.008) - yAt(0.032));
  g.fillStyle = '#7e2820';
  g.fillRect(0, yAt(0.008), W, rowH - yAt(0.008));

  g.drawImage(c, 0, 0, W, rowH, 0, rowH, W, rowH);

  for (let row = 0; row < 2; row++) {
    g.save();
    g.translate(W * 0.65, row * rowH + yAt(0.192));
    g.scale(row ? -1 : 1, 1);
    g.fillStyle = '#f8f2e4';
    g.font = '800 30px Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('PILOT', 0, 0);
    g.restore();

    g.save();
    g.translate(W * 0.84, row * rowH + yAt(0.22));
    g.scale(row ? -1 : 1, 1);
    g.fillStyle = '#f8f2e4';
    g.font = '800 22px monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('04', 0, 0);
    g.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  cachedPilotHullTex = tex;
  return tex;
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

function createPilotWakeRibbon() {
  const geo = new THREE.PlaneGeometry(5.0, 2.2, 12, 4);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 }, uSpeed: { value: 0.7 } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uSpeed;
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
        float aft = max(0.0, 0.80 - x);
        float spread = 0.14 + aft * (0.72 + uSpeed * 0.28);
        float vArm = exp(-pow((ay - spread) / 0.11, 2.0)) * smoothstep(0.0, 0.05, aft) * (1.0 - smoothstep(0.35, 0.85, aft));
        float rooster = exp(-ay * ay * 32.0) * smoothstep(0.58, 0.30, x) * smoothstep(0.0, 0.16, x);
        float bowWave = exp(-pow(x - 0.77, 2.0) * 140.0) * exp(-pow(ay - 0.12, 2.0) * 44.0);
        float n = noise(vec2(x * 16.0 + uTime * (2.6 + uSpeed * 2.6), y * 9.0)) * 0.65 +
                  noise(vec2(x * 38.0 + uTime * 4.5, y * 18.0)) * 0.35;
        float foam = (vArm * 0.95 + rooster * 0.85 + bowWave * 1.1) * (0.45 + 0.75 * n);
        float alpha = clamp(foam * uSpeed * 0.78, 0.0, 0.78);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(vec3(0.92, 0.96, 0.99), alpha);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(-1.35, 0.018, 0);
  mesh.renderOrder = 3;
  mesh.castShadow = false;
  return { mesh, mat };
}

/**
 * Build lean stylized Pilot Launch (PILOT 04).
 * Target: <= 14 draw calls, <= 8k geometry tris, waterline at y = 0.
 */
export function buildPilotLaunch(opts = {}) {
  const root = new THREE.Group();
  root.name = 'PilotLaunchV2';

  const boat = new THREE.Group();
  boat.name = 'PilotBoatBody';
  root.add(boat);

  const matHull = new THREE.MeshStandardMaterial({
    map: createPilotHullTexture(),
    roughness: 0.38,
    metalness: 0.24,
    envMapIntensity: 1.15,
  });
  const matOrange = new THREE.MeshStandardMaterial({ color: 0xe86420, roughness: 0.38, metalness: 0.12 });
  const matIvory = new THREE.MeshStandardMaterial({ color: 0xf2ead6, roughness: 0.44, metalness: 0.08 });
  const matRubber = new THREE.MeshStandardMaterial({ color: 0x1c2126, roughness: 0.86, metalness: 0.05 });
  const matSteel = new THREE.MeshStandardMaterial({ color: 0xc2c9cf, roughness: 0.28, metalness: 0.82 });
  const matGlass = new THREE.MeshStandardMaterial({
    color: 0x112b3d, roughness: 0.1, metalness: 0.55, envMapIntensity: 1.7,
  });
  const matHelmGlow = new THREE.MeshStandardMaterial({
    color: 0x2b3e4f, emissive: 0xffc070, emissiveIntensity: 0.1, roughness: 0.3,
  });
  const matAmberStrobe = new THREE.MeshStandardMaterial({
    color: 0xffb336, emissive: 0xff9810, emissiveIntensity: 2.0, roughness: 0.2,
  });
  const matTeak = new THREE.MeshStandardMaterial({ color: 0x866142, roughness: 0.82, metalness: 0.02 });
  const matNavEmissive = new THREE.MeshBasicMaterial({ vertexColors: true });

  // 1. Hull (casts shadow)
  const hullMesh = new THREE.Mesh(buildPilotHullGeometry(18), matHull);
  hullMesh.castShadow = true;
  hullMesh.receiveShadow = true;
  boat.add(hullMesh);

  const buckets = new Map();
  const navParts = [];
  const pose = new THREE.Object3D();
  const up = new THREE.Vector3(0, 1, 0);
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 7);

  const add = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    pose.position.set(x, y, z);
    pose.rotation.set(rx, ry, rz);
    pose.scale.set(sx, sy, sz);
    pose.updateMatrix();
    let list = buckets.get(mat);
    if (!list) { list = []; buckets.set(mat, list); }
    list.push({ geometry: geo, matrix: pose.matrix.clone() });
  };
  const addBox = (mat, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) =>
    add(unitBox, mat, x, y, z, rx, ry, rz, w, h, d);
  const addBar = (mat, a, b, r) => {
    const A = new THREE.Vector3(a[0], a[1], a[2]);
    const B = new THREE.Vector3(b[0], b[1], b[2]);
    const d = B.clone().sub(A);
    const len = d.length();
    if (len < 1e-4) return;
    const mid = A.add(B).multiplyScalar(0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(up, d.normalize());
    const e = new THREE.Euler().setFromQuaternion(q);
    add(unitCyl, mat, mid.x, mid.y, mid.z, e.x, e.y, e.z, r, len, r);
  };
  const addNav = (color, x, y, z, w, h, d) => {
    pose.position.set(x, y, z);
    pose.rotation.set(0, 0, 0);
    pose.scale.set(w, h, d);
    pose.updateMatrix();
    navParts.push({ geometry: unitBox, matrix: pose.matrix.clone(), color });
  };

  // Deck + aft teak slats + foredeck non-slip pad + coiled rope
  add(buildPilotDeckGeometry(18), matRubber, 0, 0.002, 0);
  for (let s = 0; s < 8; s++) addBox(matTeak, -1.06 + s * 0.068, 0.214, 0, 0.056, 0.012, 0.50);
  addBox(matRubber, 0.72, 0.312, 0, 0.36, 0.014, 0.28, 0, 0, 0.16);
  add(new THREE.TorusGeometry(0.052, 0.012, 5, 12), matIvory, 0.80, 0.34, 0.08, Math.PI / 2, 0, 0);

  // Continuous black rubber D-fender + heavy bow push-knee bumper
  for (const side of [-1, 1]) {
    for (let i = 0; i < 12; i++) {
      const s1 = hullStation(i / 12);
      const s2 = hullStation((i + 1) / 12);
      addBar(
        matRubber,
        [s1.x, s1.sheer - 0.01, side * (s1.w + s1.flare + 0.012)],
        [s2.x, s2.sheer - 0.01, side * (s2.w + s2.flare + 0.012)],
        0.029
      );
    }
  }
  addBox(matRubber, 1.18, 0.22, 0, 0.10, 0.38, 0.14, 0, 0, -0.22);
  for (const py of [0.10, 0.22, 0.34]) {
    addBox(matRubber, 1.22, py, 0, 0.04, 0.06, 0.16, 0, 0, -0.22);
  }

  // Instanced tire fenders positioned clear of "PILOT 04" lettering (1 draw call, no castShadow)
  const tirePositions = [
    [-0.92, 0.125, 0.325, 1], [-0.58, 0.132, 0.372, 1], [-0.22, 0.136, 0.388, 1],
    [-0.92, 0.125, -0.325, -1], [-0.58, 0.132, -0.372, -1], [-0.22, 0.136, -0.388, -1],
  ];
  const tireMesh = new THREE.InstancedMesh(new THREE.TorusGeometry(0.068, 0.024, 6, 12), matRubber, tirePositions.length);
  tireMesh.castShadow = false;
  tirePositions.forEach(([tx, ty, tz, s], idx) => {
    pose.position.set(tx, ty, tz);
    pose.rotation.set(0.08 * s, 0, -0.05);
    pose.scale.set(0.88, 1.0, 0.85);
    pose.updateMatrix();
    tireMesh.setMatrixAt(idx, pose.matrix);
    addBar(matIvory, [tx - 0.032, ty + 0.08, tz - s * 0.032], [tx - 0.025, ty + 0.02, tz - s * 0.005], 0.0055);
    addBar(matIvory, [tx + 0.032, ty + 0.08, tz - s * 0.032], [tx + 0.025, ty + 0.02, tz - s * 0.005], 0.0055);
  });
  tireMesh.instanceMatrix.needsUpdate = true;
  boat.add(tireMesh);

  // Sleek Swept-Back Pilothouse Cabin
  addBox(matIvory, -0.04, 0.325, 0, 1.08, 0.18, 0.56);
  addBox(matRubber, -0.04, 0.255, 0, 1.09, 0.04, 0.57);
  addBox(matIvory, 0.54, 0.34, 0, 0.18, 0.15, 0.52, 0, 0, -0.45);

  const cabShape = new THREE.Shape();
  cabShape.moveTo(-0.56, 0.40);
  cabShape.lineTo(0.56, 0.40);
  cabShape.lineTo(0.35, 0.72);
  cabShape.lineTo(-0.48, 0.72);
  cabShape.closePath();
  const cabGlassGeo = new THREE.ExtrudeGeometry(cabShape, { depth: 0.48, bevelEnabled: false });
  cabGlassGeo.translate(0, 0, -0.24);
  add(cabGlassGeo, matGlass, 0, 0, 0);
  addBox(matHelmGlow, 0.28, 0.52, 0, 0.09, 0.08, 0.36);

  for (const s of [-1, 1]) {
    addBar(matOrange, [0.565, 0.405, s * 0.245], [0.355, 0.715, s * 0.245], 0.019);
    addBar(matOrange, [0.22, 0.405, s * 0.248], [0.14, 0.715, s * 0.248], 0.014);
    addBar(matOrange, [-0.14, 0.405, s * 0.248], [-0.16, 0.715, s * 0.248], 0.014);
    addBar(matOrange, [-0.555, 0.405, s * 0.245], [-0.475, 0.715, s * 0.245], 0.019);
    addBar(matOrange, [-0.56, 0.415, s * 0.248], [0.56, 0.415, s * 0.248], 0.02);
    addBar(matOrange, [-0.48, 0.715, s * 0.248], [0.36, 0.715, s * 0.248], 0.018);
    addBox(matIvory, -0.34, 0.42, s * 0.252, 0.19, 0.18, 0.014);
    addBox(matRubber, 0.28, 0.70, s * 0.275, 0.075, 0.048, 0.036);
    addNav(s > 0 ? [0.15, 1.0, 0.45] : [1.0, 0.18, 0.12], 0.305, 0.70, s * 0.292, 0.034, 0.034, 0.022);
    // Roof rails, arch & VHF whips
    addBar(matSteel, [-0.42, 0.795, s * 0.23], [0.32, 0.795, s * 0.23], 0.008);
    addBar(matIvory, [-0.22, 0.76, s * 0.21], [-0.38, 1.02, s * 0.17], 0.022);
    addBar(matSteel, [-0.38, 1.02, s * 0.16], [-0.48, 1.38, s * 0.21], 0.0045);
    // Orange boarding gate rails (foredeck) & aft rails
    for (const x of [0.56, 0.76, 0.96]) {
      const st = hullStation((x + 1.18) / 2.34);
      addBar(matOrange, [x, st.sheer, s * (st.w + st.flare - 0.04)], [x, st.sheer + 0.19, s * (st.w + st.flare - 0.04)], 0.011);
    }
    const sA = hullStation((0.56 + 1.18) / 2.34);
    const sB = hullStation((0.96 + 1.18) / 2.34);
    addBar(
      matOrange,
      [0.56, sA.sheer + 0.19, s * (sA.w + sA.flare - 0.04)],
      [0.96, sB.sheer + 0.19, s * (sB.w + sB.flare - 0.04)],
      0.012
    );
    for (const x of [-1.06, -0.82]) {
      const st = hullStation((x + 1.18) / 2.34);
      addBar(matSteel, [x, st.sheer, s * (st.w - 0.03)], [x, st.sheer + 0.16, s * (st.w - 0.03)], 0.009);
    }
    addBar(matSteel, [-1.06, 0.37, s * 0.25], [-0.82, 0.38, s * 0.30], 0.01);
    // Transom exhaust nozzles
    add(unitCyl, matRubber, -1.19, -0.02, s * 0.10, 0, 0, Math.PI / 2, 0.042, 0.09, 0.042);
  }
  addBar(matOrange, [0.57, 0.405, 0], [0.36, 0.715, 0], 0.015);
  addBox(matIvory, -0.02, 0.742, 0, 0.98, 0.045, 0.54);
  addBox(matOrange, 0.44, 0.74, 0, 0.14, 0.032, 0.52, 0, 0, -0.18);
  addBox(matRubber, -0.08, 0.768, 0, 0.74, 0.01, 0.38);
  addBox(matIvory, -0.38, 1.02, 0, 0.10, 0.032, 0.38);
  addBar(matSteel, [-0.38, 1.03, 0], [-0.42, 1.24, 0], 0.012);
  addNav([1.0, 0.95, 0.80], -0.42, 1.26, 0, 0.036, 0.04, 0.036);
  add(unitCyl, matIvory, 0.30, 0.80, -0.06, 0, 0, Math.PI / 2, 0.032, 0.06, 0.032);
  addBar(matSteel, [-0.22, 0.76, 0], [-0.22, 0.86, 0], 0.024);

  // Aft deck box, towing bitt, lifebuoy, swim platform
  addBox(matOrange, -0.78, 0.265, 0, 0.26, 0.095, 0.42);
  addBox(matRubber, -0.78, 0.315, 0, 0.24, 0.012, 0.40);
  addBar(matSteel, [-1.04, 0.21, -0.10], [-1.04, 0.34, -0.10], 0.016);
  addBar(matSteel, [-1.04, 0.21, 0.10], [-1.04, 0.34, 0.10], 0.016);
  addBar(matSteel, [-1.04, 0.30, -0.15], [-1.04, 0.30, 0.15], 0.015);
  add(new THREE.TorusGeometry(0.066, 0.018, 6, 12), matOrange, -0.58, 0.56, 0.12, 0, Math.PI / 2, 0);
  addBox(matRubber, -1.24, 0.04, 0, 0.14, 0.024, 0.44);

  for (const [mat, parts] of buckets) {
    const m = new THREE.Mesh(mergeBucket(parts), mat);
    m.castShadow = (mat === matIvory || mat === matOrange);
    m.receiveShadow = true;
    boat.add(m);
  }

  // Single vertex-colored nav emissive mesh (1 draw call)
  const navMesh = new THREE.Mesh(mergeBucket(navParts, true), matNavEmissive);
  navMesh.castShadow = false;
  boat.add(navMesh);

  // Flashing amber pilot strobe beacon
  const strobeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.056, 8), matAmberStrobe);
  strobeMesh.position.set(-0.34, 1.068, 0);
  strobeMesh.castShadow = false;
  boat.add(strobeMesh);

  // Spinning closed radome (1 draw call, painted orange band)
  const radomeCanvas = document.createElement('canvas');
  radomeCanvas.width = 128; radomeCanvas.height = 64;
  const rg = radomeCanvas.getContext('2d');
  rg.fillStyle = '#f2ead6'; rg.fillRect(0, 0, 128, 64);
  rg.fillStyle = '#e86420'; rg.fillRect(0, 26, 128, 12);
  rg.fillStyle = '#0d2f42'; rg.fillRect(48, 0, 32, 64);
  const radomeTex = new THREE.CanvasTexture(radomeCanvas);
  radomeTex.colorSpace = THREE.SRGBColorSpace;
  const radomeMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.125, 0.058, 12),
    new THREE.MeshStandardMaterial({ map: radomeTex, roughness: 0.36, metalness: 0.14 })
  );
  radomeMesh.position.set(-0.22, 0.88, 0);
  radomeMesh.castShadow = false;
  boat.add(radomeMesh);

  // Animated dual windshield wipers (instanced 2 blades = 1 draw call)
  const wiperGeo = new THREE.BoxGeometry(0.008, 0.165, 0.009);
  wiperGeo.translate(0, -0.0825, 0);
  const wiperMesh = new THREE.InstancedMesh(wiperGeo, matRubber, 2);
  wiperMesh.castShadow = false;
  const wiperPivotZ = [-0.115, 0.115];
  const wiperDummy = new THREE.Object3D();
  boat.add(wiperMesh);

  // Wake ribbon on waterline
  const wake = createPilotWakeRibbon();
  root.add(wake.mesh);

  const animations = [
    {
      id: 'patrol',
      label: 'Patrol Cruise',
      description: 'Brisk harbor transit with bobbing pitch/roll, foaming V-wake, sweeping wipers, spinning radome, and flashing amber strobe.',
    },
    {
      id: 'moored',
      label: 'Moored Standby',
      description: 'Gentle berth bobbing with calm water, slow strobe pulse, and idling radome.',
    },
    {
      id: 'sprint',
      label: 'Planed Sprint',
      description: 'Bow-up planing attitude cutting quickly through chop with wide high-speed spray wake.',
    },
  ];

  function update(t, _dt, optsIn = {}) {
    const action = optsIn.action || opts.action || 'patrol';
    const tod = optsIn.timeOfDay || opts.timeOfDay || 'day';
    const duskMul = tod === 'blue' ? 2.4 : tod === 'golden' ? 1.65 : 1.0;

    matHelmGlow.emissiveIntensity = tod === 'blue' ? 1.8 : tod === 'golden' ? 0.95 : 0.06;
    const strobePhase = (t * 1.15) % 1.0;
    const strobeOn = strobePhase < 0.1 || (strobePhase > 0.2 && strobePhase < 0.3);
    matAmberStrobe.emissiveIntensity = strobeOn ? 3.2 * duskMul : 0.22;

    let heave = 0, pitch = 0, roll = 0, wakeSpeed = 0, radarRate = 1.8, wiperRate = 0;
    if (action === 'sprint') {
      heave = 0.032 + Math.sin(t * 4.2) * 0.028;
      pitch = 0.088 + Math.sin(t * 3.5) * 0.032;
      roll = Math.sin(t * 2.1) * 0.045;
      wakeSpeed = 1.0; radarRate = 4.2; wiperRate = 5.2;
    } else if (action === 'moored') {
      heave = Math.sin(t * 1.35) * 0.014;
      pitch = Math.sin(t * 1.05) * 0.01;
      roll = Math.sin(t * 0.85) * 0.022;
      wakeSpeed = 0.0; radarRate = 1.4; wiperRate = 0.0;
    } else {
      heave = 0.012 + Math.sin(t * 2.4) * 0.022;
      pitch = 0.032 + Math.sin(t * 1.95) * 0.02;
      roll = Math.sin(t * 1.35) * 0.034;
      wakeSpeed = 0.68; radarRate = 2.8; wiperRate = 2.6;
    }

    boat.position.y = heave;
    boat.rotation.set(roll, 0, pitch);
    radomeMesh.rotation.y = t * radarRate;

    const sweep = wiperRate > 0 ? Math.sin(t * wiperRate) * 0.52 : -0.35;
    wiperDummy.rotation.set(sweep, 0, 0.58, 'ZYX');
    for (let i = 0; i < 2; i++) {
      wiperDummy.position.set(0.368, 0.695, wiperPivotZ[i]);
      wiperDummy.updateMatrix();
      wiperMesh.setMatrixAt(i, wiperDummy.matrix);
    }
    wiperMesh.instanceMatrix.needsUpdate = true;

    wake.mat.uniforms.uTime.value = t;
    wake.mat.uniforms.uSpeed.value = wakeSpeed;
    wake.mesh.visible = wakeSpeed > 0.02;
  }

  return {
    group: root,
    update,
    animations,
    meta: {
      id: 'pilot-launch',
      name: 'Pilot Launch (PILOT 04)',
      category: 'Vessels & Cargo',
      description: 'Lean 2.34u deep-V chine pilot boat with flared bow, ribbed push-knee bumper, swept-back pilothouse, spinning radome, flashing amber strobe, and animated V-wake.',
      fixes: [
        'Smooth 18-station deep-V chine hull with unobstructed PILOT 04 stencil & boarding-waist tire fenders',
        'Slashed draw calls via vertex-colored nav emissives & shadow-pass culling on small rails/antennas/wipers',
        'Swept-back glazed pilothouse with visor brow, animated dual wipers, spinning saucer radome & double-flash strobe',
        'Patrol, Moored, and Planed Sprint modes with foaming bow spray & stern V-wake ribbon',
      ],
      perfNotes: 'Merged buckets + vertex-colored nav lights + instanced tire fenders/wipers keep pilot launch lean and fast.',
      cameraOffset: [2.6, 1.35, 2.85],
      targetOffset: [-0.08, 0.35, 0.0],
      originalTris: 2600,
      originalCalls: 11,
    },
  };
}

export function buildPilotLaunchAssets() {
  return [buildPilotLaunch()];
}
