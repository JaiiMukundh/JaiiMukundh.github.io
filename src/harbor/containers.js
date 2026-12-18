import * as T from 'three';

// Top active load, measured at its centre in vessel coordinates.
export const entryBay = new T.Vector3(1.39, 1.043, .63);

function buildCorrugatedContainerGeometry() {
  // 40ft container scaled cleanly to 10.8u ship bays: L=0.86, H=0.31, W=0.38
  const L = 0.86;
  const H = 0.31;
  const W = 0.38;
  const hx = L / 2, hy = H / 2, hz = W / 2;

  const positions = [], normals = [], uvs = [];
  const pushTri = (a, b, c, n, ua, ub, uc) => {
    positions.push(...a, ...b, ...c);
    normals.push(...n, ...n, ...n);
    uvs.push(...ua, ...ub, ...uc);
  };
  const pushQuad = (a, b, c, d, u0, v0, u1, v1) => {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [
      ab[1] * ac[2] - ab[2] * ac[1],
      ab[2] * ac[0] - ab[0] * ac[2],
      ab[0] * ac[1] - ab[1] * ac[0],
    ];
    const len = Math.hypot(n[0], n[1], n[2]) || 1;
    n[0] /= len; n[1] /= len; n[2] /= len;
    pushTri(a, b, c, n, [u0, v0], [u1, v0], [u1, v1]);
    pushTri(a, c, d, n, [u0, v0], [u1, v1], [u0, v1]);
  };

  // The pressing has flat crowns, bevelled returns and a recessed web.
  // The narrow edge rails run continuously past the pressed side wall.
  const sideRibs = 15;
  for (const side of [1, -1]) {
    for (let i = 0; i < sideRibs; i++) {
      const folded = [[0, .003], [.35, .003], [.48, -.005], [.86, -.005], [1, .003]];
      for (let j = 0; j < folded.length - 1; j++) {
        const [f0, d0] = folded[j], [f1, d1] = folded[j + 1];
        const t0 = (i + f0) / sideRibs, t1 = (i + f1) / sideRibs;
        const x0 = -hx + t0 * L, x1 = -hx + t1 * L;
        const z0 = side * (hz + d0), z1 = side * (hz + d1);
        const lo = -hy + .009, hi = hy - .009;
        if (side > 0) {
          pushQuad([x0, lo, z0], [x1, lo, z1], [x1, hi, z1], [x0, hi, z0], .005 + .585*t0, .02, .005 + .585*t1, .98);
        } else {
          pushQuad([x1, lo, z1], [x0, lo, z0], [x0, hi, z0], [x1, hi, z1], .59 - .585*t1, .02, .59 - .585*t0, .98);
        }
      }
    }
  }

  // Roof corrugations
  for (let i = 0; i < 10; i++) {
    const t0 = i / 10, t1 = (i + 1) / 10;
    const x0 = -hx + t0 * L, x1 = -hx + t1 * L;
    const dy0 = i % 2 === 0 ? 0.006 : 0;
    const dy1 = (i + 1) % 2 === 0 ? 0.006 : 0;
    pushQuad([x0, hy + dy0, hz], [x1, hy + dy1, hz], [x1, hy + dy1, -hz], [x0, hy + dy0, -hz], 0.79 + t0 * 0.18, .02, 0.79 + t1 * 0.18, .98);
  }

  pushQuad([-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz], 0, 0, 0.1, 1);
  pushQuad([hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz], 0.60, .005, 0.783, .995);
  pushQuad([-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz], 0.60, .005, 0.783, .995);

  const addBox = (cx, cy, cz, sx, sy, sz, u0, u1) => {
    const x0 = cx - sx / 2, x1 = cx + sx / 2;
    const y0 = cy - sy / 2, y1 = cy + sy / 2;
    const z0 = cz - sz / 2, z1 = cz + sz / 2;
    pushQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], u0, 0, u1, 0.15);
    pushQuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], u0, 0, u1, 0.15);
    pushQuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], u0, 0, u1, 0.15);
    pushQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], u0, 0, u1, 0.15);
    pushQuad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], u0, 0, u1, 0.15);
  };

  for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(sx * (hx - 0.014), sy * (hy - 0.014), sz * (hz - 0.014), 0.034, 0.027, 0.032, 0.992, 0.996);
  }
  for (const side of [-1, 1]) {
    for (const y of [-hy + .006, hy - .006]) {
      addBox(0, y, side * (hz+.002), L, .015, .013, .004, .59);
    }
    for (const x of [-hx + .009, hx - .009]) {
      addBox(x, 0, side * (hz+.002), .018, H-.02, .013, .993, .997);
    }
    for (const dz of [-.132, -.047, .047, .132]) {
      addBox(side * (hx + .001), 0, dz, .004, H * .90, .004, .979, .987);
    }
  }

  // End doors: full-height locking bars with hinge leaves, handles and a
  // rolled threshold, so the short faces read as container doors up close.
  for (const end of [-1, 1]) {
    const face = end * (hx + .0035);
    for (const z of [-.128, -.044, .044, .128]) {
      addBox(face, 0, z, .005, H - .026, .005, .979, .987);
      for (const y of [-hy + .03, hy - .03]) {
        addBox(face + end * .0015, y, z, .009, .013, .011, .992, .996);
      }
      addBox(face + end * .0025, -.004, z, .006, .011, .017, .992, .996);
    }
    addBox(end * (hx + .0015), -hy + .004, 0, .007, .009, W - .014, .979, .987);
    addBox(end * (hx + .0015), hy - .0035, 0, .007, .007, W - .014, .979, .987);
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  return geo;
}

export function createContainerSystem(atlas) {
  const geo = buildCorrugatedContainerGeometry();
  const instances = [];

  // The articulated container occupies the outside slot of bay 4 throughout.
  const shipEntries = [];
  for (let bay = 0; bay < 7; bay++) {
    for (let row = 0; row < 4; row++) {
      const x = -2.45 + bay * 0.96;
      const z = (row - 1.5) * 0.42;
      const tiers = bay === 6 ? (row === 1 || row === 2 ? 2 : 1) : (bay === 0 && row === 3 ? 2 : 2 + ((bay + row) % 3 === 0 ? 1 : 0));
      for (let h = 0; h < tiers; h++) {
        const y = 0.72 + h * 0.323;
        if (bay === 4 && row === 3 && h === tiers - 1) continue;
        const branded = bay === 0 && row === 3 && h === tiers - 1;
        const livery = branded ? 7 : (bay * 3 + row * 2 + h * 5) % 8;
        const entry = {
          localPos: new T.Vector3(x, y, z),
          scale: new T.Vector3(1, 1, 1),
          livery,
          rust: ((bay + row + h) % 4) * 0.18,
          isShip: true,
        };
        shipEntries.push(entry);
      }
    }
  }
  instances.push(...shipEntries);

  // 2. Terminal Yard Container Stacks
  let seed = 94;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let row = 0; row < 6; row++) {
    for (let col = -8; col <= 8; col++) {
      const n = Math.floor(rnd() * 4);
      for (let k = 0; k < n; k++) {
        const liv = Math.floor(rnd() * 8);
        // Small dimensional jitter keeps a stack from reading as one extruded
        // block: real boxes are never exactly the same length.
        const jitter = 0.975 + rnd() * 0.05;
        instances.push({
          localPos: new T.Vector3(col * 1.55, 0.72 + k * 0.56, -5.2 - row * 0.78),
          scale: new T.Vector3(1.68 * jitter, 1.76, 1.70 * jitter),
          livery: liv,
          rust: rnd() * 0.45,
          isShip: false,
        });
      }
    }
  }

  const count = instances.length;
  const variants = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    variants[i * 4 + 0] = instances[i].livery;
    variants[i * 4 + 1] = instances[i].rust;
  }
  geo.setAttribute('aVariant', new T.InstancedBufferAttribute(variants, 4));

  const mat = new T.MeshStandardMaterial({
    map: atlas.map,
    normalMap: atlas.normalMap,
    normalScale: new T.Vector2(.42, .42),
    roughnessMap: atlas.roughnessMap,
    roughness: 0.66,
    metalness: 0.34,
    envMapIntensity: 1.3,
  });

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec4 aVariant;\nvarying vec4 vVariant;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvVariant = aVariant;
        vVariant.z = smoothstep(-.155,-.095,position.y);
        vVariant.w = 1.0-smoothstep(.389,.431,abs(position.x));`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec4 vVariant;`)
      .replace(
        '#include <map_fragment>',
        `#ifdef USE_MAP
           vec2 atlasUv = vec2(vMapUv.x, (7.0 - vVariant.x + clamp(vMapUv.y, .009, .991)) / 8.0);
           vec4 sampledDiffuseColor = texture2D(map, atlasUv);
           sampledDiffuseColor.rgb *= mix(1.0, 0.86, vVariant.y * (1.0 - vMapUv.y));
           sampledDiffuseColor.rgb *= (.65+.35*vVariant.z)*(.80+.20*vVariant.w);
           diffuseColor *= sampledDiffuseColor;
         #endif`
      )
      .replace('#include <roughnessmap_fragment>', `
        float roughnessFactor = roughness;
        #ifdef USE_ROUGHNESSMAP
          roughnessFactor *= texture2D(roughnessMap, atlasUv).g;
        #endif`);
  };

  const mesh = new T.InstancedMesh(geo, mat, count);
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  // Water blurs fine corrugations. Reflect just the six faces of each
  // container, sharing its live transform, paint and weathering.
  const proxy = new T.BoxGeometry(.86, .31, .38);
  const uv = proxy.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const [u, width] = i < 8 ? [.60, .183] : i < 16 ? [.79, .18] : [.005, .585];
    uv.setX(i, u + uv.getX(i) * width);
  }
  proxy.setAttribute('aVariant', geo.getAttribute('aVariant'));
  const reflection = new T.InstancedMesh(proxy, mat, count);
  reflection.instanceMatrix = mesh.instanceMatrix;
  reflection.layers.set(1);
  reflection.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;

  const dummy = new T.Object3D();
  const shipCount = shipEntries.length;
  for (let i = shipCount; i < count; i++) {
    dummy.position.copy(instances[i].localPos);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.copy(instances[i].scale);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;

  const deck=shipEntries.map(entry=>new T.Matrix4().makeTranslation(...entry.localPos.toArray()));
  const tmpMat=new T.Matrix4();
  function updateShipContainers(vesselMatrix) {
    for(let i=0;i<shipCount;i++){
      mesh.setMatrixAt(i,tmpMat.multiplyMatrices(vesselMatrix,deck[i]));
    }
    mesh.instanceMatrix.addUpdateRange(0,shipCount*16);
    mesh.instanceMatrix.needsUpdate=true;
  }

  return { mesh, reflection, updateShipContainers };
}
