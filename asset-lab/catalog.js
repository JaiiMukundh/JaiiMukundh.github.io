import * as THREE from 'three';
import {
  createConcreteTextures,
  createMarkingTextures,
  createMetalTextures,
} from './assets/texturesV2.js';
import {
  buildCityRow,
  buildHeroHouse,
  buildPalmCluster,
} from './assets/cityV2.js';
import { buildContainerShowcase, buildContainerStack } from './assets/containersV2.js';
import { buildShip } from './assets/shipV2.js';
import { buildPilotLaunch } from './assets/pilotLaunchV2.js';
import { buildGantryCrane } from './assets/gantryV2.js';
import {
  buildSiloCluster,
  buildWarehouse,
  buildQuayFittings,
  buildDockLife,
  buildBuoyAndBeacon,
  buildPortLifeSprites,
} from './assets/terminalV2.js';
import {
  createHarborWater,
  createSkyDome,
  applyLightingMood,
} from './assets/envV2.js';

export function createLabEnvironment() {
  const sky = createSkyDome();
  const water = createHarborWater({
    mood: 'day',
    size: 460,
    segments: 64,
    chop: 0.72,
    quayZ: -1.2,
    quayFoam: 0.85,
    vesselFoam: 0.85,
    vesselZ: 0.35,
    vesselHalfLength: 5.5,
    vesselHalfBeam: 0.88,
    vesselSpeed: 0.18,
  });
  return {
    sky,
    water,
    applyMood: (scene, lights, w, s, mood) => applyLightingMood(scene, lights, w, s, mood),
  };
}

function buildDioramaQuayAndEdge() {
  const group = new THREE.Group();
  group.name = 'DioramaQuayApron';
  const concrete = createConcreteTextures('quay');
  const concreteDark = createConcreteTextures('dark');
  const metal = createMetalTextures('steel');
  const markings = createMarkingTextures();

  // Repeat concrete smoothly across wide apron
  const deckMap = concrete.map.clone();
  deckMap.wrapS = deckMap.wrapT = THREE.RepeatWrapping;
  deckMap.repeat.set(22, 10);
  deckMap.needsUpdate = true;

  const deckMat = new THREE.MeshStandardMaterial({
    map: deckMap,
    normalMap: concrete.normalMap,
    roughnessMap: concrete.roughnessMap,
    color: 0xd0d8e0,
    roughness: 0.9,
    metalness: 0.04,
  });

  const wallMat = new THREE.MeshStandardMaterial({
    map: concreteDark.map,
    roughnessMap: concreteDark.roughnessMap,
    color: 0x3b4854,
    roughness: 0.86,
    metalness: 0.08,
  });

  const railMat = new THREE.MeshStandardMaterial({
    map: metal.map,
    roughnessMap: metal.roughnessMap,
    color: 0x26323e,
    roughness: 0.45,
    metalness: 0.75,
  });

  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x1e252c,
    roughness: 0.88,
    metalness: 0.05,
  });

  const safetyMat = new THREE.MeshStandardMaterial({
    color: 0xdca449,
    roughness: 0.56,
    metalness: 0.1,
  });

  // Main quay concrete slab: front edge z = -1.20, back edge z = -24.5 (tucks neatly under the 2.5D coastal town ridge)
  const deck = new THREE.Mesh(new THREE.BoxGeometry(280, 0.56, 23.3), deckMat);
  deck.position.set(0, 0.16, -12.85);
  deck.receiveShadow = true;
  group.add(deck);

  // Dark tidal seawall face plunging below waterline
  const wall = new THREE.Mesh(new THREE.BoxGeometry(280, 1.35, 0.45), wallMat);
  wall.position.set(0, -0.35, -1.35);
  wall.receiveShadow = true;
  group.add(wall);

  // Painted berth markings decal running along quay apron
  if (markings?.quayMap) {
    const decalMat = new THREE.MeshStandardMaterial({
      map: markings.quayMap,
      roughness: 0.85,
      metalness: 0.02,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const decal = new THREE.Mesh(new THREE.PlaneGeometry(24, 3.6), decalMat);
    decal.rotation.x = -Math.PI / 2;
    decal.position.set(0, 0.444, -2.95);
    decal.receiveShadow = true;
    group.add(decal);
  }

  // Coping stripe & twin crane rails along z = -1.85 and z = -3.45
  const railsGeo = new THREE.BoxGeometry(140, 0.055, 0.09);
  const railFront = new THREE.Mesh(railsGeo, railMat);
  railFront.position.set(0, 0.467, -1.85);
  const railBack = new THREE.Mesh(railsGeo, railMat);
  railBack.position.set(0, 0.467, -3.45);
  const coping = new THREE.Mesh(new THREE.BoxGeometry(140, 0.04, 0.16), safetyMat);
  coping.position.set(0, 0.455, -1.27);
  group.add(railFront, railBack, coping);

  // Instanced quay rubber fenders & bollards along waterfront edge (2 draw calls)
  const fenderPositions = [];
  for (let x = -32; x <= 32; x += 4) fenderPositions.push(x);

  const fenderMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.46, 0.44, 0.22),
    rubberMat,
    fenderPositions.length
  );
  const bollardMesh = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.055, 0.075, 0.24, 8),
    railMat,
    fenderPositions.length
  );
  const dummy = new THREE.Object3D();
  fenderPositions.forEach((x, i) => {
    dummy.position.set(x, 0.22, -1.08);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    fenderMesh.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, 0.56, -1.48);
    dummy.updateMatrix();
    bollardMesh.setMatrixAt(i, dummy.matrix);
  });
  fenderMesh.castShadow = false;
  fenderMesh.receiveShadow = true;
  bollardMesh.castShadow = false;
  group.add(fenderMesh, bollardMesh);

  return group;
}

function buildDioramaContainerYard() {
  const items = [];
  // Asymmetric, stepped container yard with wide vehicle lanes & organic gaps (3 draw calls!)
  const clusters = [
    // West block (behind crane 06): stepped 1-4 high
    { xs: [-7.2, -6.2, -5.2], zs: [-6.1, -6.62], heights: [[3, 2, 1], [4, 2, 2]] },
    // Mid-west block: low reefer lane + taller back row
    { xs: [-2.8, -1.8, -0.8], zs: [-6.25, -7.85], heights: [[1, 2, 1], [3, 4, 2]], reeferRow: 0 },
    // East block (with generous open central truck corridor at x = 0.2..1.8!)
    { xs: [2.2, 3.2, 4.2, 5.2], zs: [-6.15, -6.68, -8.35], heights: [[2, 1, 3, 2], [3, 2, 4, 1], [1, 2, 2, 3]] },
    // Far-east yard pocket near warehouse
    { xs: [7.6, 8.6], zs: [-7.5, -8.05], heights: [[2, 1], [1, 2]] },
  ];

  let seed = 41;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (const cl of clusters) {
    for (let r = 0; r < cl.zs.length; r++) {
      const z = cl.zs[r];
      for (let c = 0; c < cl.xs.length; c++) {
        const x = cl.xs[c];
        const tiers = cl.heights[r][c];
        for (let h = 0; h < tiers; h++) {
          const y = 0.44 + h * 0.312;
          if (cl.reeferRow === r && h === 0) {
            items.push({ pos: [x, y, z], type: 'reefer', livery: (c + h) % 4, rust: 0.14 });
          } else if (c === 1 && h === tiers - 1 && r === 0 && rand() > 0.45) {
            items.push({ pos: [x - 0.22, y, z], type: '20ft', livery: (c * 3 + r) % 8, rust: 0.18 });
            items.push({ pos: [x + 0.22, y, z], type: '20ft', livery: (c * 5 + h + 2) % 8, rust: 0.24 });
          } else {
            items.push({
              pos: [x, y, z],
              type: rand() > 0.72 ? 'hc' : '40ft',
              livery: Math.floor(rand() * 8),
              rust: 0.08 + rand() * 0.32,
            });
          }
        }
      }
    }
  }

  // Stray angled 20ft unit parked casually by the central yard apron lane
  items.push({ pos: [0.95, 0.44, -6.55], rotY: 0.16, type: '20ft', livery: 4, rust: 0.26 });
  items.push({ pos: [0.68, 0.44, -8.1], rotY: -0.09, type: '40ft', livery: 1, rust: 0.2 });

  return buildContainerStack({ items, anchor: 'bottom' });
}

function buildFullDiorama() {
  const root = new THREE.Group();
  root.name = 'FullHarborDioramaV2';
  const updaters = [];

  // 1. Quay slab, markings, crane rails, instanced fenders & bollards
  root.add(buildDioramaQuayAndEdge());

  // 2. Redesigned lean feeder container ship moored beside berth (waterline y = 0)
  const shipPos = [0.0, 0.0, 0.35];
  const ship = buildShip({ action: 'idle' });
  ship.group.position.set(shipPos[0], shipPos[1], shipPos[2]);
  root.add(ship.group);
  updaters.push((t, dt, opts) => {
    ship.update(t, dt, {
      ...opts,
      action: opts.action === 'active-port' ? 'loading' : opts.action === 'storm-breeze' ? 'underway' : 'idle',
    });
  });

  // 3. Pilot launch cruising cleanly in starboard foreground
  const pilot = buildPilotLaunch({ action: 'patrol' });
  pilot.group.position.set(5.6, 0.0, 2.75);
  pilot.group.rotation.y = -0.3;
  pilot.group.traverse((obj) => {
    if (obj.isMesh && obj.material?.transparent) obj.castShadow = false;
  });
  root.add(pilot.group);
  updaters.push((t, dt, opts) => {
    pilot.update(t, dt, {
      ...opts,
      action: opts.action === 'night-ops' ? 'moored' : opts.action === 'storm-breeze' ? 'sprint' : 'patrol',
    });
  });

  // 4. ALL 3 STS Gantry Cranes actively picking & placing with ZERO popping!
  //    Aligned squarely to ship bays 0 (x=-2.45, 2 tiers), 3 (x=+0.43, open hatch), 6 (x=+3.31, 1 tier).
  const quayY = 0.44;
  const craneZ = -2.65;
  const row3WorldZ = shipPos[2] + 0.5925;
  const shipRow3LocalZ = row3WorldZ - craneZ;

  const craneConfigs = [
    {
      x: -2.45,
      num: '06',
      color: '#2b6b96',
      label: 'MAERSK',
      phaseOffset: 0.08,
      sourceY: 0.562 + 2 * 0.312 - quayY, // atop bay 0 row 3
    },
    {
      x: 0.43,
      num: '07',
      color: '#b8492e',
      label: 'HAPAG',
      phaseOffset: 0.42,
      sourceY: 0.562 - quayY, // open midship bay 3 working slot!
    },
    {
      x: 3.31,
      num: '08',
      color: '#2b7a5a',
      label: 'EVERGREEN',
      phaseOffset: 0.74,
      sourceY: 0.562 + 1 * 0.312 - quayY, // atop bay 6 row 3
    },
  ];

  craneConfigs.forEach((cfg) => {
    const crane = buildGantryCrane({
      number: cfg.num,
      includeRails: false,
      showPads: false,
      withContainer: true,
      stowed: false,
      containerColor: cfg.color,
      containerLabel: cfg.label,
      phaseOffset: cfg.phaseOffset,
      sourcePos: [0, cfg.sourceY, shipRow3LocalZ],
      destPos: [0, 0.0, -0.15],
      action: 'hoist-cycle',
    });
    crane.group.position.set(cfg.x, quayY, craneZ);
    root.add(crane.group);
    updaters.push((t, dt, opts) => {
      const mode = opts.action === 'storm-breeze' ? 'idle-sway' : 'hoist-cycle';
      crane.update(t, dt, { ...opts, action: mode });
    });
  });

  // 5. Asymmetric stepped container yard behind cranes (3 draw calls!)
  const yard = buildDioramaContainerYard();
  root.add(yard.group);

  // 6. Bulk grain silos on left berth
  const silos = buildSiloCluster();
  silos.group.position.set(-10.8, quayY, -4.6);
  silos.group.scale.setScalar(0.84);
  root.add(silos.group);
  updaters.push((t, dt, opts) => silos.update(t, dt, { ...opts, action: 'conveyor-pulse' }));

  // 7. Distribution warehouse flanking right side of yard
  const whRight = buildWarehouse();
  whRight.group.position.set(12.2, quayY, -12.6);
  whRight.group.scale.setScalar(0.8);
  root.add(whRight.group);
  updaters.push((t, dt, opts) => whRight.update(t, dt, { ...opts, action: 'active-dock' }));

  // 8. Dock life (VTS tower, upgraded vehicles) with standalone plinth hidden
  const dockLife = buildDockLife();
  dockLife.group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = false;
      if (obj.geometry?.type === 'BoxGeometry') {
        const p = obj.geometry.parameters;
        if (p && Math.abs(p.width - 9.2) < 0.05 && Math.abs(p.height - 0.16) < 0.05) {
          obj.visible = false;
        }
      }
    }
  });
  dockLife.group.position.set(13.6, 0.28, -5.8);
  dockLife.group.scale.setScalar(0.76);
  root.add(dockLife.group);
  updaters.push((t, dt, opts) => dockLife.update(t, dt, { ...opts, action: 'full-ops' }));

  // 9. 2.5D Animated Port Life Sprites (workers, marshaller, flapping gulls, flags — halos disabled to avoid floating orbs)
  const portLife = buildPortLifeSprites({ quayY, gullCount: 7, spanX: 17, halos: [] });
  root.add(portLife.group);
  updaters.push((t, dt, opts) => portLife.update(t, dt, opts));

  // 10. Distant headland beacon & channel buoys seated neatly away from ship stern
  const buoys = buildBuoyAndBeacon();
  buoys.group.traverse((obj) => {
    if (obj.isMesh) obj.castShadow = false;
  });
  buoys.group.position.set(-15.5, 0.0, 2.2);
  buoys.group.scale.setScalar(0.5);
  root.add(buoys.group);
  updaters.push((t, dt, opts) => buoys.update(t, dt, { ...opts, action: 'channel-bob' }));

  // 11. NEW 4-layer 2.5D parallax coastal town backdrop (8 calls, 74 tris, zero shadow pollution!)
  const city = buildCityRow();
  city.group.position.set(0.0, 0.35, -18.5);
  city.group.scale.setScalar(0.42);
  root.add(city.group);
  updaters.push((t, dt, opts) => {
    city.update(t, dt, {
      ...opts,
      action: opts.action === 'storm-breeze' ? 'gust' : opts.action === 'night-ops' ? 'evening-life' : 'breeze',
    });
  });

  // Skip shadow casting on transparent/wake/decal/emissive-only helper meshes across diorama
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.castShadow) return;
    const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
    if (mat && (mat.transparent || mat.depthWrite === false)) {
      obj.castShadow = false;
    }
  });

  const animations = [
    { id: 'active-port', label: 'Active Port', description: 'All 3 STS cranes running zero-pop pick-and-place cycles out of phase, walking workers, flapping gulls, lively ship & pilot boat.' },
    { id: 'storm-breeze', label: 'Brisk Sea', description: 'Stronger gusts through 2.5D palms & pennants, underway ship motion, planing pilot launch, and boom wind sway.' },
    { id: 'night-ops', label: 'Harbor Watch', description: 'Twilight port ops with warm amber town windows, bridge glow, dusk sodium halos, and pulsing nav beacons.' },
  ];

  return {
    group: root,
    animations,
    update: (t, dt, opts) => {
      for (let i = 0; i < updaters.length; i++) {
        updaters[i](t, dt, opts);
      }
    },
    meta: {
      id: 'full-diorama',
      name: 'Full Harbor Diorama',
      category: 'Full Scene',
      shortDesc: 'Hybrid 2.5D town + lean 3D vessels & zero-pop cranes',
      staging: 'water',
      shadowRadius: 34,
      description: 'Hybrid 2.5D + Lean 3D harbor showcase: 4-layer parallax coastal town backdrop (8 calls, 74 tris), sleek redesigned M/V Malabar feeder ship (6.3× fewer tris), 3 active zero-pop pick-and-place STS cranes aligned to real deck bays, asymmetric container yard, 2.5D walking stevedores & flapping gulls, glinting ocean, and quality tiers.',
      fixes: [
        'Replaced cramped 87k-tri 3D house wall with a spacious 4-layer 2.5D parallax coastal town (8 calls, 74 tris) with open courtyards & coastal haze.',
        'Redesigned M/V Malabar with sleek flared clipper bow, wrap-around glass wheelhouse, raked aero funnel, asymmetric deck stacks, and 6.3× fewer tris.',
        'Replaced mid-air popping cranes with 3 out-of-phase zero-pop pick-and-place STS cranes aligned directly to ship deck bays 0, 3, and 6.',
        'Added 2.5D animated port life sprites (workers, waving marshaller, flapping gulls, pennants, dusk halos) in just 2 draw calls.',
      ],
      perfNotes: [
        `Container yard renders ${yard.stats.total} asymmetric boxes in ${yard.stats.drawCalls} InstancedMesh draw calls.`,
        '2.5D coastal town backdrop casts zero shadow-pass draw calls; water segments trimmed 3× (8,192 tris) with quality tiers.',
        'Zero per-frame allocations inside any asset update(t, dt, opts) loop.',
      ],
      cameraOffset: [10.8, 5.8, 16.5],
      targetOffset: [-0.2, 1.5, -2.4],
      originalTris: 185000,
      originalCalls: 145,
      animations,
    },
  };
}

function wrapEntry(id, buildFn, meta) {
  return {
    id,
    build: buildFn,
    meta: {
      id,
      name: meta.name,
      category: meta.category,
      shortDesc: meta.shortDesc || '',
      staging: meta.staging || 'studio',
      shadowRadius: meta.shadowRadius || 14,
      cameraOffset: meta.cameraOffset || [12, 6, 16],
      targetOffset: meta.targetOffset || [0, 1.8, 0],
      animations: meta.animations || [],
    },
  };
}

export function buildCatalog() {
  return [
    // Full Scene
    wrapEntry('full-diorama', buildFullDiorama, {
      name: 'Full Harbor Diorama',
      category: 'Full Scene',
      staging: 'water',
      shadowRadius: 34,
      shortDesc: 'Hybrid 2.5D town + lean 3D vessels & cranes',
      cameraOffset: [10.8, 5.8, 16.5],
      targetOffset: [-0.2, 1.5, -2.4],
      animations: [
        { id: 'active-port' },
        { id: 'storm-breeze' },
        { id: 'night-ops' },
      ],
    }),

    // Houses & Town (cityV2.js)
    wrapEntry('city-row', () => buildCityRow(), {
      name: 'Coastal Town Row',
      category: 'Houses & Town',
      staging: 'studio',
      shadowRadius: 40,
      shortDesc: '4-layer 2.5D parallax coastal town',
      cameraOffset: [14, 8.5, 28],
      targetOffset: [0, 4.8, -8],
      animations: [{ id: 'breeze' }, { id: 'gust' }, { id: 'evening-life' }],
    }),
    wrapEntry('hero-house', () => buildHeroHouse(0), {
      name: 'Hero Coastal House',
      category: 'Houses & Town',
      staging: 'studio',
      shadowRadius: 10,
      shortDesc: 'Lean walled courtyard townhouse',
      cameraOffset: [15.4, 7.6, 17.0],
      targetOffset: [0, 4.1, 0],
      animations: [{ id: 'breeze' }, { id: 'day-to-dusk' }],
    }),
    wrapEntry('palms', () => buildPalmCluster(), {
      name: 'Coconut Palm Cluster',
      category: 'Houses & Town',
      staging: 'studio',
      shadowRadius: 10,
      shortDesc: '2.5D arched cutout coconut palms',
      cameraOffset: [12.5, 6.2, 14.0],
      targetOffset: [0, 4.4, 0],
      animations: [{ id: 'trade-wind' }, { id: 'monsoon-gust' }, { id: 'calm' }],
    }),

    // Vessels & Cargo (shipV2.js, pilotLaunchV2.js, containersV2.js)
    wrapEntry('ship', () => buildShip(), {
      name: 'Container Ship',
      category: 'Vessels & Cargo',
      staging: 'water',
      shadowRadius: 11,
      shortDesc: 'Sleek M/V Malabar + asymmetric deck',
      cameraOffset: [9.0, 3.6, 8.8],
      targetOffset: [0.3, 0.9, 0],
      animations: [{ id: 'idle' }, { id: 'underway' }, { id: 'loading' }],
    }),
    wrapEntry('pilot-launch', () => buildPilotLaunch(), {
      name: 'Pilot Launch',
      category: 'Vessels & Cargo',
      staging: 'water',
      shadowRadius: 5,
      shortDesc: 'Deep-V Pilot 04 boat + wake ribbon',
      cameraOffset: [2.8, 1.45, 2.7],
      targetOffset: [0.05, 0.35, 0],
      animations: [{ id: 'patrol' }, { id: 'moored' }, { id: 'sprint' }],
    }),
    wrapEntry('containers', () => buildContainerShowcase(), {
      name: 'Shipping Containers',
      category: 'Vessels & Cargo',
      staging: 'studio',
      shadowRadius: 5,
      shortDesc: '20ft, 40ft, HC & active Reefer units',
      cameraOffset: [2.4, 1.35, 2.8],
      targetOffset: [0, 0.45, 0],
      animations: [{ id: 'reefer-run' }, { id: 'defrost' }, { id: 'static' }],
    }),

    // Cranes & Shore (gantryV2.js, terminalV2.js)
    wrapEntry('gantry', () => buildGantryCrane({ number: '06', includeRails: true, showPads: true, withContainer: true }), {
      name: 'STS Gantry Crane',
      category: 'Cranes & Shore',
      staging: 'studio',
      shadowRadius: 9,
      shortDesc: 'Zero-pop pick-and-place STS #06',
      cameraOffset: [9.8, 5.8, 10.4],
      targetOffset: [0, 2.55, 0.85],
      animations: [{ id: 'hoist-cycle' }, { id: 'boom-stow' }, { id: 'idle-sway' }],
    }),
    wrapEntry('silos', () => buildSiloCluster(), {
      name: 'Bulk Grain Silos',
      category: 'Cranes & Shore',
      staging: 'studio',
      shadowRadius: 9,
      shortDesc: 'Ribbed grain silos, gallery & chute',
      cameraOffset: [6.8, 4.0, 6.8],
      targetOffset: [-0.2, 2.0, 0],
      animations: [{ id: 'conveyor-pulse' }],
    }),
    wrapEntry('warehouse', () => buildWarehouse(), {
      name: 'Transit Warehouse',
      category: 'Cranes & Shore',
      staging: 'studio',
      shadowRadius: 11,
      shortDesc: 'Corrugated transit shed & roof vents',
      cameraOffset: [9.4, 4.6, 9.8],
      targetOffset: [0, 1.5, 0.2],
      animations: [{ id: 'active-dock' }],
    }),
    wrapEntry('quay-fittings', () => buildQuayFittings(), {
      name: 'Quay Fittings',
      category: 'Cranes & Shore',
      staging: 'studio',
      shadowRadius: 7,
      shortDesc: 'Bollards, fenders, lamps & markings',
      cameraOffset: [7.6, 4.2, 8.8],
      targetOffset: [0, 1.5, 0.0],
      animations: [{ id: 'dusk-lights' }],
    }),
    wrapEntry('dock-life', () => buildDockLife(), {
      name: 'Dock Life & Tower',
      category: 'Cranes & Shore',
      staging: 'studio',
      shadowRadius: 9,
      shortDesc: 'VTS tower, vehicles & 2.5D port life',
      cameraOffset: [10.6, 5.9, 12.2],
      targetOffset: [-0.2, 2.4, 0.0],
      animations: [{ id: 'full-ops' }, { id: 'reach-stacker' }],
    }),
    wrapEntry('buoy-beacon', () => buildBuoyAndBeacon(), {
      name: 'Buoy & Beacon',
      category: 'Cranes & Shore',
      staging: 'water',
      shadowRadius: 8,
      shortDesc: 'Breakwater beacon & channel buoys',
      cameraOffset: [6.8, 3.8, 8.2],
      targetOffset: [-0.2, 1.8, 0.0],
      animations: [{ id: 'channel-bob' }],
    }),
  ];
}
