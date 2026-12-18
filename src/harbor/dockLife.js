import * as T from 'three';
import { createPortCity } from './city.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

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

function collector() {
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
  const torus = (mat, x, y, z, r, tube) => {
    const geo = new T.TorusGeometry(r, tube, 6, 16);
    push(geo, mat, [x, y, z], [-Math.PI / 2, 0, 0], [1, 1, 1]);
  };
  return { buckets, box, cyl, torus, push, unitBox, unitCyl };
}

function createRibMap() {
  const c = makeCanvas(256, 128), g = c.getContext('2d');
  g.fillStyle = '#f0eee7';
  g.fillRect(0, 0, 256, 128);
  for (let x = 0; x < 256; x += 16) {
    const grd = g.createLinearGradient(x, 0, x + 16, 0);
    grd.addColorStop(0, 'rgba(10,18,28,.30)');
    grd.addColorStop(.28, 'rgba(255,255,255,.16)');
    grd.addColorStop(.62, 'rgba(255,255,255,.05)');
    grd.addColorStop(1, 'rgba(8,14,24,.30)');
    g.fillStyle = grd;
    g.fillRect(x, 0, 16, 128);
  }
  g.fillStyle = 'rgba(8,14,24,.36)';
  g.fillRect(0, 0, 256, 9);
  g.fillRect(0, 119, 256, 9);
  g.fillStyle = 'rgba(232,228,214,.30)';
  g.fillRect(0, 9, 256, 2);
  g.fillStyle = 'rgba(8,14,24,.24)';
  for (const x of [8, 62, 118, 178, 236]) g.fillRect(x, 22, 16, 84);
  // Faded stencil panel and bottom rust wash.
  g.fillStyle = 'rgba(240,235,218,.50)';
  g.font = 'bold 22px Arial';
  g.fillText('45G1', 24, 58);
  g.font = '9px monospace';
  g.fillText('MAX GROSS 30 480 KG', 24, 72);
  const rust = g.createLinearGradient(0, 96, 0, 128);
  rust.addColorStop(0, 'rgba(110,58,34,0)');
  rust.addColorStop(1, 'rgba(110,58,34,.34)');
  g.fillStyle = rust;
  g.fillRect(0, 96, 256, 32);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createSignTexture(title, sub) {
  const c = makeCanvas(512, 84), g = c.getContext('2d');
  g.fillStyle = '#071632';
  g.fillRect(0, 0, 512, 84);
  g.fillStyle = '#1b46e0';
  g.fillRect(0, 0, 16, 84);
  g.fillStyle = '#8fd3ff';
  g.fillRect(16, 0, 496, 3);
  g.fillStyle = '#f7eede';
  g.font = '700 30px "Bricolage Grotesque", Arial, sans-serif';
  g.textBaseline = 'middle';
  g.fillText(title, 36, 34);
  g.fillStyle = '#8fd3ff';
  g.font = '600 14px "Martian Mono", monospace';
  g.fillText(sub, 37, 62);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createBus(mats) {
  const root = new T.Group();
  const { body, stripe, glass, rubber, steel, lamp } = mats;
  const parts = collector();
  const box = parts.box, cyl = parts.cyl;
  box(body, 0, .26, 0, 1.20, .30, .46);
  box(stripe, 0, .16, 0, 1.22, .075, .472);
  box(body, -.42, .37, 0, .34, .16, .44);
  box(glass, -.42, .40, 0, .30, .12, .452);
  box(glass, .06, .18, 0, .64, .14, .468);
  box(steel, .0, .415, 0, .92, .035, .40);
  box(glass, .28, .40, 0, .42, .11, .448);
  for (const x of [-.36, .36]) for (const z of [-.22, .22]) {
    cyl(rubber, x, .11, z, .112, .07, Math.PI / 2, 0, 0);
    cyl(steel, x, .11, z + Math.sign(z) * .04, .055, .025, Math.PI / 2, 0, 0);
  }
  box(lamp, -.2, .32, .225, .14, .07, .02);
  box(lamp, -.2, .32, -.225, .14, .07, .02);
  for (const [mat, list] of parts.buckets) {
    const m = new T.Mesh(mergeParts(list), mat);
    m.castShadow = true;
    m.receiveShadow = true;
    root.add(m);
  }
  return root;
}

export function createDockLife(quayTextures) {
  const group = new T.Group();
  const city = createPortCity();
  group.add(city.group);

  const matCobalt = new T.MeshStandardMaterial({ color: 0x1b46e0, roughness: .46, metalness: .28, envMapIntensity: .9 });
  const matNavy = new T.MeshStandardMaterial({ color: 0x0a1b3d, roughness: .5, metalness: .32 });
  const matSteel = new T.MeshStandardMaterial({ color: 0x9bb0c9, roughness: .42, metalness: .52, envMapIntensity: .9 });
  const matGraphite = new T.MeshStandardMaterial({ color: 0x17243a, roughness: .52, metalness: .48 });
  const matAmber = new T.MeshStandardMaterial({ color: 0xb06b24, roughness: .58, metalness: .18 });
  const matCream = new T.MeshStandardMaterial({ color: 0xf7eede, roughness: .66, metalness: .1 });
  const matRubber = new T.MeshStandardMaterial({ color: 0x131a24, roughness: .82, metalness: .08 });
  const matGlass = new T.MeshStandardMaterial({ color: 0x223f64, roughness: .16, metalness: .4, envMapIntensity: 1.4 });
  const matBeacon = new T.MeshStandardMaterial({ color: 0xffc28a, emissive: 0xff8a3d, emissiveIntensity: 1.6, roughness: .35 });
  const matLamp = new T.MeshStandardMaterial({ color: 0xe9f4ff, emissive: 0x9fd6ff, emissiveIntensity: 1.8, roughness: .22 });
  const matBeaconRed = new T.MeshStandardMaterial({ color: 0xffb0a0, emissive: 0xff5b3d, emissiveIntensity: 1.7, roughness: .35 });

  // Painted concrete slab at the quay wall top.
  quayTextures.wallMap.repeat.set(22, 1);
  const wallMat = new T.MeshStandardMaterial({
    map: quayTextures.wallMap,
    color: 0xd6e0ee,
    roughness: .9,
    metalness: .05,
  });
  const wall = new T.Mesh(new T.PlaneGeometry(668, 1.68), wallMat);
  wall.position.set(0, -0.40, -1.148);
  wall.receiveShadow = true;
  group.add(wall);

  // Full-length yard markings, berth stencils, truck lanes and stains.
  const decalMat = new T.MeshStandardMaterial({
    map: quayTextures.yardDecal,
    transparent: true,
    roughness: .92,
    metalness: .02,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const decal = new T.Mesh(new T.PlaneGeometry(56, 13), decalMat);
  decal.rotation.x = -Math.PI / 2;
  decal.position.set(0, 0.444, -7.8);
  decal.receiveShadow = true;
  group.add(decal);

  // Wet patches that catch the sky and floodlights.
  const puddleMat = new T.MeshStandardMaterial({
    color: 0x18325a,
    roughness: .045,
    metalness: .55,
    transparent: true,
    opacity: .58,
    alphaMap: quayTextures.puddleMask,
    depthWrite: false,
    envMapIntensity: 1.7,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
  });
  const puddleSpots = [
    [-22.4, -3.02, 3.1, 1.5, .18], [-13.2, -2.62, 2.2, 1.2, -.4], [-7.4, -10.25, 3.4, 1.7, .1],
    [1.3, -2.58, 2.7, 1.35, .32], [7.8, -10.6, 2.9, 1.5, -.16], [15.9, -2.82, 3.0, 1.5, .24],
    [21.6, -10.15, 2.4, 1.3, -.28], [-24.6, -10.45, 2.8, 1.4, .42], [26.2, -3.1, 2.5, 1.25, -.12],
    [12.4, -12.2, 2.6, 1.3, .2], [-3.6, -12.35, 3.2, 1.4, -.2], [-30.5, -4.1, 2.8, 1.4, .15], [31.5, -9.6, 3.2, 1.5, -.28],
  ];
  const puddleGeo = new T.PlaneGeometry(1, 1);
  for (const [x, z, w, d, r] of puddleSpots) {
    const p = new T.Mesh(puddleGeo, puddleMat);
    p.rotation.x = -Math.PI / 2;
    p.rotation.z = r;
    p.position.set(x, 0.448, z);
    p.scale.set(w, d, 1);
    group.add(p);
  }

  // Wide yard blocks beyond the ship's berth + outlying stacks into the haze.
  const palette = [
    0x1b46e0, 0x0d2f6e, 0x2c6f9e, 0x0b6353, 0xa96a2c, 0x44699d, 0xd9cfb6,
    0x254e9c, 0x8f5a16, 0xd6c6a2, 0x14345f, 0x3c78a8, 0x6b4a22,
  ];
  const stacks = [];
  let seed = 733;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const heights = [0, 1, 1, 2, 2, 2, 3, 3, 4];
  const addStack = (x, z) => {
    const h = heights[Math.floor(rnd() * heights.length)];
    for (let k = 0; k < h; k++) {
      stacks.push({ x, y: .71 + k * .56, z, liv: palette[Math.floor(rnd() * palette.length)], shade: .82 + rnd() * .28 });
    }
  };
  const block = (xs, zs) => {
    for (const x of xs) for (const z of zs) addStack(x, z);
  };
  const blockXs = (start, count) => Array.from({ length: count }, (_, i) => start + i * 1.55);
  const centralRows = [-5.2, -5.98, -6.76, -7.54, -8.32];
  block(blockXs(-26.4, 6), centralRows);
  block(blockXs(17.8, 6), centralRows);
  // Deep storage rows behind the live berth. Three clear vehicle aisles run
  // through the stacks so the terminal stays operationally legible.
  for (const z of [-9.92, -10.73, -11.54]) {
    for (let i = -10; i <= 10; i++) {
      if (i === -7 || i === 0 || i === 7) continue;
      addStack(i * 1.55, z);
    }
  }
  // Back rows flanking the warehouses.
  block(blockXs(-27.95, 5), [-11.45, -12.23, -13.01]);
  block(blockXs(19.65, 5), [-11.45, -12.23, -13.01]);
  // Outer quay blocks reaching into the distance.
  block(blockXs(-43.4, 10), [-5.2, -5.98, -6.76, -7.54]);
  block(blockXs(29.3, 10), [-5.2, -5.98, -6.76, -7.54]);
  // Break up the outer berths into working lots with open truck approaches.
  for (const start of [-293,-257,-221,-185,-149,-117,-95,-73,-58,47,63,85,107,129,165,201,237,273,309]) {
    block(blockXs(start,7),[-5.2,-5.98,-6.76,-8.32,-9.1]);
    block(blockXs(start+1.55,5),[-11.45,-12.23,-13.01]);
  }

  const stackGeo = new T.BoxGeometry(1.45, 0.54, .65);
  const stackMat = new T.MeshStandardMaterial({
    map: createRibMap(),
    roughness: .62,
    metalness: .25,
    envMapIntensity: .8,
  });
  // Keep the yard densely stocked without drawing every distant container
  // in every frame. Each spatial block gets its own bounds for frustum culling.
  const stackZones = new Map();
  for (const c of stacks) {
    const zone = `${Math.floor((c.x + 46) / 18)}:${Math.floor((-c.z - 4) / 5.2)}`;
    if (!stackZones.has(zone)) stackZones.set(zone, []);
    stackZones.get(zone).push(c);
  }
  const dummy = new T.Object3D();
  const tint = new T.Color();
  for (const zoneStacks of stackZones.values()) {
    const stackMesh = new T.InstancedMesh(stackGeo, stackMat, zoneStacks.length);
    zoneStacks.forEach((c, i) => {
      dummy.position.set(c.x, c.y, c.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      stackMesh.setMatrixAt(i, dummy.matrix);
      tint.setHex(c.liv).multiplyScalar(c.shade);
      stackMesh.setColorAt(i, tint);
    });
    stackMesh.instanceMatrix.needsUpdate = true;
    if (stackMesh.instanceColor) stackMesh.instanceColor.needsUpdate = true;
    stackMesh.castShadow = false;
    stackMesh.receiveShadow = zoneStacks.some(c => c.z > -9);
    stackMesh.frustumCulled = true;
    group.add(stackMesh);
  }

  const parts = collector();
  const { box, cyl, torus } = parts;

  // Mooring ladders up the quay wall.
  for (const x of [-41, -33.5, -26, -18.5, -11.5, -4.6, 2.8, 9.6, 16.8, 24.2, 31.5, 38.8]) {
    box(matGraphite, x - .14, .16, -1.10, .045, .32, .045);
    box(matGraphite, x + .14, .16, -1.10, .045, .32, .045);
    for (let y = .02; y <= 0.28; y += .13) {
      box(matGraphite, x, y, -1.10, .30, .035, .04);
    }
  }

  // Quay edge marker lamps + life rings along the wall.
  for (let x = -317; x <= 317; x += 13) {
    box(matGraphite, x, .58, -1.44, .11, .30, .11);
    box(matLamp, x, .755, -1.44, .085, .085, .085);
  }
  const lifeRingGeo = new T.TorusGeometry(.14, .035, 6, 16);
  for (const x of [-20.5, -8.8, 4.4, 17.6, 30.2]) {
    parts.push(lifeRingGeo, matAmber, [x, .82, -1.16], [0, 0, 0], [1, 1, 1]);
  }

  // Mooring rope coils laid near the bitts.
  for (const x of [-11.8, -3.9, 6.25, 18.35, 30.4]) {
    torus(matCream, x, .475, -1.62, .17, .035);
  }

  // Warehouse canopies and crate clusters.
  for (const wx of [-10.5, 9.8]) {
    box(matCream, wx, 1.90, -12.92, 11.4, .08, .72);
    for (const dx of [-5.2, -2.6, 0, 2.6, 5.2]) {
      box(matGraphite, wx + dx, 1.58, -12.62, .06, .62, .06);
    }
  }
  const crateSpots = [
    [-16.1, -12.5, .55, .5, .7, 0], [-15.4, -12.2, .45, .42, .5, 1], [-15.65, -12.35, .38, .34, .42, .52],
    [15.0, -12.55, .6, .54, .68, 0], [14.3, -12.25, .44, .4, .5, 0], [14.62, -12.42, .36, .32, .4, .5],
    [-28.4, -11.5, .65, .6, .75, 0], [27.6, -12.4, .58, .52, .7, 0],
  ];
  crateSpots.forEach(([x, z, w, h, d, lift], i) => {
    box(i % 3 === 0 ? matCream : matAmber, x, .44 + lift + h / 2, z, w, h, d, 0, i % 2 ? .16 : -.12, 0);
  });

  // Two signboards on the warehouse fascia.
  const signDefs = [
    [-10.5, 2.13, 'FORMCEPT TERMINAL', 'BERTH 04 · QUAYSIDE'],
    [9.8, 2.13, 'BERTH 04', 'STS 04-07 · 65 t'],
  ];
  for (const [x, y, title, sub] of signDefs) {
    const mat = new T.MeshStandardMaterial({ map: createSignTexture(title, sub), roughness: .58, metalness: .15 });
    const sign = new T.Mesh(new T.PlaneGeometry(4.2, .68), mat);
    sign.position.set(x, y, -13.30 + 2.9 + .035);
    sign.position.z = -13.23;
    group.add(sign);
  }

  // Control tower left of the warehouse.
  const tx = -19.6, tz = -15.2;
  box(matCream, tx, 1.86, tz, 1.25, 2.84, 1.25);
  box(matCobalt, tx, 1.02, tz, 1.31, .62, 1.31);
  box(matNavy, tx, 3.46, tz, 1.56, .16, 1.56);
  box(matGlass, tx, 3.78, tz, 1.62, .48, 1.62);
  box(matCream, tx, 4.10, tz, 1.78, .14, 1.78);
  box(matGraphite, tx, 4.24, tz, 1.0, .16, 1.0);
  box(matCream, tx, 4.58, tz, .62, .52, .62);
  cyl(matSteel, tx, 5.35, tz, .045, 1.10);
  box(matBeaconRed, tx, 6.0, tz, .11, .14, .11);
  box(matSteel, tx - .80, 3.60, tz, .04, .55, .04);
  box(matSteel, tx + .80, 3.60, tz, .04, .55, .04);
  box(matSteel, tx, 3.88, tz - .80, 1.64, .045, .045);
  box(matSteel, tx, 3.88, tz + .80, 1.64, .045, .045);

  // Simple equipment clusters: forklifts near the outer yard lanes, vans by the warehouses.
  const addForklift = (fx, fz, dir = 1) => {
    const gy = .44;
    for (const dx of [-.20, .22]) for (const dz of [-.21, .21]) {
      cyl(matRubber, fx + dx * dir, gy + .115, fz + dz, .115, .075, Math.PI / 2, 0, 0);
      cyl(matSteel, fx + dx * dir, gy + .115, fz + dz + Math.sign(dz) * .045, .055, .022, Math.PI / 2, 0, 0);
    }
    box(matCobalt, fx, gy + .29, fz, .66, .26, .40);
    box(matAmber, fx - .34 * dir, gy + .34, fz, .26, .30, .42);
    box(matCream, fx - .04 * dir, gy + .66, fz, .34, .30, .36);
    box(matGlass, fx - .04 * dir, gy + .68, fz, .30, .21, .372);
    box(matSteel, fx + .25 * dir, gy + .72, fz, .10, .92, .34);
    box(matGraphite, fx + .33 * dir, gy + .52, fz, .10, .16, .36);
    for (const dz of [-.10, .10]) box(matSteel, fx + .46 * dir, gy + .20, fz + dz, .42, .035, .07);
    box(matBeacon, fx - .04 * dir, gy + .83, fz, .06, .05, .06);
  };
  addForklift(-28.6, -6.1, 1);
  addForklift(28.9, -4.33, -1);
  addForklift(16.9, -12.15, 1);
  addForklift(-24.9, -12.2, -1);

  const addVan = (vx, vz, bodyMat, stripeMat) => {
    const gy = .44;
    for (const dx of [-.32, .32]) for (const dz of [-.21, .21]) {
      cyl(matRubber, vx + dx, gy + .12, vz + dz, .12, .075, Math.PI / 2, 0, 0);
    }
    box(bodyMat, vx, gy + .38, vz, 1.02, .44, .44);
    box(stripeMat, vx, gy + .30, vz, 1.04, .09, .452);
    box(matGlass, vx + .36, gy + .48, vz, .24, .18, .455);
    box(matGlass, vx - .42, gy + .58, vz, .30, .05, .33);
    box(matCream, vx, gy + .61, vz, 1.04, .035, .40);
  };
  addVan(-12.8, -12.35, matCream, matCobalt);
  addVan(11.6, -12.4, matCobalt, matCream);
  addVan(-21.8, -3.02, matAmber, matCream);

  // Long transit sheds and a few bulk terminals give the ends of the quay
  // a different working silhouette from the central container berth.
  for (const x of [-104,-84,-64,56,74,98]){
    box(matGraphite,x,1.12,-17.8,7.2,1.34,3.48);
    box(matSteel,x,1.86,-17.8,7.52,.20,3.75);
    for(let bay=-2;bay<=2;bay++){
      box(matCream,x+bay*1.32,1.08,-16.04,.92,1.04,.061);
      box(matNavy,x+bay*1.32,.972,-16.002,.80,.81,.045);
      box(matLamp,x+bay*1.32,1.58,-15.98,.24,.043,.073);
    }
    addVan(x+2.1,-14.96,matCream,matCobalt);
    addForklift(x-2.2,-14.35,1);
  }
  for(const x of [-126,-122,119,123]){
    cyl(matCream,x,1.75,-19.3,1.63,2.62);
    cyl(matSteel,x,3.13,-19.3,1.69,.15);
    cyl(matGraphite,x,3.35,-19.3,.24,.48);
  }

  // Merge static detail buckets into a handful of draw calls.
  for (const [mat, list] of parts.buckets) {
    const m = new T.Mesh(mergeParts(list), mat);
    m.castShadow = false;
    m.receiveShadow = true;
    group.add(m);
  }

  // Rotating radar bar on the control tower + pulsing beacons.
  const radar = new T.Mesh(new T.BoxGeometry(.56, .045, .055), matSteel);
  radar.position.set(tx, 6.02, tz);
  group.add(radar);

  // Shuttle bus that loops along the rear yard lane.
  const bus = createBus({ body: matCream, stripe: matCobalt, glass: matGlass, rubber: matRubber, steel: matSteel, lamp: matBeacon });
  bus.position.set(-6, .44, -10.28);
  group.add(bus);

  let prevSeconds = 0;
  let busClock = 6;
  function update(seconds, activeScenario, dt) {
    const delta = dt === undefined ? Math.max(0, Math.min(.1, seconds - prevSeconds)) : dt;
    prevSeconds = seconds;
    const speed = activeScenario === 1 ? 0 : activeScenario === 0 ? .45 : 1;
    busClock += delta * speed;
    bus.position.x = T.MathUtils.euclideanModulo(busClock * 2.8 + 10, 74) - 37;
    radar.rotation.y = seconds * .85;
    const pulse = Math.pow(Math.max(0, Math.sin(seconds * 2.1 + .6)), 5);
    matBeaconRed.emissiveIntensity = 1.1 + pulse * 3.4;
    matBeacon.emissiveIntensity = 1.2 + .5 * Math.sin(seconds * 1.7);
    matLamp.emissiveIntensity = activeScenario === 1 ? 2.1 : 1.5 + .25 * Math.sin(seconds * 1.2);
  }

  return { group, update, updateCity: city.update };
}
