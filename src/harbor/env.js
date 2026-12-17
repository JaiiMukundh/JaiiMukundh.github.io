import * as T from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';

export const SKY_PRESETS = {
  // 0: ShipmentDelay (coastal advection mist)
  0: {
    sunDir: new T.Vector3(-0.62, 0.24, -0.74).normalize(),
    sunColor: new T.Color(0xeef4fb),
    sunIntensity: 2.1,
    fogColor: new T.Color(0x9fb0c4),
    fogDensity: 0.026,
    bgIntensity: 0.85,
    envIntensity: 0.92,
    hemiSky: new T.Color(0xd7e3f0),
    hemiGround: new T.Color(0x28394e),
    hemiIntensity: 1.25,
  },
  // 1: FacilityHalt (overcast steel dusk)
  1: {
    sunDir: new T.Vector3(-0.76, 0.14, -0.63).normalize(),
    sunColor: new T.Color(0xc4d8f2),
    sunIntensity: 1.75,
    fogColor: new T.Color(0x3a4c66),
    fogDensity: 0.018,
    bgIntensity: 0.42,
    envIntensity: 0.65,
    hemiSky: new T.Color(0x7c97ba),
    hemiGround: new T.Color(0x141d2b),
    hemiIntensity: 0.95,
  },
  // 2: NoEvent (crisp coastal daylight)
  2: {
    sunDir: new T.Vector3(-0.48, 0.42, -0.77).normalize(),
    sunColor: new T.Color(0xfffaf2),
    sunIntensity: 3.1,
    fogColor: new T.Color(0xc2d2e3),
    fogDensity: 0.007,
    bgIntensity: 1.05,
    envIntensity: 1.15,
    hemiSky: new T.Color(0xe4edf7),
    hemiGround: new T.Color(0x243b55),
    hemiIntensity: 1.15,
  },
};

function createProceduralFallbackEnv(width = 256, height = 128) {
  const data = new Float32Array(width * height * 4);
  const sun = SKY_PRESETS[2].sunDir;
  const zen = new T.Color(0x4b6b94);
  const hor = new T.Color(0xcad8e6);
  const sea = new T.Color(0x13263d);

  for (let y = 0; y < height; y++) {
    const v = (y + 0.5) / height;
    const theta = Math.PI * (1 - v);
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width;
      const phi = 2 * Math.PI * u;
      const dx = sinT * Math.sin(phi);
      const dy = cosT;
      const dz = sinT * Math.cos(phi);

      let r = 0, g = 0, b = 0;
      if (dy >= 0) {
        const t = Math.pow(dy, 0.55);
        r = hor.r + (zen.r - hor.r) * t;
        g = hor.g + (zen.g - hor.g) * t;
        b = hor.b + (zen.b - hor.b) * t;
        const mu = Math.max(0, dx * sun.x + dy * sun.y + dz * sun.z);
        const glow = Math.pow(mu, 18) * 1.6 + Math.pow(mu, 220) * 9.0;
        r += glow; g += glow * 0.98; b += glow * 0.94;
      } else {
        const t = Math.pow(-dy, 0.45);
        r = hor.r * 0.45 + (sea.r - hor.r * 0.45) * t;
        g = hor.g * 0.48 + (sea.g - hor.g * 0.48) * t;
        b = hor.b * 0.52 + (sea.b - hor.b * 0.52) * t;
      }
      const idx = (y * width + x) * 4;
      data[idx] = r; data[idx + 1] = g; data[idx + 2] = b; data[idx + 3] = 1;
    }
  }
  const tex = new T.DataTexture(data, width, height, T.RGBAFormat, T.FloatType);
  tex.mapping = T.EquirectangularReflectionMapping;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export function createEnvironment(renderer, scene, onHdriReady) {
  const pmrem = new T.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const fallbackEquirect = createProceduralFallbackEnv();
  const fallbackPmrem = pmrem.fromEquirectangular(fallbackEquirect).texture;

  scene.background = fallbackEquirect;
  scene.backgroundBlurriness = 0.02;
  scene.environment = fallbackPmrem;

  const skyState = {
    equirect: fallbackEquirect,
    pmremTex: fallbackPmrem,
  };

  const loader = new HDRLoader();
  loader.load(
    window.portfolioAssets?.['assets/coastal_sky_1k.hdr'] || 'assets/coastal_sky_1k.hdr',
    (hdrTex) => {
      hdrTex.mapping = T.EquirectangularReflectionMapping;
      hdrTex.magFilter = T.LinearFilter;
      hdrTex.minFilter = T.LinearFilter;
      const envTex = pmrem.fromEquirectangular(hdrTex).texture;

      skyState.equirect = hdrTex;
      skyState.pmremTex = envTex;
      scene.background = hdrTex;
      scene.environment = envTex;

      fallbackEquirect.dispose();
      fallbackPmrem.dispose();
      pmrem.dispose();
      if (onHdriReady) onHdriReady(hdrTex);
    },
    undefined,
    () => {
      pmrem.dispose();
    }
  );

  return skyState;
}
