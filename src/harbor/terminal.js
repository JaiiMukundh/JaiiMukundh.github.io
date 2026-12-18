import * as T from 'three';
import { createFestoons, weatherCranePaint } from './craneFinish.js';
import { buildGantry, buildJib, buildTrolley, buildSpreader, buildTractor } from './gantry.js';
import { entryBay } from './containers.js';
import { createDockLife } from './dockLife.js';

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

function craneSigns(craneXs) {
  const n = craneXs.length;
  const atlas = document.createElement('canvas');
  atlas.width = 512;
  atlas.height = 128 * n;
  const ctx = atlas.getContext('2d');
  const parts = [];
  craneXs.forEach((x,i) => {
    const y = i * 128;
    ctx.fillStyle = '#f7eede'; ctx.fillRect(0,y,512,128);
    ctx.fillStyle = '#1b46e0'; ctx.fillRect(0,y,19,128);
    ctx.fillStyle = '#0a1b3d'; ctx.font = 'bold 88px Arial';
    ctx.fillText(String(i+1).padStart(2,'0'),34,y+99);
    ctx.fillRect(164,y+22,4,82);
    ctx.font = 'bold 38px Arial'; ctx.fillText('QUAYSIDE',187,y+60);
    ctx.font = '24px monospace'; ctx.fillText('STS  /  65 t',188,y+96);
    const g = new T.PlaneGeometry(1.09,.268);
    const uv = g.attributes.uv;
    for (let j=0;j<uv.count;j++) uv.setY(j,(n-1-i+.015+.97*uv.getY(j))/n);
    parts.push({geometry:g,matrix:new T.Matrix4().makeTranslation(x,3.20,-1.87)});
  });
  const map = new T.CanvasTexture(atlas);
  map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4;
  return new T.Mesh(mergeParts(parts),new T.MeshStandardMaterial({map,roughness:.72}));
}

export function createTerminal(quayTextures) {
  const group = new T.Group();
  const craneXs = [-6.2, -2.45, entryBay.x, 5.15];
  const extraCraneXs = [-39, -32, -20.6, -15.8, 12, 17.6, 30.4];
  const outerCraneXs = [-97,-91,-68,-52,45,52,79,86];
  const allCraneXs = [...extraCraneXs, ...craneXs].sort((a,b)=>a-b);

  const matConcrete = new T.MeshStandardMaterial({
    map: quayTextures.map,
    normalMap: quayTextures.normalMap,
    normalScale: new T.Vector2(0.75, 0.75),
    color: 0xbcc7d8,
    roughness: 0.88,
    metalness: 0.05,
  });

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
    color: 0x56709a,
    roughness: 0.88,
    metalness: 0.12,
  });

  const matGraphite = new T.MeshStandardMaterial({
    color: 0x142238,
    roughness: 0.48,
    metalness: 0.58,
  });

  const matAccentBlue = new T.MeshStandardMaterial({
    color: 0x1b46e0,
    roughness: 0.42,
    metalness: 0.28,
  });

  const matWarehouse = new T.MeshStandardMaterial({
    map: quayTextures.corrDiff,
    normalMap: quayTextures.corrNor,
    color: 0x5c7598,
    roughness: 0.65,
    metalness: 0.35,
  });

  const matEmissive = new T.MeshStandardMaterial({
    color: 0xf4f7fb,
    emissive: 0xcfe4ff,
    emissiveIntensity: 2.6,
    roughness: 0.2,
  });

  const { buckets, box, cyl } = buildPartCollector();

  // Quay deck slab (extended wide to eliminate horizon slab edges) + tidal wall face + safety coping edge
  box(matConcrete, 0, 0.16, -52.3, 668, 0.56, 102.2);
  box(matGraphite, 0, -0.58, -1.36, 668, 1.0, 0.42);
  box(matCraneBody, 0, 0.43, -1.32, 668, 0.04, 0.20);

  // Keep the waterfront streets and rail line visible behind the port.
  // Only the tank farms interrupt the view between the warehouses.
  for (const sx of [-28, -24.5, -21, 21, 24.5]) {
    cyl(matDistant, sx, 1.65, -23.5, 1.35, 2.6);
  }
  // Bulk cargo berths interrupt the container quay. The bins share a
  // raised loading gallery, a head house and a conveyor down to the sheds.
  for(const [center,n,rise] of [[-26,4,3.9],[-10.6,3,2.75],[23,5,3.3]]){
    const z=-3.76, top=.44+rise;
    for(let j=0;j<n;j++){
      const x=center+1.02*(j-(n-1)*.5);
      cyl(matCraneBody,x,.44+rise/2,z,.483,rise);
      for(const y of [top-.44,top-.15,top])cyl(matGraphite,x,y,z,.49,.038);
      cyl(matDistant,x,top+.105,z,.19,.21);
      for(const side of [-1,1])box(matGraphite,x+side*.32,top+.28,z,.04,.56,.055);
    }
    box(matWarehouse,center,top+.61,z,n+.36,.24,.39);
    box(matConcrete,center-n*.5,top-.28,z,.62,2.38,.88);
    box(matGraphite,center-n*.5,top+.93,z,.73,.09,1);
    box(matEmissive,center-n*.5,top+.56,z+.45,.45,.12,.04);
    for(const dz of [-.24,.24]){
      box(matCraneBody,center,top+.9,z+dz,n,.03,.03);
      for(let k=0;k<n*2;k++)box(matGraphite,center-n*.5+k*.5,top+.8,z+dz,.018,.22,.018);
    }
  }
  // Rubber quay fenders + double-bitt bollards + full-length crane rails
  for (let x = -330; x <= 330; x += 4.0) {
    cyl(matGraphite, x, 0.47, -1.12, 0.11, 0.46);
    box(matGraphite, x, 0.46, -1.46, 0.18, 0.04, 0.18);
    cyl(matGraphite, x - 0.045, 0.52, -1.46, 0.035, 0.11);
    cyl(matGraphite, x + 0.045, 0.52, -1.46, 0.035, 0.11);
  }
  for (const z of [-1.85, -3.45]) box(matGraphite, 0, 0.45, z, 664, 0.055, 0.09);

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
  const mastXs = [];
  for (let mx = -308; mx <= 308; mx += 11) mastXs.push(mx);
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

  // A vertex-colour finish lets the paint, zinc plates and dark running
  // gear share a single draw per moving assembly.
  const enamel = new T.MeshStandardMaterial({
    vertexColors: true, roughness: .58, metalness: .24, envMapIntensity: .85,
  });
  weatherCranePaint(enamel);
  const festoons = createFestoons(craneXs);
  group.add(festoons.mesh);
  const dummy = new T.Object3D();
  function install(geometry, material, count, moves = false) {
    const mesh = new T.InstancedMesh(geometry, material, count);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (moves) {
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.frustumCulled = false;
    }
    group.add(mesh);
    return mesh;
  }
  function staticCranes(geometry, positions, castShadow = true) {
    const mesh = install(geometry, enamel, positions.length);
    positions.forEach((x,i) => mesh.setMatrixAt(i, new T.Matrix4().makeTranslation(x,0,0)));
    mesh.frustumCulled = !castShadow;
    mesh.castShadow = castShadow;
    // Keep gantries out of the water pass. Their dark legs break into
    // isolated blocks on the rippled near water.
  }
  staticCranes(buildGantry(),craneXs);
  staticCranes(buildJib(false),craneXs.slice(0,3));
  staticCranes(buildJib(true),craneXs.slice(3));
  staticCranes(buildGantry(),extraCraneXs,false);
  staticCranes(buildJib(true),[-39,-20.6,12,30.4],false);
  staticCranes(buildJib(false),[-32,-15.8,17.6],false);
  const outlyingGantry=buildGantry(), outlyingJib=buildJib(true);
  staticCranes(outlyingGantry,outerCraneXs.slice(0,4),false);
  staticCranes(outlyingGantry,outerCraneXs.slice(4),false);
  staticCranes(outlyingJib,outerCraneXs.slice(0,4),false);
  staticCranes(outlyingJib,outerCraneXs.slice(4),false);
  group.add(craneSigns(allCraneXs));

  const life = createDockLife(quayTextures);
  group.add(life.group);

  const trolleys = install(buildTrolley(),enamel,4,true);
  const cables = install(new T.CylinderGeometry(.0085,.0085,1,8),matGraphite,16,true);
  const spreaders = install(buildSpreader(),enamel,4,true);

  // Subtle Floodlight Cones (only visible in mist/dusk!)
  const coneGeo = new T.ConeGeometry(2.1, 4.8, 10, 1, true);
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

  const tractors = install(buildTractor(),enamel,6,true);
  const cableOffsets = [[-.34,-.15],[.34,-.15],[-.34,.15],[.34,.15]];
  const hook=new T.Vector3(),deckHook=new T.Vector3();
  const entryMatrix=new T.Matrix4();
  const contact=.22;
  const coupling=new T.Matrix4().makeTranslation(0,-contact,0);
  const deckRot=new T.Quaternion(),level=new T.Quaternion(),swayRot=new T.Quaternion();
  const up = new T.Vector3(0,1,0), pitch = new T.Vector3(1,0,0);
  const cableHead = new T.Vector3(), cableFoot = new T.Vector3(), line = new T.Vector3();
  const spreaderMat = new T.Matrix4();
  let yardClock = 0, prevSec;

  function update(seconds,activeScenario,vesselMatrix,dive) {
    const dt = prevSec === undefined ? 0 : T.MathUtils.clamp(seconds - prevSec,0,.1);
    prevSec = seconds;
    const truckSpeed = activeScenario === 1 ? 0 : activeScenario === 0 ? .35 : 1.25;
    yardClock += dt * truckSpeed;
    for (let i = 0; i < 6; i++) {
      const dir = i % 2 ? -1 : 1;
      const x = T.MathUtils.euclideanModulo(yardClock * dir + i * 12.5 + 42, 75) - 37.5;
      dummy.position.set(x,.575,dir < 0 ? -4.46 : -3.97);
      dummy.rotation.set(0,dir < 0 ? Math.PI : 0,0);
      dummy.scale.set(1,1,1);
      dummy.updateMatrix();
      tractors.setMatrixAt(i,dummy.matrix);
    }
    tractors.instanceMatrix.needsUpdate = true;
    barriers.visible = activeScenario === 1;
    cones.visible = activeScenario !== 2;
    coneMat.uniforms.uOpacity.value = activeScenario === 1 ? .13 : .085;
    life.update(seconds, activeScenario, dt);

    // Seat all four twistlocks before taking up the load. The same path
    // runs backwards when the visitor scrolls out of the hold.
    deckRot.setFromRotationMatrix(vesselMatrix);
    deckHook.copy(entryBay);deckHook.y+=contact;deckHook.applyMatrix4(vesselMatrix);
    const reach=T.MathUtils.smootherstep(dive,0,.098);
    const descend=T.MathUtils.smootherstep(dive,.075,.20);
    const lift=T.MathUtils.smootherstep(dive,.225,.367);
    const attached=dive>=.20;
    craneXs.forEach((cx,i) => {
      // Adjacent trolleys follow staggered hoist and traverse cycles. A halt
      // freezes them in place; it does not reset their cables or their loads.
      const bg = 1 - Math.abs(T.MathUtils.euclideanModulo(yardClock*.19 + i*.58,2)-1);
      const bgReach = T.MathUtils.smoothstep(bg,.25,.75);
      const bgLift = T.MathUtils.smoothstep(bg,0,.26) - T.MathUtils.smoothstep(bg,.74,1);
      const idleZ = i === 3 ? -2.85 : -2.82 + bgReach * 2.92;
      hook.set(cx,i === 3 ? 2.59 : 1.61+.75*bgLift,idleZ);
      dummy.quaternion.identity();
      let sway = i === 3 ? 0 : .016*Math.sin(2*Math.PI*bgReach);
      if(i===2){
        sway=0;
        hook.set(cx,2.47,T.MathUtils.lerp(-1.48,deckHook.z,reach));
        hook.x=T.MathUtils.lerp(cx,deckHook.x,descend);
        hook.y=T.MathUtils.lerp(2.47,deckHook.y,descend);
        dummy.quaternion.copy(level).slerp(deckRot,descend);
        if(attached){
          // Vertical clearance first. The short trolley traverse and the
          // settling swing are shared by all four cables and the load.
          const across=T.MathUtils.smootherstep(dive,.302,.419);
          hook.copy(deckHook).lerp(cableHead.set(cx,2.27,deckHook.z),lift);
          hook.z-=.39*across;
          sway=.034*Math.sin(across*2*Math.PI)*Math.sin(across*Math.PI);
          dummy.quaternion.copy(deckRot).slerp(level,lift);
        }
      }
      const trolleyZ = hook.z;
      festoons.update(i, trolleyZ);
      hook.z += Math.sin(sway)*.9;
      dummy.quaternion.multiply(swayRot.setFromAxisAngle(pitch,sway));
      dummy.scale.set(1,1,1);
      dummy.position.copy(hook);
      dummy.updateMatrix();
      spreaderMat.copy(dummy.matrix);
      spreaders.setMatrixAt(i,spreaderMat);
      if(i===2){
        if(attached)entryMatrix.multiplyMatrices(spreaderMat,coupling);
        else entryMatrix.makeTranslation(...entryBay.toArray()).premultiply(vesselMatrix);
      }
      dummy.rotation.set(0,0,0);
      dummy.position.set(cx,3.09,trolleyZ);
      dummy.updateMatrix();
      trolleys.setMatrixAt(i,dummy.matrix);
      for (let k=0;k<cableOffsets.length;k++) {
        const [ox,oz] = cableOffsets[k];
        cableHead.set(cx+ox,3.08,trolleyZ+oz);
        cableFoot.set(ox,.059,oz).applyMatrix4(spreaderMat);
        line.subVectors(cableHead,cableFoot);
        const length = line.length();
        dummy.position.copy(cableFoot).lerp(cableHead,.5);
        dummy.quaternion.setFromUnitVectors(up,line.multiplyScalar(1/length));
        dummy.scale.set(1,length,1);
        dummy.updateMatrix();
        cables.setMatrixAt(i*4+k,dummy.matrix);
      }
    });
    trolleys.instanceMatrix.needsUpdate = true;
    cables.instanceMatrix.needsUpdate = true;
    spreaders.instanceMatrix.needsUpdate = true;
    return entryMatrix;
  }
  return {group,update,updateCity:life.updateCity};
}
