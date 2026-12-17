import * as T from 'three';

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

  // Corrugated Side Walls
  const ribs = 18;
  const depth = 0.012;
  for (const side of [1, -1]) {
    const zBase = side * (hz - depth * 0.5);
    for (let i = 0; i < ribs; i++) {
      const t0 = i / ribs, t1 = (i + 1) / ribs;
      const x0 = -hx + t0 * L, x1 = -hx + t1 * L;
      const d0 = (i % 2 === 0 ? 0 : depth) * side;
      const d1 = ((i + 1) % 2 === 0 ? 0 : depth) * side;
      if (side > 0) {
        pushQuad([x0, -hy, zBase + d0], [x1, -hy, zBase + d1], [x1, hy, zBase + d1], [x0, hy, zBase + d0], t0 * 0.68, 0, t1 * 0.68, 1);
      } else {
        pushQuad([x1, -hy, zBase + d1], [x0, -hy, zBase + d0], [x0, hy, zBase + d0], [x1, hy, zBase + d1], t1 * 0.68, 0, t0 * 0.68, 1);
      }
    }
  }

  // Roof corrugations
  for (let i = 0; i < 8; i++) {
    const t0 = i / 8, t1 = (i + 1) / 8;
    const x0 = -hx + t0 * L, x1 = -hx + t1 * L;
    const dy0 = i % 2 === 0 ? 0.006 : 0;
    const dy1 = (i + 1) % 2 === 0 ? 0.006 : 0;
    pushQuad([x0, hy + dy0, hz], [x1, hy + dy1, hz], [x1, hy + dy1, -hz], [x0, hy + dy0, -hz], 0.84 + t0 * 0.16, 0, 0.84 + t1 * 0.16, 1);
  }

  pushQuad([-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz], 0, 0, 0.1, 1);
  pushQuad([hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz], 0.69, 0, 0.99, 1);
  pushQuad([-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz], 0.69, 0, 0.99, 1);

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
    addBox(sx * (hx - 0.014), sy * (hy - 0.014), sz * (hz - 0.014), 0.036, 0.036, 0.036, 0.96, 0.99);
  }
  for (const dz of [-0.095, 0.095]) {
    addBox(hx + 0.006, 0, dz, 0.014, H * 0.85, 0.014, 0.82, 0.84);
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

  // 1. Ship Bays: 7 bays x 4 rows x up to 3 tiers (Bay 0 at x=-2.45 aligns directly under Crane #2!)
  const shipEntries = [];
  for (let bay = 0; bay < 7; bay++) {
    for (let row = 0; row < 4; row++) {
      const x = -2.45 + bay * 0.96;
      const z = (row - 1.5) * 0.42;
      const tiers = bay === 6 ? (row === 1 || row === 2 ? 2 : 1) : (bay === 0 && row === 3 ? 2 : 2 + ((bay + row) % 3 === 0 ? 1 : 0));
      for (let h = 0; h < tiers; h++) {
        const y = 0.72 + h * 0.315;
        const isActiveLoad = bay === 0 && row === 3 && h === tiers - 1;
        const livery = isActiveLoad ? 7 : (bay * 3 + row * 2 + h * 5) % 8;
        const entry = {
          featured: row===3 && h===tiers-1 && bay>=1 && bay<=5,
          localPos: new T.Vector3(x, y, z),
          scale: new T.Vector3(1, 1, 1),
          livery,
          rust: ((bay + h) % 3) * 0.22,
          isShip: true,
        };
        if (isActiveLoad) shipEntries.unshift(entry);
        else shipEntries.push(entry);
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
        instances.push({
          localPos: new T.Vector3(col * 1.55, 0.72 + k * 0.56, -5.2 - row * 0.78),
          scale: new T.Vector3(1.68, 1.76, 1.70),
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
    normalScale: new T.Vector2(0.75, 0.75),
    roughnessMap: atlas.roughnessMap,
    roughness: 0.78,
    metalness: 0.26,
    envMapIntensity: 1.15,
  });

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec4 aVariant;\nvarying vec4 vVariant;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvVariant = aVariant;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec4 vVariant;`)
      .replace(
        '#include <map_fragment>',
        `#ifdef USE_MAP
           vec2 atlasUv = vec2(vMapUv.x, (vVariant.x + vMapUv.y) / 8.0);
           vec4 sampledDiffuseColor = texture2D(map, atlasUv);
           sampledDiffuseColor.rgb *= mix(1.0, 0.86, vVariant.y * (1.0 - vMapUv.y));
           diffuseColor *= sampledDiffuseColor;
         #endif`
      );
  };

  const mesh = new T.InstancedMesh(geo, mat, count);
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

  const tmpMat = new T.Matrix4();
  function updateShipContainers(vesselMatrix, liftedWorldMatrix = null) {
    for (let i = 0; i < shipCount; i++) {
      if (i === 0 && liftedWorldMatrix) {
        mesh.setMatrixAt(0, liftedWorldMatrix);
        continue;
      }
      dummy.position.copy(instances[i].localPos);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.copy(instances[i].scale);
      dummy.updateMatrix();
      tmpMat.multiplyMatrices(vesselMatrix, dummy.matrix);
      mesh.setMatrixAt(i, tmpMat);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  const featured=shipEntries.flatMap((entry,i)=>entry.featured?[i]:[]);
  return { mesh, updateShipContainers, featured };
}
