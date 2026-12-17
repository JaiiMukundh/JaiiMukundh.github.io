import * as T from 'three';

function mergeParts(parts) {
  const pos = [], norm = [], uv = [];
  let count = 0;
  for (const p of parts) {
    const g = p.geometry.index ? p.geometry.toNonIndexed() : p.geometry.clone();
    g.applyMatrix4(p.matrix);
    const pa = g.getAttribute('position');
    const na = g.getAttribute('normal');
    const ua = g.getAttribute('uv');
    pos.push(pa.array);
    norm.push(na.array);
    uv.push(ua ? ua.array : new Float32Array(pa.count * 2));
    count += pa.count;
  }
  const outP = new Float32Array(count * 3);
  const outN = new Float32Array(count * 3);
  const outU = new Float32Array(count * 2);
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

function buildPartCollector() {
  const buckets = new Map();
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 10);

  const push = (geo, mat, pos, rot, scale) => {
    const obj = new T.Object3D();
    obj.position.set(...pos);
    if (rot) obj.rotation.set(...rot);
    obj.scale.set(...scale);
    obj.updateMatrix();
    if (!buckets.has(mat)) buckets.set(mat, []);
    buckets.get(mat).push({ geometry: geo, matrix: obj.matrix.clone() });
  };

  const box = (mat, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) =>
    push(unitBox, mat, [x, y, z], [rx, ry, rz], [w, h, d]);

  const cyl = (mat, x, y, z, r, h, rx = 0, ry = 0, rz = 0) =>
    push(unitCyl, mat, [x, y, z], [rx, ry, rz], [r, h, r]);

  return { buckets, box, cyl, push };
}

function buildSingleCraneFrameGeometry() {
  const parts = [];
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 8);
  const add = (geo, pos, scale, rot = [0, 0, 0]) => {
    const obj = new T.Object3D();
    obj.position.set(...pos);
    obj.rotation.set(...rot);
    obj.scale.set(...scale);
    obj.updateMatrix();
    parts.push({ geometry: geo, matrix: obj.matrix.clone() });
  };
  const brace = (a, b, r) => {
    const A = new T.Vector3(...a);
    const B = new T.Vector3(...b);
    const d = B.clone().sub(A);
    const len = d.length();
    const mid = A.add(B).multiplyScalar(0.5);
    const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    const e = new T.Euler().setFromQuaternion(q);
    add(unitBox, [mid.x, mid.y, mid.z], [r, len, r], [e.x, e.y, e.z]);
  };

  // Detailed Ship-to-Shore (STS) Gantry Crane: rails at z=-1.85 and z=-3.45
  for (const side of [-0.62, 0.62]) {
    for (const z of [-1.85, -3.45]) {
      // Equalizer bogie sill beams + 8 steel rail wheels per crane
      add(unitBox, [side, 0.52, z], [0.24, 0.14, 0.72]);
      add(unitBox, [side, 0.62, z], [0.20, 0.16, 0.48]);
      for (const dz of [-0.26, -0.10, 0.10, 0.26]) {
        add(unitCyl, [side, 0.46, z + dz], [0.055, 0.14, 0.055], [0, 0, Math.PI / 2]);
      }
      // Tapered portal legs
      add(unitBox, [side, 1.88, z], [0.15, 2.58, 0.15]);
    }
    // Portal X-bracing
    brace([side, 0.72, -1.85], [side, 3.10, -3.45], 0.05);
    brace([side, 0.72, -3.45], [side, 3.10, -1.85], 0.05);

    // Double-girder lattice boom (z = -4.35 .. +1.85) + catwalk handrail
    add(unitBox, [side, 3.16, -1.25], [0.14, 0.17, 6.2]);
    add(unitBox, [side, 3.48, -1.25], [0.075, 0.075, 6.2]);
    for (let j = 0; j < 11; j++) {
      const z = -4.35 + j * 0.563;
      brace([side, j % 2 ? 3.48 : 3.16, z], [side, j % 2 ? 3.16 : 3.48, z + 0.563], 0.036);
    }

    // Apex A-frame pylon + twin forestay/backstay rods
    add(unitBox, [side, 3.85, -1.85], [0.13, 1.38, 0.13]);
    brace([side, 4.52, -1.85], [side, 3.48, 1.80], 0.022);
    brace([side, 4.52, -1.85], [side, 3.48, -4.30], 0.022);
  }

  for (const z of [-4.30, -3.45, -1.85, -0.55, 0.65, 1.80]) {
    add(unitBox, [0, 3.16, z], [1.38, 0.16, 0.15]);
    add(unitBox, [0, 3.48, z], [1.28, 0.06, 0.06]);
  }
  add(unitBox, [0, 4.52, -1.85], [1.40, 0.14, 0.16]);

  // Catenary Festoon Power Cable Loop under boom
  const festoonCurve = new T.CatmullRomCurve3([
    new T.Vector3(0.45, 3.10, -3.6),
    new T.Vector3(0.45, 2.75, -2.9),
    new T.Vector3(0.45, 3.08, -2.2),
    new T.Vector3(0.45, 2.72, -1.4),
    new T.Vector3(0.45, 3.08, -0.6),
  ]);
  add(new T.TubeGeometry(festoonCurve, 22, 0.016, 6, false), [0, 0, 0], [1, 1, 1]);

  // Landside caged access ladder
  for (const dx of [-0.13, 0.13]) add(unitBox, [dx, 1.82, -3.56], [0.028, 2.45, 0.028]);
  for (let y = 0.72; y < 3.0; y += 0.20) add(unitBox, [0, y, -3.56], [0.28, 0.022, 0.022]);

  return mergeParts(parts);
}

export function createTerminal(quayTextures) {
  const group = new T.Group();
  const craneXs = [-6.2, -2.45, 1.35, 5.15];

  const matConcrete = new T.MeshStandardMaterial({
    map: quayTextures.map,
    normalMap: quayTextures.normalMap,
    normalScale: new T.Vector2(0.75, 0.75),
    color: 0xb7c0cc,
    roughness: 0.88,
    metalness: 0.05,
  });

  // Realistic industrial crane livery: galvanized steel panels, dark graphite bogies, deep maritime blue accents
  const matCraneBody = new T.MeshStandardMaterial({
    map: quayTextures.steelMap,
    normalMap: quayTextures.steelNor,
    normalScale: new T.Vector2(0.55, 0.55),
    color: 0xffffff,
    roughness: 0.48,
    metalness: 0.42,
    envMapIntensity: 0.95,
  });

  const matDistant = new T.MeshStandardMaterial({
    color: 0x627084,
    roughness: 0.88,
    metalness: 0.12,
  });

  const matGraphite = new T.MeshStandardMaterial({
    color: 0x1c232e,
    roughness: 0.48,
    metalness: 0.58,
  });

  const matAccentBlue = new T.MeshStandardMaterial({
    color: 0x1b499b,
    roughness: 0.42,
    metalness: 0.28,
  });

  const matWarehouse = new T.MeshStandardMaterial({
    map: quayTextures.corrDiff,
    normalMap: quayTextures.corrNor,
    color: 0x738091,
    roughness: 0.65,
    metalness: 0.35,
  });

  const matEmissive = new T.MeshStandardMaterial({
    color: 0xf4f7fb,
    emissive: 0xd8e8fa,
    emissiveIntensity: 2.6,
    roughness: 0.2,
  });

  const { buckets, box, cyl } = buildPartCollector();

  // Quay deck slab (extended wide to eliminate horizon slab edges) + tidal wall face + safety coping edge
  box(matConcrete, 0, 0.16, -24.0, 180, 0.56, 45.6);
  box(matGraphite, 0, -0.58, -1.36, 180, 1.0, 0.42);
  box(matCraneBody, 0, 0.43, -1.32, 92, 0.04, 0.20);

  // Far port peninsula, industrial logistics tanks & receding breakwater silhouettes
  box(matDistant, -18, 0.55, -36, 44, 0.9, 14);
  box(matDistant, 26, 0.72, -39, 52, 1.25, 16);
  box(matDistant, 0, 1.45, -28.5, 42, 2.3, 6.4);
  for (const sx of [-28, -24.5, -21, 21, 24.5]) {
    cyl(matDistant, sx, 1.65, -23.5, 1.35, 2.6);
  }
  // Far left berth cranes receding into mist
  for (const fx of [-24, -18.5, 16.5, 22]) {
    box(matDistant, fx - 0.5, 2.1, -4.5, 0.18, 3.6, 0.18);
    box(matDistant, fx + 0.5, 2.1, -4.5, 0.18, 3.6, 0.18);
    box(matDistant, fx, 3.5, -3.2, 1.3, 0.22, 5.2);
  }

  // Rubber quay fenders + double-bitt bollards + crane rails
  for (let x = -14; x <= 14; x += 2.0) {
    cyl(matGraphite, x, 0.22, -1.12, 0.11, 0.46);
    box(matGraphite, x, 0.46, -1.46, 0.18, 0.04, 0.18);
    cyl(matGraphite, x - 0.045, 0.52, -1.46, 0.035, 0.11);
    cyl(matGraphite, x + 0.045, 0.52, -1.46, 0.035, 0.11);
  }
  for (const z of [-1.85, -3.45]) box(matGraphite, 0, 0.45, z, 38, 0.055, 0.09);

  // Corrugated steel distribution warehouses (using Poly Haven corrugated_iron_02 PBR maps!)
  for (const wx of [-10.5, 9.8]) {
    box(matWarehouse, wx, 1.65, -16.2, 12.6, 2.45, 5.8);
    box(matCraneBody, wx, 2.92, -16.2, 12.9, 0.14, 6.1);
    box(matEmissive, wx, 2.52, -13.28, 10.6, 0.10, 0.04);
    for (let dx = -4.5; dx <= 4.5; dx += 2.25) {
      box(matGraphite, wx + dx, 1.08, -13.27, 1.35, 1.25, 0.05);
    }
  }

  // High-Mast Floodlight Towers
  const mastXs = [-11, -5.5, 0, 5.5, 11];
  for (const mx of mastXs) {
    const mz = -10.8;
    box(matGraphite, mx, 0.56, mz, 0.34, 0.28, 0.34);
    cyl(matCraneBody, mx, 2.55, mz, 0.055, 4.0);
    box(matCraneBody, mx, 4.58, mz, 1.02, 0.08, 0.09);
    for (const dx of [-0.36, 0, 0.36]) {
      box(matGraphite, mx + dx, 4.50, mz + 0.06, 0.22, 0.14, 0.18, 0.38, 0, 0);
      box(matEmissive, mx + dx, 4.44, mz + 0.12, 0.17, 0.03, 0.12, 0.38, 0, 0);
    }
  }

  for (const [mat, list] of buckets) {
    const m = new T.Mesh(mergeParts(list), mat);
    m.castShadow = true;
    m.receiveShadow = true;
    if (mat === matConcrete || mat === matWarehouse) m.layers.enable(1);
    group.add(m);
  }

  // 4x Instanced STS Cranes (Galvanized Off-White Frame + Machinery House + Deep Blue Cab/Spreader)
  const craneFrames = new T.InstancedMesh(buildSingleCraneFrameGeometry(), matCraneBody, craneXs.length);
  craneFrames.castShadow = true;
  craneFrames.receiveShadow = true;
  craneFrames.layers.enable(1);

  const machHouses = new T.InstancedMesh(new T.BoxGeometry(1.06, 0.44, 0.98), matCraneBody, craneXs.length);
  machHouses.castShadow = true;
  const craneStripes = new T.InstancedMesh(new T.BoxGeometry(1.08, 0.10, 1.00), matAccentBlue, craneXs.length);
  const craneCabs = new T.InstancedMesh(new T.BoxGeometry(0.38, 0.34, 0.48), matAccentBlue, craneXs.length);

  const dummy = new T.Object3D();
  craneXs.forEach((cx, i) => {
    dummy.position.set(cx, 0, 0);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    craneFrames.setMatrixAt(i, dummy.matrix);

    dummy.position.set(cx, 3.38, -2.55);
    dummy.updateMatrix();
    machHouses.setMatrixAt(i, dummy.matrix);

    dummy.position.set(cx, 3.22, -2.55);
    dummy.updateMatrix();
    craneStripes.setMatrixAt(i, dummy.matrix);

    dummy.position.set(cx + 0.62, 2.94, -1.25);
    dummy.updateMatrix();
    craneCabs.setMatrixAt(i, dummy.matrix);
  });
  [craneFrames, machHouses, craneStripes, craneCabs].forEach((m) => {
    m.instanceMatrix.needsUpdate = true;
    group.add(m);
  });

  // Moving Trolleys, 4-fall Cables (16), Spreaders (4)
  const trolleys = new T.InstancedMesh(new T.BoxGeometry(0.50, 0.22, 0.58), matGraphite, 4);
  const cables = new T.InstancedMesh(new T.CylinderGeometry(0.012, 0.012, 1, 6), matGraphite, 16);
  const spreaders = new T.InstancedMesh(new T.BoxGeometry(0.92, 0.08, 0.42), matAccentBlue, 4);
  trolleys.castShadow = true;
  spreaders.castShadow = true;
  group.add(trolleys, cables, spreaders);

  // Subtle Floodlight Cones (only visible in mist/dusk!)
  const coneGeo = new T.ConeGeometry(2.1, 4.8, 18, 1, true);
  coneGeo.translate(0, -2.4, 0);
  const coneMat = new T.ShaderMaterial({
    uniforms: {
      uOpacity: { value: 0.14 },
      uColor: { value: new T.Color(0xcbdcf0) },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix * instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      uniform float uOpacity;
      uniform vec3 uColor;
      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        float edge = pow(abs(dot(normalize(vNormalW), V)), 1.8);
        float vFade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        gl_FragColor = vec4(uColor, edge * vFade * uOpacity);
      }
    `,
  });
  const cones = new T.InstancedMesh(coneGeo, coneMat, mastXs.length);
  mastXs.forEach((mx, i) => {
    dummy.position.set(mx, 4.44, -10.65);
    dummy.rotation.set(-0.42, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    cones.setMatrixAt(i, dummy.matrix);
  });
  cones.instanceMatrix.needsUpdate = true;
  group.add(cones);

  // FacilityHalt Security Barriers
  const barriers = new T.InstancedMesh(new T.BoxGeometry(1.75, 0.32, 0.08), matAccentBlue, craneXs.length);
  craneXs.forEach((cx, i) => {
    dummy.position.set(cx, 0.68, -1.42);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    barriers.setMatrixAt(i, dummy.matrix);
  });
  barriers.instanceMatrix.needsUpdate = true;
  barriers.visible = false;
  group.add(barriers);

  // 3 Articulated Yard Container Trucks (Chassis + Cab + Wheels)
  const truckChassis = new T.InstancedMesh(new T.BoxGeometry(1.05, 0.14, 0.34), matGraphite, 3);
  const truckCabs = new T.InstancedMesh(new T.BoxGeometry(0.36, 0.28, 0.32), matCraneBody, 3);
  const truckWheels = new T.InstancedMesh(new T.CylinderGeometry(0.085, 0.085, 0.36, 12), matGraphite, 9);
  truckChassis.castShadow = true;
  truckCabs.castShadow = true;
  group.add(truckChassis, truckCabs, truckWheels);

  let truckDist = 0;
  let prevSec;
  const cableOffsets = [[-0.34, -0.15], [0.34, -0.15], [-0.34, 0.15], [0.34, 0.15]];
  const spreaderWorldPos = new T.Vector3();
  const liftedContainerMat = new T.Matrix4();
  const loadOffset = new T.Matrix4().makeTranslation(0, -0.195, 0);
  const spreaderMat = new T.Matrix4();

  function update(seconds, loadingPhase, activeScenario, cycle, cranePickActive) {
    if (prevSec === undefined) prevSec = seconds;
    const dt = Math.max(0, Math.min(0.1, seconds - prevSec));
    prevSec = seconds;

    const truckSpeed = activeScenario === 1 ? 0 : activeScenario === 0 ? 0.35 : 1.25;
    truckDist += dt * truckSpeed;

    for (let i = 0; i < 3; i++) {
      const dir = i === 1 ? -1 : 1;
      const x = (((truckDist * dir + i * 8.5 + 42) % 28) + 28) % 28 - 14;
      const z = i === 1 ? -4.4 : -3.95;
      dummy.position.set(x, 0.56, z);
      dummy.rotation.set(0, dir < 0 ? Math.PI : 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      truckChassis.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x + dir * 0.34, 0.74, z);
      dummy.updateMatrix();
      truckCabs.setMatrixAt(i, dummy.matrix);

      [-0.36, 0.08, 0.38].forEach((wx, wi) => {
        dummy.position.set(x + dir * wx, 0.52, z);
        dummy.rotation.set(Math.PI / 2, 0, 0);
        dummy.updateMatrix();
        truckWheels.setMatrixAt(i * 3 + wi, dummy.matrix);
      });
    }
    truckChassis.instanceMatrix.needsUpdate = true;
    truckCabs.instanceMatrix.needsUpdate = true;
    truckWheels.instanceMatrix.needsUpdate = true;

    barriers.visible = activeScenario === 1;
    coneMat.uniforms.uOpacity.value = activeScenario === 1 ? 0.22 : activeScenario === 0 ? 0.16 : 0.04;

    const ease = (a, b) => T.MathUtils.smoothstep(cycle, a, b);
    const lift = loadingPhase * (ease(0.14, 0.40) - ease(0.68, 0.96));
    const reach = loadingPhase * (1 - ease(0.40, 0.68));
    const bgPhase = activeScenario === 1 ? 0 : 1;

    let hasLifted = false;
    craneXs.forEach((cx, i) => {
      const working = i === 1;
      // Adjacent cranes (#1 and #3) operate smoothly on background berth whenever terminal isn't halted
      const altCycle = ((seconds * 0.22 + i * 0.37) % 1 + 1) % 1;
      const altLift = bgPhase * Math.sin(altCycle * Math.PI);
      const altReach = bgPhase * (0.5 + 0.5 * Math.cos(altCycle * Math.PI * 2));

      const tz = working
        ? -2.55 + reach * 3.26
        : (i === 0 || i === 2)
          ? -2.55 + altReach * 2.25
          : -2.55;
      dummy.position.set(cx, 3.04, tz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      trolleys.setMatrixAt(i, dummy.matrix);

      const cableLen = working
        ? 0.76 + loadingPhase * (1.16 + 0.32 * ease(0.68, 0.96)) - lift * 1.10
        : (i === 0 || i === 2)
          ? 0.85 + altLift * 0.85
          : 0.76;
      const sway = working
        ? 0.04 * lift * Math.sin(cycle * 20)
        : (i === 0 || i === 2) ? 0.025 * Math.sin(seconds * 1.8 + i) : 0;

      dummy.position.set(cx, 3.04 - cableLen, tz + Math.sin(sway) * 0.12);
      dummy.rotation.set(sway, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      spreaders.setMatrixAt(i, dummy.matrix);

      if (working) {
        spreaderWorldPos.copy(dummy.position);
        spreaderMat.copy(dummy.matrix);
        if (cranePickActive && cycle >= 0.14) {
          liftedContainerMat.multiplyMatrices(spreaderMat, loadOffset);
          hasLifted = true;
        }
      }

      cableOffsets.forEach(([ox, oz], k) => {
        dummy.position.set(cx + ox, 3.04 - cableLen * 0.5, tz + oz + Math.sin(sway) * 0.06);
        dummy.rotation.set(sway, 0, 0);
        dummy.scale.set(1, cableLen, 1);
        dummy.updateMatrix();
        cables.setMatrixAt(i * 4 + k, dummy.matrix);
      });
    });

    trolleys.instanceMatrix.needsUpdate = true;
    cables.instanceMatrix.needsUpdate = true;
    spreaders.instanceMatrix.needsUpdate = true;

    return { spreaderWorldPos, liftedContainerMat: hasLifted ? liftedContainerMat : null };
  }

  return { group, update };
}
