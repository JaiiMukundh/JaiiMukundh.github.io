import * as THREE from 'three';
import { createHullTextures, createContainerAtlas } from '../src/harbor/textures.js';
import { createShip } from '../src/harbor/ship.js';
import { createPilotLaunch } from '../src/harbor/pilotLaunch.js';
import { buildGantry, buildJib, buildTrolley, buildSpreader, buildTractor } from '../src/harbor/gantry.js';
import { createPortCity } from '../src/harbor/city.js';
import { createQuayFittings } from '../src/harbor/quayFittings.js';
import { createContainerSystem } from '../src/harbor/containers.js';

function makeTexLoader() {
  const manager = new THREE.LoadingManager();
  manager.setURLModifier((url) => {
    if (url.startsWith('assets/')) return `../${url}`;
    return url;
  });
  return new THREE.TextureLoader(manager);
}

const origFactories = {
  'ship': () => {
    const built = createShip(createHullTextures());
    return {
      group: built.group,
      update: (t) => built.update?.(t, 0.2),
      note: 'Original ship.js (untouched read-only mount)',
    };
  },
  'pilot-launch': () => {
    const built = createPilotLaunch();
    built.group.position.set(0, 0, 0);
    return {
      group: built.group,
      update: () => {},
      note: 'Original pilotLaunch.js (untouched read-only mount)',
    };
  },
  'gantry': () => {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.58,
      metalness: 0.24,
    });
    const frame = new THREE.Mesh(buildGantry(), mat);
    const jib = new THREE.Mesh(buildJib(false), mat);
    const trolley = new THREE.Mesh(buildTrolley(), mat);
    trolley.position.set(0, 3.42, 0.1);
    const spreader = new THREE.Mesh(buildSpreader(), mat);
    spreader.position.set(0, 2.25, 0.1);
    [frame, jib, trolley, spreader].forEach((m) => {
      m.castShadow = true;
      m.receiveShadow = true;
      group.add(m);
    });
    // Seat rail trucks at y = 0 (original sits on y = 0.44 quay deck)
    group.position.set(0, -0.44, 2.65);
    const wrap = new THREE.Group();
    wrap.add(group);
    return {
      group: wrap,
      update: () => {},
      note: 'Original gantry.js assembly (untouched read-only mount)',
    };
  },
  'city-row': () => {
    const city = createPortCity();
    const wrap = new THREE.Group();
    const cityObj = city.group || city;
    // Re-center original city strip near origin for direct comparison
    cityObj.position.set(0, 0, 32);
    wrap.add(cityObj);
    return {
      group: wrap,
      update: (t) => city.update?.(t, 0.4),
      note: 'Original city.js (untouched read-only mount, shifted to origin)',
    };
  },
  'quay-fittings': () => {
    const q = createQuayFittings();
    q.position.set(0, 0.15, 0.9);
    const wrap = new THREE.Group();
    wrap.add(q);
    return {
      group: wrap,
      update: () => {},
      note: 'Original quayFittings.js (untouched read-only mount)',
    };
  },
  'containers': () => {
    const sys = createContainerSystem(createContainerAtlas(makeTexLoader()));
    const wrap = new THREE.Group();
    wrap.add(sys.mesh);
    return {
      group: wrap,
      update: () => {},
      note: 'Original containers.js instanced system (untouched read-only mount)',
    };
  },
  'dock-life': () => {
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.56,
      metalness: 0.22,
    });
    const tractor = new THREE.Mesh(buildTractor(), mat);
    tractor.position.y = 0.133;
    tractor.castShadow = true;
    tractor.receiveShadow = true;
    const wrap = new THREE.Group();
    wrap.add(tractor);
    return {
      group: wrap,
      update: () => {},
      note: 'Original terminal tractor from gantry.js (untouched read-only mount)',
    };
  },
};

export function hasOriginal3D(id) {
  return Boolean(origFactories[id]);
}

export function buildOriginalAsset(id) {
  const factory = origFactories[id];
  if (!factory) return null;
  try {
    return factory();
  } catch (err) {
    console.warn(`[asset-lab] Failed to mount original "${id}":`, err);
    return { error: err?.message || String(err) };
  }
}
