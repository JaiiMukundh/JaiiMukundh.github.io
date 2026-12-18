import gsap from 'gsap';
import { SKY_PRESETS } from './env.js';

export const SCENARIO_DATA = [
  {
    key: 'ShipmentDelay',
    headline: 'Heavy fog <mark>delayed the vessel’s arrival</mark> by six hours.',
    dockTarget: 0.18,
    loadingTarget: 0.0,
    bloomStrength: 0.24,
    speedBias: 0.38,
  },
  {
    key: 'FacilityHalt',
    headline: 'A strike <mark>shut down the entire container terminal</mark>.',
    dockTarget: 0.44,
    loadingTarget: 0.0,
    bloomStrength: 0.28,
    speedBias: 0.10,
  },
  {
    key: 'NoEvent',
    headline: 'Crews unloaded the ship <mark>on schedule</mark> this morning.',
    dockTarget: 1.0,
    loadingTarget: 1.0,
    bloomStrength: 0.18,
    speedBias: 0.04,
  },
];

export function createScenarioController({ scene, sun, hemi, seaUniforms }) {
  let activeIndex = 2;

  const state = {
    dock: SCENARIO_DATA[2].dockTarget,
    loading: SCENARIO_DATA[2].loadingTarget,
    bloomStrength: SCENARIO_DATA[2].bloomStrength,
    speedBias: SCENARIO_DATA[2].speedBias,
    fogDensity: SKY_PRESETS[2].fogDensity,
    sunIntensity: SKY_PRESETS[2].sunIntensity,
    hemiIntensity: SKY_PRESETS[2].hemiIntensity,
    envIntensity: SKY_PRESETS[2].envIntensity,
    bgIntensity: SKY_PRESETS[2].bgIntensity,
    tweenProgress: 1,
  };

  const from = {
    sunDir: SKY_PRESETS[2].sunDir.clone(),
    sunColor: SKY_PRESETS[2].sunColor.clone(),
    fogColor: SKY_PRESETS[2].fogColor.clone(),
    hemiSky: SKY_PRESETS[2].hemiSky.clone(),
    hemiGround: SKY_PRESETS[2].hemiGround.clone(),
  };

  let activeTween = null;

  function applyInstant(idx) {
    const preset = SKY_PRESETS[idx];
    const data = SCENARIO_DATA[idx];
    activeIndex = idx;

    scene.fog.color.copy(preset.fogColor);
    scene.fog.density = preset.fogDensity;
    scene.backgroundIntensity = preset.bgIntensity;
    scene.environmentIntensity = preset.envIntensity;

    sun.color.copy(preset.sunColor);
    sun.intensity = preset.sunIntensity;
    hemi.color.copy(preset.hemiSky);
    hemi.groundColor.copy(preset.hemiGround);
    hemi.intensity = preset.hemiIntensity;

    seaUniforms.uSunDir.value.copy(preset.sunDir);
    seaUniforms.uSunColor.value.copy(preset.sunColor);
    seaUniforms.uFogColor.value.copy(preset.fogColor);
    seaUniforms.uFogDensity.value = preset.fogDensity;
    seaUniforms.uSkyIntensity.value = preset.bgIntensity;

    state.dock = data.dockTarget;
    state.loading = data.loadingTarget;
    state.bloomStrength = data.bloomStrength;
    state.speedBias = data.speedBias;
    state.fogDensity = preset.fogDensity;
    state.sunIntensity = preset.sunIntensity;
    state.hemiIntensity = preset.hemiIntensity;
    state.envIntensity = preset.envIntensity;
    state.bgIntensity = preset.bgIntensity;
  }

  function transitionTo(idx, reducedMotion = false) {
    if (reducedMotion) {
      activeTween?.kill();
      applyInstant(idx);
      return;
    }

    activeIndex = idx;
    const preset = SKY_PRESETS[idx];
    const data = SCENARIO_DATA[idx];

    from.sunDir.copy(seaUniforms.uSunDir.value);
    from.sunColor.copy(seaUniforms.uSunColor.value);
    from.fogColor.copy(seaUniforms.uFogColor.value);
    from.hemiSky.copy(hemi.color);
    from.hemiGround.copy(hemi.groundColor);

    if (activeTween) activeTween.kill();
    state.tweenProgress = 0;

    activeTween = gsap.to(state, {
      duration: 1.25,
      ease: 'power2.inOut',
      dock: data.dockTarget,
      loading: data.loadingTarget,
      bloomStrength: data.bloomStrength,
      speedBias: data.speedBias,
      fogDensity: preset.fogDensity,
      sunIntensity: preset.sunIntensity,
      hemiIntensity: preset.hemiIntensity,
      envIntensity: preset.envIntensity,
      bgIntensity: preset.bgIntensity,
      tweenProgress: 1,
      onUpdate: () => {
        const p = state.tweenProgress;
        scene.fog.color.copy(from.fogColor).lerp(preset.fogColor, p);
        scene.fog.density = state.fogDensity;
        scene.backgroundIntensity = state.bgIntensity;
        scene.environmentIntensity = state.envIntensity;

        sun.color.copy(from.sunColor).lerp(preset.sunColor, p);
        sun.intensity = state.sunIntensity;
        hemi.color.copy(from.hemiSky).lerp(preset.hemiSky, p);
        hemi.groundColor.copy(from.hemiGround).lerp(preset.hemiGround, p);
        hemi.intensity = state.hemiIntensity;

        seaUniforms.uSunDir.value.copy(from.sunDir).lerp(preset.sunDir, p).normalize();
        seaUniforms.uSunColor.value.copy(sun.color);
        seaUniforms.uFogColor.value.copy(scene.fog.color);
        seaUniforms.uFogDensity.value = state.fogDensity;
        seaUniforms.uSkyIntensity.value = state.bgIntensity;
      },
    });
  }

  applyInstant(2);

  return {
    state,
    get activeIndex() { return activeIndex; },
    transitionTo,
  };
}
