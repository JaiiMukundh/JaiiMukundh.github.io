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
    powerPreference: 'default',
  });
  if (!gl) {
    hero.dataset.webglStatus = 'fallback';
    return null;
  }

  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  const software=debug && /swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
  const perf = createPerfGovernor(software);
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: false });
  renderer.setClearColor(0x8da0b8, 1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.setPixelRatio(perf.maxDpr());

  const scene = new T.Scene();
  scene.fog = new T.FogExp2(0x9fb0c4, 0.024);

  const camera = new T.PerspectiveCamera(36, 1, 0.15, 220);

  const manager = new T.LoadingManager();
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

  const hemi = new T.HemisphereLight(0xd7e3f0, 0x28394e, 1.25);
  scene.add(hemi);

  const sun = new T.DirectionalLight(0xeef4fb, 2.1);
  sun.position.set(-10, 14, -8);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 48 });
  sun.shadow.mapSize.set(perf.tier === 'low' ? 1024 : 2048, perf.tier === 'low' ? 1024 : 2048);
  sun.shadow.normalBias = 0.015;
  sun.shadow.bias = -0.0003;
  scene.add(sun, sun.target);

  const ship = createShip(hullTex);
  scene.add(ship.group);

  const containers = createContainerSystem(containerAtlas);
  scene.add(containers.mesh);
  const enterContainer=containerEntry(scene,containers);

  const term = createTerminal(quayTex);
  scene.add(term.group);

  const sunrise = blueHour(scene,ship.group,ocean);
  const post = createPostPipeline(renderer, Math.max(2, host.clientWidth), Math.max(2, host.clientHeight));
  const scenarioCtrl = createScenarioController({
    scene,
    sun,
    hemi,
    seaUniforms: ocean.uniforms,
  });

  // Camera offsets are ship-relative. The bow can turn on a different
  // schedule from the camera without crossing its near plane.
  const cameraPath=new T.CatmullRomCurve3([
    new T.Vector3(7.2,2.55,10.5),
    new T.Vector3(8.7,1.66,5.1),
    new T.Vector3(3.5,3.2,4.95),
    new T.Vector3(-2.8,5.6,6.5),
    new T.Vector3(-6.4,5.8,9.2),
    new T.Vector3(-5.9,4.45,10.9)
  ]);
  const gazePath=new T.CatmullRomCurve3([
    new T.Vector3(.95,1.69,-.2),
    new T.Vector3(2.4,.96,0),
    new T.Vector3(1.2,1.15,0),
    new T.Vector3(-.85,1.08,-.3),
    new T.Vector3(-.85,.72,-.55),
    new T.Vector3(0,.38,-.32)
  ]);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let travel = 0;
  let visible = true;
  let paused = false;
  let needsRender = true;
  let aspect = Math.max(0.4, (host.clientWidth || 1440) / (host.clientHeight || 900));
  let scenarioStart = -5000;
  let lastWallMs = performance.now();
  let clockOffset = 0;

  const animateCargo=cargoIndex(hero,scene,camera,containers,()=>{needsRender=true});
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
    const dpr = Math.min(perf.maxDpr(), Math.sqrt(2304000 / (w*h)));
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    post.setSize(w * dpr, h * dpr);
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
    scenarioStart = clockOffset;
    needsRender = true;
    scenarioCtrl.transitionTo(idx, reduced.matches || window.innerHeight <= 520);
  });

  const tmpCam = new T.Vector3();
  const tmpTarget = new T.Vector3();
  const tmpHook = new T.Vector3();
  const sunFollow = new T.Vector3();

  function tick(nowMs) {
    const rawDtMs = Math.min(160, Math.max(0, nowMs - lastWallMs));
    lastWallMs = nowMs;
    if (!visible || document.hidden || canvas.hidden) return;
    if ((paused || reduced.matches) && !needsRender) return;
    needsRender = false;
    if (!paused && !reduced.matches) clockOffset += rawDtMs * 0.001;

    perf.sample(rawDtMs, (newTier) => {
      resize();
      sun.shadow.mapSize.set(newTier === 'low' ? 1024 : 2048, newTier === 'low' ? 1024 : 2048);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    });

    const fixed = reduced.matches || window.innerHeight <= 520;
    const s = fixed ? 0.78 : Math.max(0, Math.min(1, travel));
    const sSmooth = s * s * (3 - 2 * s);
    const seconds = fixed ? 0 : clockOffset + sSmooth * 2.2;

    const st = scenarioCtrl.state;
    const dock = st.dock;
    const loading = st.loading;
    const activeIdx = scenarioCtrl.activeIndex;

    const lerpAlpha = 1 - Math.exp(-0.006 * rawDtMs);
    smoothPointer.lerp(fixed ? new T.Vector2() : pointer, lerpAlpha);

    const mobile = aspect < 0.86;
    const dockZ = 0.08;
    const openSeaZ = mobile ? 13.4 : 12.4;
    const berthLerp = T.MathUtils.smoothstep(sSmooth, 0.0, 0.78);
    const vz = openSeaZ + (2.4 - dock * (2.4 - dockZ) - openSeaZ) * berthLerp;
    // Dynamic curved approach keeping whole vessel centered cleanly at frame 0 while banking into berth
    const vx = -1.6 * Math.pow(1 - berthLerp, 1.45);
    const heading = -0.22 * Math.pow(1 - berthLerp, 1.3) + Math.sin(berthLerp * Math.PI) * 0.48;

    const chop = 1.0 - 0.50 * berthLerp;
    const hBow = sampleGerstnerHeight(vx + Math.cos(heading) * 4.2, vz - Math.sin(heading) * 4.2, seconds, chop);
    const hStern = sampleGerstnerHeight(vx - Math.cos(heading) * 4.2, vz + Math.sin(heading) * 4.2, seconds, chop);
    const hPort = sampleGerstnerHeight(vx - Math.sin(heading) * 0.85, vz - Math.cos(heading) * 0.85, seconds, chop);
    const hStbd = sampleGerstnerHeight(vx + Math.sin(heading) * 0.85, vz + Math.cos(heading) * 0.85, seconds, chop);

    const heave = (hBow + hStern + hPort + hStbd) * 0.25;
    const surgeBowLift = Math.sin(berthLerp * Math.PI) * 0.032;
    const turnBank = -Math.sin(berthLerp * Math.PI) * 0.075;
    const pitch = Math.atan2(hBow - hStern, 8.4) * 0.85 + surgeBowLift;
    const roll = Math.atan2(hPort - hStbd, 1.7) * 0.70 + turnBank;

    ship.group.position.set(vx, heave, vz);
    ship.group.rotation.set(roll, heading, pitch);
    ship.group.updateMatrixWorld(true);

    const vesselSpeed = Math.max(st.speedBias, (1.0 - 0.88 * berthLerp) * 1.15);
    ship.update(seconds, vesselSpeed);

    ocean.uniforms.uTime.value = seconds;
    ocean.uniforms.uChop.value = chop;
    ocean.uniforms.uSpeed.value = vesselSpeed;
    ocean.uniforms.uVesselCenter.value.set(vx, vz);
    ocean.uniforms.uVesselHeading.value = heading;
    ocean.sprayUniforms.uTime.value = seconds;
    ocean.sprayUniforms.uSpeed.value = vesselSpeed;

    const rawElapsed = Math.max(0, clockOffset - scenarioStart);
    const cycle = fixed ? 0.34 : ((rawElapsed + 1.5) % 6.5) / 6.5;
    const cranePickActive = activeIdx === 2 && sSmooth > 0.65 && cycle >= 0.14;
    const termState = term.update(seconds, loading, activeIdx, cycle, cranePickActive);

    containers.updateShipContainers(ship.group.matrixWorld, termState.liftedContainerMat);

    cameraPath.getPoint(s,tmpCam);
    gazePath.getPoint(s,tmpTarget);
    const orbit=Math.sin(Math.PI*s);
    if(mobile){
      tmpCam.z+=8.1-4.6*orbit;
      tmpCam.y+=.9;
      tmpTarget.y+=.44-1.8*s;
      tmpTarget.x-=.1;
    }
    tmpCam.add(ship.group.position);
    tmpTarget.add(ship.group.position);

    tmpCam.x += smoothPointer.x * (mobile ? 0.35 : 0.75);
    tmpCam.y -= smoothPointer.y * 0.32;

    const hookTrack = fixed
      ? 0
      : T.MathUtils.smoothstep(sSmooth, 0.70, 0.88) * loading *
        T.MathUtils.smoothstep(cycle, 0, 0.28) * (1 - T.MathUtils.smoothstep(cycle, 0.76, 1.0));
    if (hookTrack > 0.001) {
      tmpHook.copy(termState.spreaderWorldPos);
      tmpHook.y -= mobile ? 1.0 : 0.5;
      tmpTarget.lerp(tmpHook, hookTrack * 0.72);
      const orbitCam = tmpHook.clone().add(new T.Vector3(Math.sin(0.5 + cycle * 0.8) * 3.8, 1.85, Math.cos(0.5 + cycle * 0.8) * 3.8));
      tmpCam.lerp(orbitCam, hookTrack * 0.68);
    }

    const flyMid = Math.sin(Math.PI * Math.min(1, s * 1.15));
    const divePeak = Math.sin(Math.PI * T.MathUtils.clamp((s - 0.22) / 0.46, 0, 1));
    const baseFov = mobile ? Math.min(62, 42 / Math.max(0.56, aspect * 0.86)) : 36;
    camera.fov = baseFov + divePeak * 13 + flyMid * 4 - T.MathUtils.smoothstep(s, 0.85, 1.0) * 6;
    camera.updateProjectionMatrix();
    camera.position.copy(tmpCam);
    camera.lookAt(tmpTarget);
    camera.rotateZ(0.105 * Math.sin(2.2 * Math.PI * s) * Math.max(flyMid, divePeak));

    sunFollow.set(vx * (1 - berthLerp), 0.6, vz * (1 - berthLerp) - 1.2 * berthLerp);
    sun.target.position.copy(sunFollow);
    sun.position.copy(sunFollow).addScaledVector(ocean.uniforms.uSunDir.value, 20);

    const dusk = sunrise(seconds,s,st);
    ocean.uniforms.uDusk.value=dusk;
    sun.intensity=st.sunIntensity*(1-.62*dusk);
    hemi.intensity=st.hemiIntensity*(1-.76*dusk);
    animateCargo(rawDtMs,fixed||paused);
    enterContainer(camera,tmpTarget,fixed?0:Number(hero.dataset.dive||0));
    const usePlanar = perf.tier === 'high' && Number(hero.dataset.dive||0)<.2;
    ocean.uniforms.uUsePlanar.value = usePlanar ? 1.0 : 0.0;
    if (usePlanar) ocean.renderPlanarReflection(renderer, scene, camera);

    post.render(scene, camera, perf.tier, seconds, st.bloomStrength, flyMid * 0.35);
  }

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    hero.querySelector('.cargo-toggle').hidden=true;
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
