import {containerEntry} from "./threshold.js";
import {cargoIndex} from './cargo.js';
import {blueHour} from './blueHour.js';
import * as T from 'three';
import {
  createHullTextures,
  createContainerAtlas,
  createQuayTextures,
  createCapillaryNormalMap,
} from './textures.js';
import { createEnvironment } from './env.js';
import { createPostPipeline } from './post.js';
import { createPerfGovernor } from './perf.js';
import { createPilotLaunch } from './pilotLaunch.js';
import { createQuayFittings } from './quayFittings.js';
import { createShip } from './ship.js';
import { createContainerSystem } from './containers.js';
import { createOceanSystem, sampleGerstnerHeight } from './sea.js';
import { createTerminal } from './terminal.js';
import { createScenarioController } from './scenarios.js';

export function mountHarborEngine() {
  const hero = document.querySelector('.hero');
  const host = document.querySelector('.harbor');
  const port = host?.parentElement;
  const canvas = host?.querySelector('canvas');
  if (!hero || !host || !port || !canvas) return null;

  const gl = canvas.getContext('webgl2', {
    antialias: false,
    powerPreference: 'high-performance',
  });
  if (!gl) {
    hero.dataset.webglStatus = 'fallback';
    return null;
  }

  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  const software=debug && /swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
  const perf = createPerfGovernor(software);
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: false });
  renderer.setClearColor(0x8fa6c8, 1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.setPixelRatio(perf.maxDpr());

  const scene = new T.Scene();
  scene.fog = new T.FogExp2(0xa2b6d4, 0.024);

  const camera = new T.PerspectiveCamera(36, 1, 0.15, 340);

  let needsRender = true;
  const manager = new T.LoadingManager(() => { needsRender = true; });
  if (location.protocol === 'file:') {
    manager.setURLModifier(url => window.portfolioAssets?.[url] || url);
  }
  const texLoader = new T.TextureLoader(manager);
  const hullTex = createHullTextures();
  const containerAtlas = createContainerAtlas(texLoader);
  const quayTex = createQuayTextures(texLoader);
  const capNorm = createCapillaryNormalMap();

  const ocean = createOceanSystem(capNorm, null);
  const envState = createEnvironment(renderer, scene, (hdrTex) => {
    ocean.uniforms.uSkyEquirect.value = hdrTex;
    needsRender = true;
  });
  ocean.uniforms.uSkyEquirect.value = envState.equirect;
  scene.add(ocean.mesh, ocean.spray);

  const hemi = new T.HemisphereLight(0xdbe8f8, 0x1b2c4a, 1.25);
  scene.add(hemi);

  const sun = new T.DirectionalLight(0xeef4fb, 2.1);
  sun.position.set(-10, 14, -8);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 8, bottom: -8, near: 1, far: 48 });
  const shadowSize = perf.tier === 'low' ? 1024 : software ? 2048 : 4096;
  sun.shadow.mapSize.setScalar(Math.min(shadowSize, renderer.capabilities.maxTextureSize));
  sun.shadow.normalBias = 0.006;
  sun.shadow.bias = -0.00014;
  scene.add(sun, sun.target);

  const ship = createShip(hullTex);
  const pilot = createPilotLaunch();
  scene.add(ship.group, pilot.group, createQuayFittings());

  const containers = createContainerSystem(containerAtlas);
  scene.add(containers.mesh, containers.reflection);
  const enterContainer=containerEntry(scene, texLoader);
  // The interior camera layer shares the exterior lights. Removing lights
  // from the scene would force a new shader variant during the move.
  const exterior=0,interior=2;

  const term = createTerminal(quayTex);
  scene.add(term.group);

  const sunrise = blueHour(scene,ship.group,ocean);
  // Only a subset of geometry is reflected, lit by the same sun and fill.
  scene.traverse(object => {
    if (object.isLight) {object.layers.enable(1);object.layers.enable(interior)}
  });
  const post = createPostPipeline(renderer, Math.max(2, host.clientWidth), Math.max(2, host.clientHeight));
  const scenarioCtrl = createScenarioController({
    scene,
    sun,
    hemi,
    seaUniforms: ocean.uniforms,
  });

  // Keep the coast behind the vessel across the whole crossing. A high
  // three-quarter view shows the last strip of water until the lines settle.
  const cameraPath=new T.CatmullRomCurve3([
    new T.Vector3(5.85,3.55,14.45),
    new T.Vector3(6.1,3.22,13.3),
    new T.Vector3(5.9,3.85,12.7),
    new T.Vector3(4.6,5.4,12.1),
    new T.Vector3(3.1,6.4,11.25),
    new T.Vector3(3.4,4.55,11.55)
  ]);
  const gazePath=new T.CatmullRomCurve3([
    new T.Vector3(0,1.05,0),
    new T.Vector3(.15,1.1,0),
    new T.Vector3(.31,1.22,-.16),
    new T.Vector3(.42,1.34,-.36),
    new T.Vector3(.35,1.3,-.42),
    new T.Vector3(.28,1.37,0)
  ]);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let travel = 0;
  let visible = true;
  let paused = false;
  let aspect = Math.max(0.4, (host.clientWidth || 1440) / (host.clientHeight || 900));

  let lastS=-1,lastD=-1,lastShadow=-Infinity,lastReflection=-Infinity;
  let reflectionS=-1, reflectionDive=-1;
  let lastWallMs = performance.now();
  let clockOffset = 0;

  cargoIndex(hero);
  const pointer = new T.Vector2();
  const smoothPointer = new T.Vector2();
  const toggleBtn = hero.querySelector('.freeze');
  if (toggleBtn) {
    toggleBtn.hidden = false;
    toggleBtn.addEventListener('click', () => {
      paused = !paused;
      toggleBtn.toggleAttribute('data-paused',paused);
      needsRender = true;
      toggleBtn.textContent = paused ? 'Play motion' : 'Pause motion';
    });
  }

  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = host.getBoundingClientRect();
    pointer.set(
      (e.clientX - r.left) / Math.max(1, r.width) - 0.5,
      (e.clientY - r.top) / Math.max(1, r.height) - 0.5
    );
    if (!paused) needsRender = true;
  });
  hero.addEventListener('pointerleave', () => pointer.set(0, 0));

  const resize = () => {
    const w = Math.max(2, host.clientWidth);
    const h = Math.max(2, host.clientHeight);
    aspect = w / h;
    const pixels=software?1100000:perf.tier==='high'?4608000:perf.tier==='medium'?2073600:1100000;
    const dpr = Math.min(perf.maxDpr(), Math.sqrt(pixels / (w*h)));
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    post.setSize(w * dpr, h * dpr, perf.tier);
    ocean.resizeReflection(w * dpr, h * dpr);
    lastReflection=-Infinity;
    ocean.sprayUniforms.uPixelRatio.value = dpr;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    needsRender = true;
  };
  new ResizeObserver(resize).observe(host);
  resize();

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) needsRender = true;
  }, { threshold: 0 }).observe(hero);
  hero.addEventListener('sail', (e) => {
    travel = e.detail;
    needsRender = true;
  });
  port.addEventListener('scenario', () => {
    const idx = Number(port.dataset.example || 0);
    if (paused && toggleBtn) toggleBtn.click();

    needsRender = true;
    scenarioCtrl.transitionTo(idx, reduced.matches);
  });

  const tmpCam = new T.Vector3();
  const tmpTarget = new T.Vector3();

  const sunFollow = new T.Vector3();
  const keyDirection = new T.Vector3();
  const dawnDirection = new T.Vector3(-0.767, 0.23, -0.59).normalize();
  const dawnColor = new T.Color(0xffc48e);
  const centerPointer = new T.Vector2();


  function tick(nowMs) {
    const rawDtMs = Math.min(80, Math.max(0, nowMs - lastWallMs));
    lastWallMs = nowMs;
    if (!visible || document.hidden || canvas.hidden || hero.dataset.stageOccluded === '1') return;
    const progress = Number(hero.dataset.dive||0);
    if ((paused || reduced.matches) && !needsRender) return;
    needsRender = false;
    if (!paused && !reduced.matches) clockOffset += Math.min(50,rawDtMs) * 0.001;

    if (software || travel > 0.2) perf.sample(rawDtMs, (newTier) => {
      resize();
      if(newTier==='low'){
        sun.shadow.mapSize.set(1024,1024);
        if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
        lastShadow=-Infinity;
      }
    });

    const fixed = reduced.matches;
    const s = fixed ? 0.78 : Math.max(0, Math.min(1, travel));
    const seconds = fixed ? 0 : clockOffset;

    const st = scenarioCtrl.state;
    const dive=fixed?0:progress;
    const dock=T.MathUtils.lerp(st.dock,1,T.MathUtils.smootherstep(dive,0,.095));
    const activeIdx = scenarioCtrl.activeIndex;

    const lerpAlpha = 1 - Math.exp(-0.006 * rawDtMs);
    smoothPointer.lerp(fixed ? centerPointer : pointer, lerpAlpha);

    const mobile = aspect < 0.86;
    // Straighten offshore before translating laterally. This keeps even
    // the forward shoulder outside the fenders during the heading change.
    const approach=Math.min(1,s/.73);
    const run=approach*(1+approach-approach*approach);
    const rem=1-run;
    const vx=-13*rem**3-25.5*rem**2*run-12*rem*run**2;
    const outerZ=8.4*rem**3+14.55*rem**2*run+5.4*rem*run**2+1.8*run**3;
    const dx=4.5*rem**2+9*rem*run+4*run**2;
    const heading=Math.atan2(3.55*rem**2+6.1*rem*run,dx);
    const berthLerp=T.MathUtils.smootherstep(s,.694,1);
    const vz=T.MathUtils.lerp(outerZ,T.MathUtils.lerp(1.8,.105,dock),berthLerp);

    const chop=1-.66*T.MathUtils.smoothstep(s,.16,.92);
    const hBow = sampleGerstnerHeight(vx + Math.cos(heading) * 4.2, vz - Math.sin(heading) * 4.2, seconds, chop);
    const hStern = sampleGerstnerHeight(vx - Math.cos(heading) * 4.2, vz + Math.sin(heading) * 4.2, seconds, chop);
    const hPort = sampleGerstnerHeight(vx - Math.sin(heading) * 0.85, vz - Math.cos(heading) * 0.85, seconds, chop);
    const hStbd = sampleGerstnerHeight(vx + Math.sin(heading) * 0.85, vz + Math.cos(heading) * 0.85, seconds, chop);

    const heave = (hBow + hStern + hPort + hStbd) * 0.25;
    const surgeBowLift = Math.sin(run * Math.PI) * 0.018;
    const turnBank = -Math.sin(run * Math.PI) * 0.036;
    const pitch = Math.atan2(hBow - hStern, 8.4) * 0.85 + surgeBowLift;
    const roll = Math.atan2(hPort - hStbd, 1.7) * 0.70 + turnBank;

    ship.group.position.set(vx, heave, vz);
    ship.group.rotation.set(roll, heading, pitch);
    ship.group.updateMatrixWorld(true);

    const vesselSpeed=T.MathUtils.lerp(1.05,st.speedBias,T.MathUtils.smootherstep(s,.28,.74));
    ship.update(seconds, vesselSpeed);
    pilot.update(seconds, s, vx, vz, heading, chop);
    ocean.uniforms.uPilot.value.set(pilot.group.position.x, pilot.group.position.z);

    ocean.uniforms.uTime.value = seconds;
    ocean.uniforms.uChop.value = chop;
    ocean.uniforms.uSpeed.value = vesselSpeed;
    ocean.uniforms.uVesselCenter.value.set(vx, vz);
    ocean.uniforms.uVesselHeading.value = heading;
    ocean.sprayUniforms.uTime.value = seconds;
    ocean.sprayUniforms.uSpeed.value = vesselSpeed;

    const entryPose=term.update(seconds,activeIdx,ship.group.matrixWorld,dive);
    containers.updateShipContainers(ship.group.matrixWorld);

    const shot=s+.11*Math.sin(s*Math.PI);
    cameraPath.getPoint(shot,tmpCam);
    gazePath.getPoint(shot,tmpTarget);
    const opening=1-T.MathUtils.smootherstep(s,0,.34);
    tmpTarget.y+=opening*(mobile?2.28:2.02);
    // Fit both ends of the hull on portrait and square screens.
    const compact=1-T.MathUtils.smoothstep(aspect,.55,1.45);
    tmpCam.z+=compact*(10.15-1.55*opening);

    tmpCam.y+=compact*.78;
    tmpTarget.y+=compact*(.74-1.23*s);

    tmpCam.add(ship.group.position);
    tmpTarget.add(ship.group.position);

    tmpCam.x += smoothPointer.x * (mobile ? 0.35 : 0.75);
    tmpCam.y -= smoothPointer.y * 0.32;

    camera.fov=36+compact*26+3*Math.sin(Math.PI*s)**2;
    camera.updateProjectionMatrix();
    camera.position.copy(tmpCam);
    camera.lookAt(tmpTarget);

    const dusk = sunrise(seconds, s, st);
    term.updateCity(seconds, dusk);
    sunFollow.set(vx * (1 - berthLerp), 0.6, vz * (1 - berthLerp) - 1.2 * berthLerp);
    sun.target.position.copy(sunFollow);
    keyDirection.copy(ocean.uniforms.uSunDir.value).lerp(dawnDirection, dusk).normalize();
    sun.position.copy(sunFollow).addScaledVector(keyDirection, 20);
    sun.color.copy(ocean.uniforms.uSunColor.value).lerp(dawnColor, dusk);
    sun.intensity = st.sunIntensity * (1 - .25 * dusk);
    hemi.intensity = st.hemiIntensity * (1 - 0.50 * dusk);
    const inside = enterContainer(camera,tmpTarget,dive,entryPose);
    // The liner fills the frustum once the camera crosses the doors.
    // Cull the complete port and sea together during this close-up.
    const outside = !inside;
    camera.layers.set(outside?exterior:interior);
    // Frame the ship and quay tightly for crisp shadows. At a standstill
    // the directional shadow only needs updating at half the display rate.
    const shadowDue=nowMs-lastShadow>=31||Math.abs(s-lastS)>.038||Math.abs(dive-lastD)>.031;
    renderer.shadowMap.autoUpdate=false;
    const updateShadow=outside&&shadowDue;
    if(updateShadow){lastShadow=nowMs;lastS=s;lastD=dive}
    const usePlanar=!software && perf.tier!=='low' && dive<.29;
    ocean.uniforms.uUsePlanar.value=usePlanar?1-T.MathUtils.smoothstep(dive,.15,.29):0;
    if (usePlanar && (nowMs-lastReflection>=31 || Math.abs(s-reflectionS)>.025 ||
        Math.abs(dive-reflectionDive)>.025)) {
      ocean.renderPlanarReflection(renderer, scene, camera);
      lastReflection=nowMs;
      reflectionS=s;
      reflectionDive=dive;
    }

    renderer.shadowMap.needsUpdate=updateShadow;
    post.render(scene, camera, perf.tier, seconds, st.bloomStrength, 0);
  }

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    hero.querySelector('.cargo-toggle').hidden=true;
    if (toggleBtn) toggleBtn.hidden = true;
    canvas.hidden = true;
    hero.dataset.webglStatus = 'fallback';
    visible = false;
  });

  hero.dataset.webglStatus = 'active';
  return {
    tick,
    dispose: () => { ocean.dispose(); post.dispose(); renderer.dispose(); },
  };
}
