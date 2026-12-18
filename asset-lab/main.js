import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildCatalog, createLabEnvironment } from './catalog.js';
import { hasOriginal3D, buildOriginalAsset } from './originals.js';

const CATEGORY_ORDER = [
  'Full Scene',
  'Houses & Town',
  'Vessels & Cargo',
  'Cranes & Shore',
];

const QUALITY_CYCLE = ['auto', 'high', 'balanced', 'low'];
const QUALITY_SPECS = {
  low: { dpr: 1.0, shadows: false, shadowSize: 512, label: 'Low' },
  balanced: { dpr: 1.25, shadows: true, shadowSize: 1024, label: 'Bal' },
  high: { dpr: 1.5, shadows: true, shadowSize: 2048, label: 'High' },
};

const state = {
  assetId: null,
  mood: 'day',
  action: null,
  playing: true,
  speed: 1,
  time: 0,
  turntable: false,
  wireframe: false,
  grid: false,
  shadows: true,
  qualityMode: 'auto',
  resolvedQuality: 'high',
  compareImage: false,
  compareSplit: 0.5,
  showOriginal3D: false,
  infoOpen: false,
};

// DOM references
const el = {
  app: document.getElementById('lab-app'),
  railToggle: document.getElementById('btn-rail-toggle'),
  railExpand: document.getElementById('btn-rail-expand'),
  search: document.getElementById('asset-search'),
  assetCount: document.getElementById('asset-count'),
  assetList: document.getElementById('asset-list'),
  canvas: document.getElementById('stage-canvas'),
  notice: document.getElementById('stage-notice'),
  activeCategory: document.getElementById('active-category'),
  activeTitle: document.getElementById('active-title'),
  btnCompare: document.getElementById('btn-compare-mode'),
  btnOrig3D: document.getElementById('btn-orig-3d'),
  btnInfo: document.getElementById('btn-info'),
  compareOverlay: document.getElementById('compare-overlay'),
  compareBefore: document.getElementById('compare-before'),
  compareImg: document.getElementById('compare-img'),
  compareHandle: document.getElementById('compare-handle'),
  compareImgSel: document.getElementById('compare-img-selector'),
  telFps: document.getElementById('tel-fps'),
  telMs: document.getElementById('tel-ms'),
  telAvgMin: document.getElementById('tel-avg-min'),
  telCalls: document.getElementById('tel-calls'),
  telTris: document.getElementById('tel-tris'),
  telRes: document.getElementById('tel-res'),
  telBadge: document.getElementById('tel-badge'),
  telSpark: document.getElementById('tel-spark'),
  btnPlay: document.getElementById('btn-play'),
  iconPause: document.getElementById('icon-pause'),
  iconPlay: document.getElementById('icon-play'),
  timeReadout: document.getElementById('time-readout'),
  timeline: document.getElementById('timeline'),
  speedSlider: document.getElementById('speed-slider'),
  speedVal: document.getElementById('speed-val'),
  actionChips: document.getElementById('action-chips'),
  cameraChips: document.getElementById('camera-chips'),
  btnTurntable: document.getElementById('btn-turntable'),
  btnWireframe: document.getElementById('btn-wireframe'),
  btnGrid: document.getElementById('btn-grid'),
  btnShadows: document.getElementById('btn-shadows'),
  btnQuality: document.getElementById('btn-quality'),
  infoDrawer: document.getElementById('info-drawer'),
  infoClose: document.getElementById('btn-info-close'),
  infoCategory: document.getElementById('info-category'),
  infoTitle: document.getElementById('info-title'),
  infoDesc: document.getElementById('info-desc'),
  infoBudgetBody: document.getElementById('info-budget-body'),
  infoFixes: document.getElementById('info-fixes'),
  infoPerf: document.getElementById('info-perf'),
  infoAnims: document.getElementById('info-anims'),
};

function showNotice(msg, isError = false) {
  if (!msg) {
    el.notice.hidden = true;
    return;
  }
  el.notice.textContent = msg;
  el.notice.style.borderColor = isError ? 'rgba(227,116,110,0.65)' : '';
  el.notice.hidden = false;
}

// Renderer & Scene
const renderer = new THREE.WebGLRenderer({
  canvas: el.canvas,
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY_SPECS[state.resolvedQuality].dpr));

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x9fb8cf, 0.0085);

const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.08, 420);
camera.position.set(12, 6, 16);

const controls = new OrbitControls(camera, el.canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.075;
controls.maxPolarAngle = Math.PI * 0.495;
controls.minDistance = 0.6;
controls.maxDistance = 120;

// Lighting rig
const hemi = new THREE.HemisphereLight(0xdcebff, 0x263848, 1.15);
const sun = new THREE.DirectionalLight(0xfff1dc, 2.25);
sun.position.set(14, 18, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.00025;
sun.shadow.normalBias = 0.02;
Object.assign(sun.shadow.camera, {
  left: -26,
  right: 26,
  top: 20,
  bottom: -20,
  near: 1,
  far: 110,
});
const fill = new THREE.DirectionalLight(0x8bb4db, 0.65);
fill.position.set(-16, 8, -14);
const rim = new THREE.DirectionalLight(0xdbe8f5, 0.35);
rim.position.set(-6, 12, 22);
scene.add(hemi, sun, sun.target, fill, rim);

const lights = { hemi, sun, fill, rim };

// Shared Environment (sky dome + water shader from envV2.js)
const env = createLabEnvironment();
if (env.sky?.mesh) scene.add(env.sky.mesh);
if (env.water?.mesh) {
  env.water.mesh.visible = false;
  scene.add(env.water.mesh);
}

// Studio ground disc (used for land/architectural standalone assets)
const studioGroundGeo = new THREE.CircleGeometry(95, 64);
studioGroundGeo.rotateX(-Math.PI / 2);
const studioGroundMat = new THREE.MeshStandardMaterial({
  color: 0x3e4b56,
  roughness: 0.92,
  metalness: 0.05,
});
const studioGround = new THREE.Mesh(studioGroundGeo, studioGroundMat);
studioGround.position.y = -0.004;
studioGround.receiveShadow = true;
scene.add(studioGround);

// Grid & Axes reference helper
const gridHelper = new THREE.GridHelper(60, 60, 0x7ec4cf, 0x324656);
gridHelper.position.y = 0.008;
gridHelper.visible = false;
const axesHelper = new THREE.AxesHelper(3.5);
axesHelper.position.y = 0.015;
axesHelper.visible = false;
scene.add(gridHelper, axesHelper);

// Active mounted asset containers
const rejiggedRoot = new THREE.Group();
const originalRoot = new THREE.Group();
originalRoot.visible = false;
scene.add(rejiggedRoot, originalRoot);

// Catalog registry (lazy builders + live cache)
const catalog = buildCatalog();
const assetCache = new Map();
const origCache = new Map();
let activeEntry = null;
let activeAsset = null;
let activeOriginal = null;
let activeMeasuredStats = new Map();

// Smooth camera tween targets
const camTween = {
  active: false,
  targetPos: new THREE.Vector3(),
  targetLook: new THREE.Vector3(),
};

// Telemetry state (zero per-frame allocations)
const SPARK_LEN = 84;
const frameTimes = new Float32Array(SPARK_LEN);
let frameIdx = 0;
let frameCount = 0;
let lastHudMs = 0;
let lastNowMs = performance.now();
let lastAvgFrameMs = 16.6;
let lastFps = 60;
let lastAvgFps = 60;
let lastMinFps = 60;
const sparkCtx = el.telSpark.getContext('2d');

// Pre-allocated update options object
const updateOpts = {
  playing: true,
  speed: 1,
  timeOfDay: 'day',
  action: 'idle',
};

let slowFrameStreak = 0;

function pickAutoQuality() {
  const isSmall = window.innerWidth < 1024;
  return isSmall ? 'balanced' : 'high';
}

function updateQualityButton() {
  if (!el.btnQuality) return;
  const spec = QUALITY_SPECS[state.resolvedQuality];
  const prefix = state.qualityMode === 'auto' ? `Auto(${spec.label})` : spec.label;
  el.btnQuality.textContent = `${prefix} · ${spec.dpr}×`;
  el.btnQuality.dataset.tier = state.resolvedQuality;
}

function applyResolvedQuality(tier) {
  const spec = QUALITY_SPECS[tier] || QUALITY_SPECS.high;
  state.resolvedQuality = tier;
  state.shadows = spec.shadows;
  renderer.shadowMap.enabled = spec.shadows;
  sun.castShadow = spec.shadows;
  if (spec.shadows && sun.shadow.mapSize.x !== spec.shadowSize) {
    sun.shadow.mapSize.set(spec.shadowSize, spec.shadowSize);
    if (sun.shadow.map) {
      sun.shadow.map.dispose();
      sun.shadow.map = null;
    }
  }
  env.water?.setQuality?.(tier);
  el.btnShadows.setAttribute('aria-pressed', spec.shadows ? 'true' : 'false');
  scene.traverse((obj) => {
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) m.needsUpdate = true;
    }
  });
  handleResize();
  updateQualityButton();
}

function setQuality(mode = 'auto') {
  if (!QUALITY_CYCLE.includes(mode)) return state.qualityMode;
  state.qualityMode = mode;
  slowFrameStreak = 0;
  const target = mode === 'auto' ? pickAutoQuality() : mode;
  applyResolvedQuality(target);
  return state.qualityMode;
}

// Resize handling
function handleResize() {
  const rect = el.canvas.parentElement.getBoundingClientRect();
  const w = Math.max(2, Math.floor(rect.width));
  const h = Math.max(2, Math.floor(rect.height));
  const spec = QUALITY_SPECS[state.resolvedQuality] || QUALITY_SPECS.high;
  const dpr = Math.min(window.devicePixelRatio || 1, spec.dpr);
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(handleResize).observe(el.canvas.parentElement);
handleResize();

// Wireframe helper
function applyWireframeToGroup(root, enabled) {
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const m of mats) {
      if ('wireframe' in m) {
        m.wireframe = enabled;
        m.needsUpdate = true;
      }
    }
  });
}

// Mood handling
const STUDIO_GROUND_COLORS = {
  day: 0x455562,
  golden: 0x47413d,
  blue: 0x162230,
};

function setMood(mood) {
  if (!['day', 'golden', 'blue'].includes(mood)) return;
  state.mood = mood;
  updateOpts.timeOfDay = mood;
  env.applyMood(scene, lights, env.water, env.sky, mood);
  studioGroundMat.color.setHex(STUDIO_GROUND_COLORS[mood]);

  // Pass renderer so applyLightingMood owns calibrated exposure per mood (incl. lifted blue hour)
  renderer.toneMappingExposure = mood === 'day' ? 1.06 : mood === 'golden' ? 1.08 : 1.18;

  document.querySelectorAll('.mood-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.mood === mood ? 'true' : 'false');
  });
}

// Camera presets
function getPresetCamera(preset) {
  const m = activeEntry?.meta || activeAsset?.meta || {};
  const defOff = m.cameraOffset || [12, 6, 16];
  const defTgt = m.targetOffset || [0, 1.8, 0];
  const isDiorama = state.assetId === 'full-diorama';

  if (preset === 'hero' || preset === 'reset') {
    return { pos: defOff, tgt: defTgt };
  }
  if (isDiorama) {
    if (preset === 'closeup') return { pos: [4.2, 2.6, 5.8], tgt: [0.0, 1.3, 0.2] };
    if (preset === 'houses') return { pos: [-7.5, 6.2, -11.5], tgt: [1.5, 3.2, -24.5] };
    if (preset === 'crane') return { pos: [7.6, 6.4, 3.2], tgt: [0.8, 3.1, -2.4] };
    if (preset === 'street') return { pos: [-11.5, 2.35, -13.2], tgt: [8.5, 2.1, -18.2] };
    if (preset === 'top') return { pos: [0.0, 42.0, 11.5], tgt: [0.0, 0.0, -10.5] };
  }

  // Relative presets for individual assets based on their hero offset
  const dx = defOff[0] - defTgt[0];
  const dy = defOff[1] - defTgt[1];
  const dz = defOff[2] - defTgt[2];
  const dist = Math.hypot(dx, dy, dz) || 12;

  if (preset === 'closeup') {
    return {
      pos: [defTgt[0] + dx * 0.56, defTgt[1] + Math.max(0.8, dy * 0.52), defTgt[2] + dz * 0.56],
      tgt: [defTgt[0], defTgt[1] * 0.95, defTgt[2]],
    };
  }
  if (preset === 'houses') {
    return {
      pos: [defTgt[0] - dx * 0.78, defTgt[1] + Math.max(2.0, dy * 0.85), defTgt[2] - dz * 0.78],
      tgt: defTgt,
    };
  }
  if (preset === 'crane') {
    return {
      pos: [defTgt[0] + dist * 0.65, defTgt[1] + dist * 0.42, defTgt[2] + dist * 0.2],
      tgt: [defTgt[0], defTgt[1] + dist * 0.14, defTgt[2]],
    };
  }
  if (preset === 'street') {
    return {
      pos: [defTgt[0] + dist * 0.92, Math.max(0.95, defTgt[1] * 0.55), defTgt[2] + dist * 0.28],
      tgt: [defTgt[0], Math.max(0.8, defTgt[1] * 0.8), defTgt[2]],
    };
  }
  if (preset === 'top') {
    return {
      pos: [defTgt[0], defTgt[1] + dist * 1.35, defTgt[2] + dist * 0.18],
      tgt: defTgt,
    };
  }
  return { pos: defOff, tgt: defTgt };
}

function setCamera(preset, instant = false) {
  const { pos, tgt } = getPresetCamera(preset);
  if (instant) {
    camTween.active = false;
    camera.position.set(pos[0], pos[1], pos[2]);
    controls.target.set(tgt[0], tgt[1], tgt[2]);
    controls.update();
  } else {
    camTween.active = true;
    camTween.targetPos.set(pos[0], pos[1], pos[2]);
    camTween.targetLook.set(tgt[0], tgt[1], tgt[2]);
  }
  el.cameraChips.querySelectorAll('.chip').forEach((btn) => {
    if (btn.dataset.cam === 'reset') return;
    btn.setAttribute('aria-pressed', btn.dataset.cam === preset ? 'true' : 'false');
  });
}

// Cancel camera tween if user drags manually
controls.addEventListener('start', () => {
  camTween.active = false;
});

function formatNum(n) {
  if (n == null || Number.isNaN(n)) return '—';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 10_000) return `${(n / 1000).toFixed(1)}k`;
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function formatDelta(orig, next) {
  if (!orig || !next) return { text: '—', cls: '' };
  const pct = ((next - orig) / orig) * 100;
  const sign = pct > 0 ? '+' : '';
  return {
    text: `${sign}${pct.toFixed(0)}%`,
    cls: pct <= 0 ? 'delta-good' : 'delta-up',
  };
}

function renderActionChips(animations) {
  el.actionChips.innerHTML = '';
  const list = animations && animations.length ? animations : [{ id: 'idle', label: 'Idle', description: 'Default resting loop' }];
  list.forEach((anim) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.dataset.action = anim.id;
    btn.textContent = anim.label;
    btn.title = anim.description || '';
    btn.setAttribute('aria-pressed', anim.id === state.action ? 'true' : 'false');
    btn.addEventListener('click', () => setAction(anim.id));
    el.actionChips.appendChild(btn);
  });
}

function setAction(actionId) {
  state.action = actionId;
  updateOpts.action = actionId;
  el.actionChips.querySelectorAll('.chip').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.action === actionId ? 'true' : 'false');
  });
}

function renderInfoDrawer(measured) {
  if (!activeEntry) return;
  const meta = activeAsset?.meta || activeEntry.meta;
  el.infoCategory.textContent = meta.category;
  el.infoTitle.textContent = meta.name;
  el.infoDesc.textContent = meta.description || '';

  const origTris = meta.originalTris || null;
  const origCalls = meta.originalCalls || null;
  const curTris = measured?.tris ?? null;
  const curCalls = measured?.calls ?? null;
  const triD = formatDelta(origTris, curTris);
  const callD = formatDelta(origCalls, curCalls);

  el.infoBudgetBody.innerHTML = `
    <tr>
      <td>Triangles</td>
      <td>${formatNum(origTris)}</td>
      <td>${formatNum(curTris)}</td>
      <td class="${triD.cls}">${triD.text}</td>
    </tr>
    <tr>
      <td>Draw Calls</td>
      <td>${formatNum(origCalls)}</td>
      <td>${formatNum(curCalls)}</td>
      <td class="${callD.cls}">${callD.text}</td>
    </tr>
    <tr>
      <td>Geometries</td>
      <td>—</td>
      <td>${formatNum(measured?.geometries)}</td>
      <td></td>
    </tr>
    <tr>
      <td>Textures</td>
      <td>—</td>
      <td>${formatNum(measured?.textures)}</td>
      <td></td>
    </tr>
  `;

  const toList = (val) => (Array.isArray(val) ? val : val ? [String(val)] : []);

  el.infoFixes.innerHTML = toList(meta.fixes)
    .map((item) => `<li>${item}</li>`)
    .join('');
  el.infoPerf.innerHTML = toList(meta.perfNotes)
    .map((item) => `<li>${item}</li>`)
    .join('');
  el.infoAnims.innerHTML = toList(activeAsset?.animations)
    .map((a) => `<li><strong>${a.label || a.id}</strong><span>${a.description || ''}</span></li>`)
    .join('');
}

function setCompareImage(enabled) {
  state.compareImage = Boolean(enabled);
  const isDiorama = state.assetId === 'full-diorama';
  el.compareOverlay.hidden = !(state.compareImage && isDiorama);
  el.compareImgSel.hidden = !(state.compareImage && isDiorama);
  el.btnCompare.setAttribute('aria-pressed', state.compareImage ? 'true' : 'false');
}

function setOriginal3D(enabled) {
  const canOrig = hasOriginal3D(state.assetId);
  const next = Boolean(enabled) && canOrig;
  state.showOriginal3D = next;
  el.btnOrig3D.setAttribute('aria-pressed', next ? 'true' : 'false');

  if (next) {
    if (!origCache.has(state.assetId)) {
      const built = buildOriginalAsset(state.assetId);
      origCache.set(state.assetId, built);
    }
    const orig = origCache.get(state.assetId);
    originalRoot.clear();
    if (orig && !orig.error && orig.group) {
      originalRoot.add(orig.group);
      activeOriginal = orig;
      applyWireframeToGroup(originalRoot, state.wireframe);
      showNotice('');
    } else {
      activeOriginal = null;
      showNotice(`Original 3D unavailable: ${orig?.error || 'unsupported'}`, true);
    }
    rejiggedRoot.visible = false;
    originalRoot.visible = true;
    el.telBadge.textContent = 'Original (Read-Only)';
    el.telBadge.dataset.mode = 'original';
  } else {
    rejiggedRoot.visible = true;
    originalRoot.visible = false;
    el.telBadge.textContent = 'Rejigged V2';
    el.telBadge.dataset.mode = 'rejigged';
    showNotice('');
  }
}

function selectAsset(id, opts = {}) {
  const entry = catalog.find((item) => item.id === id) || catalog[0];
  if (!entry) return null;

  const isSame = state.assetId === entry.id && !opts.force;
  state.assetId = entry.id;
  activeEntry = entry;

  // Build or reuse cached asset instance
  if (!assetCache.has(entry.id)) {
    try {
      assetCache.set(entry.id, entry.build());
    } catch (err) {
      console.error(`[asset-lab] Failed to build "${entry.id}":`, err);
      showNotice(`Failed to build "${entry.name}": ${err?.message || err}`, true);
      return null;
    }
  }
  activeAsset = assetCache.get(entry.id);
  // Sync richer runtime metadata returned by builder back into entry.meta
  // Keep catalog's curated camera framing if entry explicitly defines one
  if (activeAsset?.meta) {
    entry.meta = {
      ...entry.meta,
      ...activeAsset.meta,
      cameraOffset: entry.meta.cameraOffset || activeAsset.meta.cameraOffset,
      targetOffset: entry.meta.targetOffset || activeAsset.meta.targetOffset,
      shortDesc: entry.meta.shortDesc,
      staging: entry.meta.staging,
      shadowRadius: entry.meta.shadowRadius,
      animations: activeAsset.animations || entry.meta.animations,
    };
  }
  showNotice('');

  rejiggedRoot.clear();
  rejiggedRoot.add(activeAsset.group);
  rejiggedRoot.visible = true;
  originalRoot.visible = false;
  state.showOriginal3D = false;

  // Reset compare UI based on asset type
  const isDiorama = entry.id === 'full-diorama';
  el.btnCompare.hidden = !isDiorama;
  if (!isDiorama) setCompareImage(false);

  const canOrig = hasOriginal3D(entry.id);
  el.btnOrig3D.hidden = !canOrig;
  el.btnOrig3D.setAttribute('aria-pressed', 'false');
  el.telBadge.textContent = 'Rejigged V2';
  el.telBadge.dataset.mode = 'rejigged';

  // Water vs studio ground staging + clean wake foam gating per asset
  const useWater = entry.meta.staging === 'water' || isDiorama;
  if (env.water?.mesh) {
    env.water.mesh.visible = useWater;
    const wu = env.water.uniforms;
    if (wu) {
      if (isDiorama) {
        wu.uUseQuayFoam.value = 1.0;
        wu.uUseVesselFoam.value = 1.0;
        wu.uVesselCenter.value.set(0, 0.35);
      } else if (entry.id === 'ship') {
        wu.uUseQuayFoam.value = 0.0;
        wu.uUseVesselFoam.value = 1.0;
        wu.uVesselCenter.value.set(0, 0.0);
      } else {
        wu.uUseQuayFoam.value = 0.0;
        wu.uUseVesselFoam.value = 0.0;
      }
    }
  }
  studioGround.visible = !useWater;

  // Shadow frustum fitted tightly to the selected asset
  const sRad = isDiorama ? 34 : (entry.meta.shadowRadius || 14);
  Object.assign(sun.shadow.camera, {
    left: -sRad,
    right: sRad,
    top: sRad * 0.78,
    bottom: -sRad * 0.78,
    near: 1,
    far: Math.max(90, sRad * 3.5),
  });
  sun.shadow.camera.updateProjectionMatrix();

  // Header metadata
  el.activeCategory.textContent = entry.meta.category;
  el.activeTitle.textContent = entry.meta.name;

  // Update rail active highlight
  el.assetList.querySelectorAll('.asset-btn').forEach((btn) => {
    btn.setAttribute('aria-current', btn.dataset.id === entry.id ? 'true' : 'false');
  });

  // Animation chips
  const firstAnim = activeAsset.animations?.[0]?.id || 'idle';
  state.action = firstAnim;
  updateOpts.action = firstAnim;
  renderActionChips(activeAsset.animations);

  // Apply wireframe if active
  if (state.wireframe) applyWireframeToGroup(rejiggedRoot, true);

  // Reset timeline & camera if switching assets
  if (!isSame || opts.resetCamera) {
    setCamera('hero', Boolean(opts.instant));
  }

  // Run one immediate update + render so stats are fresh right away
  activeAsset.update?.(state.time, 0, updateOpts);
  renderer.render(scene, camera);
  const measured = captureRenderStats();
  activeMeasuredStats.set(entry.id, measured);
  updateHudValues(measured);
  renderInfoDrawer(measured);

  return entry.id;
}

function captureRenderStats() {
  return {
    calls: renderer.info.render.calls,
    tris: renderer.info.render.triangles,
    geometries: renderer.info.memory.geometries,
    textures: renderer.info.memory.textures,
    fps: Number(lastFps.toFixed(1)),
    avgFps: Number(lastAvgFps.toFixed(1)),
    minFps: Number(lastMinFps.toFixed(1)),
    avgFrameMs: Number(lastAvgFrameMs.toFixed(2)),
  };
}

function updateHudValues(stats) {
  el.telFps.textContent = String(Math.round(stats.fps));
  el.telFps.className = `tel-val ${stats.fps >= 50 ? 'is-good' : stats.fps >= 30 ? 'is-warn' : 'is-bad'}`;
  el.telMs.textContent = stats.avgFrameMs.toFixed(1);
  el.telAvgMin.textContent = `${Math.round(stats.avgFps)}/${Math.round(stats.minFps)}`;
  el.telCalls.textContent = formatNum(stats.calls);
  el.telTris.textContent = formatNum(stats.tris);
  el.telRes.textContent = `${stats.geometries}/${stats.textures}`;
}

function drawSparkline() {
  const w = el.telSpark.width;
  const h = el.telSpark.height;
  sparkCtx.clearRect(0, 0, w, h);
  if (frameCount < 2) return;

  // 60 FPS (16.6ms) reference line
  const y60 = h - (16.67 / 50) * h;
  sparkCtx.strokeStyle = 'rgba(126, 196, 207, 0.25)';
  sparkCtx.lineWidth = 1;
  sparkCtx.beginPath();
  sparkCtx.moveTo(0, y60);
  sparkCtx.lineTo(w, y60);
  sparkCtx.stroke();

  sparkCtx.strokeStyle = '#6ec49e';
  sparkCtx.lineWidth = 1.4;
  sparkCtx.beginPath();
  const count = Math.min(frameCount, SPARK_LEN);
  for (let i = 0; i < count; i++) {
    const idx = (frameIdx - count + i + SPARK_LEN) % SPARK_LEN;
    const ms = Math.min(50, frameTimes[idx]);
    const x = (i / Math.max(1, SPARK_LEN - 1)) * w;
    const y = h - Math.max(1, (ms / 50) * (h - 2));
    if (i === 0) sparkCtx.moveTo(x, y);
    else sparkCtx.lineTo(x, y);
  }
  sparkCtx.stroke();
}

// Build left asset rail
function renderAssetList(filterText = '') {
  const q = filterText.trim().toLowerCase();
  el.assetList.innerHTML = '';
  let visibleCount = 0;

  for (const cat of CATEGORY_ORDER) {
    const items = catalog.filter((entry) => {
      if (entry.meta.category !== cat) return false;
      if (!q) return true;
      return (
        entry.meta.name.toLowerCase().includes(q) ||
        entry.meta.id.toLowerCase().includes(q) ||
        entry.meta.category.toLowerCase().includes(q) ||
        (entry.meta.description || '').toLowerCase().includes(q)
      );
    });
    if (!items.length) continue;

    const section = document.createElement('div');
    section.className = 'cat-group';
    const heading = document.createElement('h3');
    heading.className = 'cat-title';
    heading.textContent = cat;
    section.appendChild(heading);

    for (const entry of items) {
      visibleCount += 1;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'asset-btn';
      btn.dataset.id = entry.id;
      btn.setAttribute('aria-current', entry.id === state.assetId ? 'true' : 'false');
      const animTag = entry.id === 'full-diorama' ? 'SCENE' : 'V2';
      btn.innerHTML = `
        <div class="asset-btn-top">
          <span class="asset-name">${entry.meta.name}</span>
          <span class="asset-tag">${animTag}</span>
        </div>
        <span class="asset-sub">${entry.meta.shortDesc || entry.meta.category}</span>
      `;
      btn.addEventListener('click', () => selectAsset(entry.id));
      section.appendChild(btn);
    }
    el.assetList.appendChild(section);
  }
  el.assetCount.textContent = `${visibleCount}/${catalog.length}`;
}

// Controls wiring
function setPlaying(next) {
  state.playing = Boolean(next);
  updateOpts.playing = state.playing;
  el.btnPlay.setAttribute('aria-pressed', state.playing ? 'true' : 'false');
  el.iconPause.hidden = !state.playing;
  el.iconPlay.hidden = state.playing;
}

function setTime(t) {
  const clamped = ((Number(t) % 20) + 20) % 20;
  state.time = clamped;
  el.timeline.value = String(clamped);
  el.timeReadout.textContent = `${clamped.toFixed(1)}s`;
  const scrubOpts = { ...updateOpts, playing: true };
  if (state.showOriginal3D && activeOriginal?.update) {
    activeOriginal.update(state.time, 0, scrubOpts);
  } else {
    activeAsset?.update?.(state.time, 0, scrubOpts);
  }
  env.water?.update?.(state.time, 0, scrubOpts);
  env.sky?.update?.(state.time, 0, scrubOpts);
}

function setInfoOpen(open) {
  state.infoOpen = Boolean(open);
  el.infoDrawer.hidden = !state.infoOpen;
  el.btnInfo.setAttribute('aria-expanded', state.infoOpen ? 'true' : 'false');
  if (state.infoOpen) renderInfoDrawer(activeMeasuredStats.get(state.assetId));
}

function setRailHidden(hidden) {
  el.app.classList.toggle('rail-hidden', hidden);
  el.railToggle.setAttribute('aria-expanded', hidden ? 'false' : 'true');
  el.railExpand.hidden = !hidden;
  setTimeout(handleResize, 230);
}

function setWireframe(enabled) {
  state.wireframe = Boolean(enabled);
  el.btnWireframe.setAttribute('aria-pressed', state.wireframe ? 'true' : 'false');
  applyWireframeToGroup(rejiggedRoot, state.wireframe);
  if (originalRoot.children.length) applyWireframeToGroup(originalRoot, state.wireframe);
}

el.railToggle.addEventListener('click', () => setRailHidden(true));
el.railExpand.addEventListener('click', () => setRailHidden(false));
el.search.addEventListener('input', (e) => renderAssetList(e.target.value));

document.querySelectorAll('.mood-btn').forEach((btn) => {
  btn.addEventListener('click', () => setMood(btn.dataset.mood));
});

el.btnCompare.addEventListener('click', () => setCompareImage(!state.compareImage));
el.btnOrig3D.addEventListener('click', () => setOriginal3D(!state.showOriginal3D));
el.btnInfo.addEventListener('click', () => setInfoOpen(!state.infoOpen));
el.infoClose.addEventListener('click', () => setInfoOpen(false));

el.btnPlay.addEventListener('click', () => setPlaying(!state.playing));
el.timeline.addEventListener('input', (e) => {
  setPlaying(false);
  setTime(Number(e.target.value));
});
el.speedSlider.addEventListener('input', (e) => {
  state.speed = Number(e.target.value);
  updateOpts.speed = state.speed;
  el.speedVal.textContent = `${state.speed.toFixed(2).replace(/\.00$/, '.0')}×`;
});

el.cameraChips.querySelectorAll('.chip').forEach((btn) => {
  btn.addEventListener('click', () => setCamera(btn.dataset.cam));
});

el.btnTurntable.addEventListener('click', () => {
  state.turntable = !state.turntable;
  controls.autoRotate = state.turntable;
  controls.autoRotateSpeed = 1.6;
  el.btnTurntable.setAttribute('aria-pressed', state.turntable ? 'true' : 'false');
});
el.btnWireframe.addEventListener('click', () => setWireframe(!state.wireframe));
el.btnGrid.addEventListener('click', () => {
  state.grid = !state.grid;
  gridHelper.visible = state.grid;
  axesHelper.visible = state.grid;
  el.btnGrid.setAttribute('aria-pressed', state.grid ? 'true' : 'false');
});
el.btnShadows.addEventListener('click', () => {
  state.shadows = !state.shadows;
  renderer.shadowMap.enabled = state.shadows;
  sun.castShadow = state.shadows;
  scene.traverse((obj) => {
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) m.needsUpdate = true;
    }
  });
  el.btnShadows.setAttribute('aria-pressed', state.shadows ? 'true' : 'false');
});
el.btnQuality.addEventListener('click', () => {
  const nextIdx = (QUALITY_CYCLE.indexOf(state.qualityMode) + 1) % QUALITY_CYCLE.length;
  setQuality(QUALITY_CYCLE[nextIdx]);
});

// Before / After image split handle drag
function updateCompareSplit(norm) {
  state.compareSplit = Math.max(0.02, Math.min(0.98, norm));
  const pct = (state.compareSplit * 100).toFixed(1);
  el.compareBefore.style.clipPath = `inset(0 ${(100 - Number(pct)).toFixed(1)}% 0 0)`;
  el.compareHandle.style.left = `${pct}%`;
  el.compareHandle.setAttribute('aria-valuenow', String(Math.round(Number(pct))));
}

let draggingCompare = false;
el.compareHandle.addEventListener('pointerdown', (e) => {
  draggingCompare = true;
  el.compareHandle.setPointerCapture(e.pointerId);
});
window.addEventListener('pointermove', (e) => {
  if (!draggingCompare) return;
  const r = el.canvas.getBoundingClientRect();
  updateCompareSplit((e.clientX - r.left) / Math.max(1, r.width));
});
window.addEventListener('pointerup', () => { draggingCompare = false; });
el.compareImgSel.querySelectorAll('.chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    el.compareImg.src = btn.dataset.ref;
    el.compareImgSel.querySelectorAll('.chip').forEach((b) => {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
  });
});

// Keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (e.target === el.search || e.target.tagName === 'INPUT') return;
  const k = e.key.toLowerCase();
  if (e.code === 'Space') { e.preventDefault(); setPlaying(!state.playing); }
  else if (k === 'r') setCamera('reset');
  else if (k === 'i') setInfoOpen(!state.infoOpen);
  else if (k === 'b') setRailHidden(!el.app.classList.contains('rail-hidden'));
  else if (k === 'w') setWireframe(!state.wireframe);
  else if (k === 'g') el.btnGrid.click();
  else if (k === '1') setMood('day');
  else if (k === '2') setMood('golden');
  else if (k === '3') setMood('blue');
});

// Main animation loop
function tick(nowMs) {
  requestAnimationFrame(tick);

  const rawDt = Math.min(0.1, Math.max(0.0001, (nowMs - lastNowMs) * 0.001));
  const rawMs = nowMs - lastNowMs;
  lastNowMs = nowMs;

  if (state.playing) {
    const dt = rawDt * state.speed;
    state.time = (state.time + dt) % 20;
    el.timeline.value = state.time.toFixed(2);
    el.timeReadout.textContent = `${state.time.toFixed(1)}s`;
    if (state.showOriginal3D && activeOriginal?.update) {
      activeOriginal.update(state.time, dt, updateOpts);
    } else {
      activeAsset?.update?.(state.time, dt, updateOpts);
    }
    env.water?.update?.(state.time, dt, updateOpts);
    env.sky?.update?.(state.time, dt, updateOpts);
  }

  if (camTween.active) {
    const alpha = 1 - Math.exp(-8.5 * rawDt);
    camera.position.lerp(camTween.targetPos, alpha);
    controls.target.lerp(camTween.targetLook, alpha);
    if (
      camera.position.distanceToSquared(camTween.targetPos) < 0.0004 &&
      controls.target.distanceToSquared(camTween.targetLook) < 0.0004
    ) {
      camTween.active = false;
    }
  }
  controls.update();

  renderer.render(scene, camera);

  // Record frame time for rolling telemetry
  frameTimes[frameIdx] = rawMs;
  frameIdx = (frameIdx + 1) % SPARK_LEN;
  frameCount += 1;

    if (nowMs - lastHudMs >= 200) {
    lastHudMs = nowMs;
    const count = Math.min(frameCount, SPARK_LEN);
    let sum = 0;
    let maxMs = 1;
    for (let i = 0; i < count; i++) {
      const m = frameTimes[i];
      sum += m;
      if (m > maxMs) maxMs = m;
    }
    lastAvgFrameMs = count > 0 ? sum / count : 16.67;
    lastFps = Math.min(240, 1000 / Math.max(0.5, rawMs));
    lastAvgFps = Math.min(240, 1000 / Math.max(0.5, lastAvgFrameMs));
    lastMinFps = Math.min(240, 1000 / Math.max(0.5, maxMs));

    // Gentle auto quality step-down on real sustained slow playing frames (skip during scrubs/pause)
    if (state.qualityMode === 'auto' && state.playing && frameCount > 30) {
      if (lastAvgFrameMs > 28 && lastAvgFrameMs < 200) {
        slowFrameStreak += 1;
        if (slowFrameStreak >= 20) {
          slowFrameStreak = 0;
          if (state.resolvedQuality === 'high') applyResolvedQuality('balanced');
          else if (state.resolvedQuality === 'balanced') applyResolvedQuality('low');
        }
      } else {
        slowFrameStreak = Math.max(0, slowFrameStreak - 1);
      }
    }

    const stats = captureRenderStats();
    activeMeasuredStats.set(state.assetId, stats);
    updateHudValues(stats);
    drawSparkline();
    if (state.infoOpen) renderInfoDrawer(stats);
  }
}

// Automation & Verification API
window.__assetLab = {
  selectAsset: (id, instant = true) => selectAsset(id, { instant, resetCamera: true }),
  setMood: (m) => { setMood(m); renderer.render(scene, camera); return state.mood; },
  setAction: (a) => { setAction(a); activeAsset?.update?.(state.time, 0, updateOpts); renderer.render(scene, camera); return state.action; },
  setCamera: (presetOrPos, target) => {
    if (typeof presetOrPos === 'string') {
      setCamera(presetOrPos, true);
    } else if (Array.isArray(presetOrPos) && Array.isArray(target)) {
      camTween.active = false;
      camera.position.set(presetOrPos[0], presetOrPos[1], presetOrPos[2]);
      controls.target.set(target[0], target[1], target[2]);
      controls.update();
    }
    renderer.render(scene, camera);
  },
  setTime: (t) => { setTime(t); renderer.render(scene, camera); return state.time; },
  setPlaying: (p) => { setPlaying(p); return state.playing; },
  setWireframe: (w) => { setWireframe(w); renderer.render(scene, camera); return state.wireframe; },
  setOriginal: (o) => { setOriginal3D(o); renderer.render(scene, camera); return state.showOriginal3D; },
  setCompare: (c) => { setCompareImage(c); return state.compareImage; },
  setInfoOpen: (o) => { setInfoOpen(o); return state.infoOpen; },
  setRailHidden: (h) => { setRailHidden(h); return h; },
  setQuality: (mode) => { setQuality(mode); renderer.render(scene, camera); return { mode: state.qualityMode, resolved: state.resolvedQuality }; },
  getQuality: () => ({ mode: state.qualityMode, resolved: state.resolvedQuality }),
  listAssets: () => catalog.map((e) => ({
    id: e.id,
    name: e.meta.name,
    category: e.meta.category,
    hasOriginal3D: hasOriginal3D(e.id),
    animations: (e.meta.animations || []).map((a) => a.id),
  })),
  getStats: () => {
    renderer.render(scene, camera);
    const s = captureRenderStats();
    return {
      id: state.assetId,
      mode: state.showOriginal3D ? 'original' : 'rejigged',
      mood: state.mood,
      action: state.action,
      time: Number(state.time.toFixed(2)),
      ...s,
    };
  },
  getState: () => ({ ...state }),
};

// Boot
setQuality('auto');
renderAssetList('');
setMood('day');
selectAsset('full-diorama', { instant: true, resetCamera: true });
requestAnimationFrame(tick);
