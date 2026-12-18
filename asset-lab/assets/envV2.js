import * as THREE from 'three';

/**
 * Maritime lighting presets shared across SkyDome, HarborWater, and scene lights.
 * Tuned so steel, concrete, terracotta, and container liveries read crisply
 * without crushing shadows or blowing out white paint.
 */
export const LIGHTING_MOODS = {
  day: {
    id: 'day',
    sunDir: new THREE.Vector3(-0.46, 0.56, 0.68).normalize(),
    sunPos: new THREE.Vector3(-18, 22, 26),
    sunColor: 0xfff8ec,
    sunIntensity: 2.65,
    hemiSky: 0xcbe2fa,
    hemiGround: 0x3b4d5f,
    hemiIntensity: 1.05,
    fillColor: 0x9ec5ee,
    fillIntensity: 0.72,
    rimColor: 0xe6f1fc,
    rimIntensity: 0.45,
    skyZenith: 0x26599c,
    skyMid: 0x5c92cc,
    skyHorizon: 0xcfe2f2,
    cloudColor: 0xf4f7fb,
    cloudShadow: 0x8ea9c6,
    cloudAlpha: 0.52,
    sunGlowColor: 0xfff1d6,
    sunDiscColor: 0xfffcf2,
    sunDiscSize: 0.032,
    starAlpha: 0.0,
    deepColor: 0x092431,
    shallowColor: 0x165a62,
    sssColor: 0x2fa098,
    foamColor: 0xdfe9ef,
    fogColor: 0xc9dceb,
    fogDensity: 0.0082,
    envIntensity: 0.85,
    exposure: 1.06,
  },
  golden: {
    id: 'golden',
    sunDir: new THREE.Vector3(-0.74, 0.21, 0.64).normalize(),
    sunPos: new THREE.Vector3(-28, 9, 24),
    sunColor: 0xffc07a,
    sunIntensity: 2.85,
    hemiSky: 0x8ba8cf,
    hemiGround: 0x4b3d35,
    hemiIntensity: 0.82,
    fillColor: 0x6f96c8,
    fillIntensity: 0.58,
    rimColor: 0xffcfa0,
    rimIntensity: 0.65,
    skyZenith: 0x233b6e,
    skyMid: 0x6f739a,
    skyHorizon: 0xf0ab73,
    cloudColor: 0xffd1a4,
    cloudShadow: 0x6c5e7d,
    cloudAlpha: 0.62,
    sunGlowColor: 0xff9a4d,
    sunDiscColor: 0xffe4be,
    sunDiscSize: 0.044,
    starAlpha: 0.08,
    deepColor: 0x0d1f30,
    shallowColor: 0x1a4b54,
    sssColor: 0x4d8c80,
    foamColor: 0xecd9c5,
    fogColor: 0xd9a987,
    fogDensity: 0.0095,
    envIntensity: 0.72,
    exposure: 1.04,
  },
  blue: {
    id: 'blue',
    sunDir: new THREE.Vector3(-0.68, 0.22, -0.70).normalize(),
    sunPos: new THREE.Vector3(-22, 16, 22),
    sunColor: 0xa8ccf0,
    sunIntensity: 1.55,
    hemiSky: 0x618cc4,
    hemiGround: 0x243852,
    hemiIntensity: 1.28,
    fillColor: 0x6a95c9,
    fillIntensity: 0.78,
    rimColor: 0xb8d9fb,
    rimIntensity: 0.85,
    skyZenith: 0x0a1c38,
    skyMid: 0x1b3b6b,
    skyHorizon: 0x526a91,
    cloudColor: 0x6b82a8,
    cloudShadow: 0x223454,
    cloudAlpha: 0.48,
    sunGlowColor: 0x876378,
    sunDiscColor: 0xdcebff,
    sunDiscSize: 0.024,
    starAlpha: 0.82,
    deepColor: 0x061424,
    shallowColor: 0x10354a,
    sssColor: 0x246b7c,
    foamColor: 0x8aa6bd,
    fogColor: 0x2d4366,
    fogDensity: 0.0105,
    envIntensity: 0.72,
    exposure: 1.18,
  },
};

const SHARED_SKY_GLSL = /* glsl */ `
  float envHash21(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float envNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = envHash21(i);
    float b = envHash21(i + vec2(1.0, 0.0));
    float c = envHash21(i + vec2(0.0, 1.0));
    float d = envHash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float envFbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * envNoise(p);
      p = rot * p * 2.04 + vec2(11.3, 7.1);
      a *= 0.5;
    }
    return v;
  }

  vec3 evalSkyColor(
    vec3 dir,
    float time,
    vec3 sunDir,
    vec3 zenithCol,
    vec3 midCol,
    vec3 horizonCol,
    vec3 cloudCol,
    vec3 cloudShadowCol,
    float cloudAlpha,
    vec3 sunGlowCol,
    vec3 sunDiscCol,
    float sunDiscSize,
    float starAlpha
  ) {
    float h = max(dir.y, 0.0);
    // Smooth two-band maritime sky gradient
    float tLow = pow(clamp(h * 2.8, 0.0, 1.0), 0.68);
    float tHigh = pow(clamp((h - 0.14) / 0.86, 0.0, 1.0), 0.72);
    vec3 col = mix(horizonCol, midCol, tLow);
    col = mix(col, zenithCol, tHigh);

    // Subtle atmospheric horizon band opposite/around sun azimuth
    float sunDot = max(dot(dir, normalize(sunDir)), 0.0);
    float mie = pow(sunDot, 6.0) * 0.28 + pow(sunDot, 42.0) * 0.36;
    float horizonBoost = exp(-h * 4.2);
    col += sunGlowCol * mie * (0.45 + 0.55 * horizonBoost);

    // Crisp sun / moon disc
    float disc = 1.0 - smoothstep(sunDiscSize * 0.65, sunDiscSize, acos(clamp(sunDot, -1.0, 1.0)));
    col = mix(col, sunDiscCol * 1.45, disc * (0.85 + 0.15 * horizonBoost));

    // Faint drifting high-altitude stars at blue hour
    if (starAlpha > 0.01 && h > 0.06) {
      vec2 sg = dir.xz / (h + 0.15) * 95.0;
      float sr = envHash21(floor(sg));
      float twinkle = 0.75 + 0.25 * sin(time * 2.1 + sr * 85.0);
      vec2 cell = fract(sg) - 0.5;
      float star = smoothstep(0.16, 0.01, length(cell)) * step(0.992, sr) * twinkle;
      col += vec3(0.85, 0.92, 1.0) * star * starAlpha * smoothstep(0.06, 0.32, h);
    }

    // Soft drifting horizon cloud layer (projected onto dome plane)
    if (h > 0.018 && cloudAlpha > 0.001) {
      vec2 cuv = dir.xz / (h + 0.24) * 0.82 + vec2(time * 0.011, -time * 0.005);
      float n1 = envFbm(cuv);
      float n2 = envFbm(cuv * 2.1 - vec2(time * 0.006, 0.0));
      float density = smoothstep(0.43, 0.76, n1 * 0.76 + n2 * 0.24);
      float lit = smoothstep(0.32, 0.82, envFbm(cuv + sunDir.xz * 0.18));
      vec3 cShade = mix(cloudShadowCol, cloudCol, 0.38 + 0.62 * lit);
      cShade += sunGlowCol * pow(sunDot, 5.0) * 0.28;
      float horizonFade = smoothstep(0.018, 0.15, h) * smoothstep(0.96, 0.36, h);
      col = mix(col, cShade, density * horizonFade * cloudAlpha);
    }

    return col;
  }
`;

function buildGradedWaterGeometry(size = 240, segs = 128) {
  const count = (segs + 1) * (segs + 1);
  const pos = new Float32Array(count * 3);
  const indices = [];

  let p = 0;
  for (let iz = 0; iz <= segs; iz++) {
    const nz = (iz / segs) * 2 - 1;
    // Denser near the harbor center for crisp swells, wide stretch toward horizon
    const z = Math.sign(nz) * (Math.abs(nz) * 22 + Math.pow(Math.abs(nz), 2.8) * (size - 22));
    for (let ix = 0; ix <= segs; ix++) {
      const nx = (ix / segs) * 2 - 1;
      const x = Math.sign(nx) * (Math.abs(nx) * 26 + Math.pow(Math.abs(nx), 2.8) * (size - 26));
      pos[p++] = x;
      pos[p++] = 0;
      pos[p++] = z;
    }
  }

  for (let iz = 0; iz < segs; iz++) {
    for (let ix = 0; ix < segs; ix++) {
      const a = iz * (segs + 1) + ix;
      const b = a + 1;
      const c = a + (segs + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(indices);
  geo.computeBoundingSphere();
  return geo;
}

const WAVE_SPECS = [
  [0.86, 0.51, 0.14, 13.5, 0.065],
  [0.54, -0.84, 0.12, 8.8, 0.044],
  [-0.42, 0.91, 0.10, 5.4, 0.028],
  [0.92, -0.39, 0.09, 3.3, 0.017],
  [-0.76, -0.65, 0.08, 2.0, 0.010],
  [0.24, 0.97, 0.06, 1.25, 0.006],
];

/**
 * Fast custom GLSL harbor water — zero planar reflection pass by default.
 * Uses analytical Gerstner wave normals + procedural rotated capillary ripples
 * + sky-matched Fresnel reflection + Beer-Lambert teal tint + optional quay/vessel contact foam.
 */
export function createHarborWater(opts = {}) {
  const mood = LIGHTING_MOODS[opts.mood] || LIGHTING_MOODS.day;
  const size = opts.size ?? 260;
  const segs = opts.segments ?? 64;

  const waveVecs = WAVE_SPECS.map(([dx, dz, steep, wl]) => {
    const l = Math.hypot(dx, dz);
    return new THREE.Vector4(dx / l, dz / l, steep, wl);
  });
  const waveAmps = WAVE_SPECS.map((w) => w[4]);

  const uniforms = {
    uTime: { value: 0 },
    uChop: { value: opts.chop ?? 1.0 },
    uQuality: { value: opts.quality === 'low' ? 0.0 : opts.quality === 'balanced' ? 0.5 : 1.0 },
    uQuayZ: { value: opts.quayZ ?? -1.25 },
    uUseQuayFoam: { value: opts.quayFoam === false ? 0.0 : 1.0 },
    uUseVesselFoam: { value: opts.vesselFoam ? 1.0 : 0.0 },
    uVesselCenter: { value: new THREE.Vector2(0, opts.vesselZ ?? 2.8) },
    uVesselHeading: { value: 0 },
    uVesselSize: { value: new THREE.Vector2(opts.vesselHalfLength ?? 5.4, opts.vesselHalfBeam ?? 0.95) },
    uVesselSpeed: { value: opts.vesselSpeed ?? 0.2 },
    uWaves: { value: waveVecs },
    uAmps: { value: waveAmps },
    uSunDir: { value: mood.sunDir.clone() },
    uSkyZenith: { value: new THREE.Color(mood.skyZenith) },
    uSkyMid: { value: new THREE.Color(mood.skyMid) },
    uSkyHorizon: { value: new THREE.Color(mood.skyHorizon) },
    uCloudColor: { value: new THREE.Color(mood.cloudColor) },
    uCloudShadow: { value: new THREE.Color(mood.cloudShadow) },
    uCloudAlpha: { value: mood.cloudAlpha },
    uSunGlowColor: { value: new THREE.Color(mood.sunGlowColor) },
    uSunDiscColor: { value: new THREE.Color(mood.sunDiscColor) },
    uSunDiscSize: { value: mood.sunDiscSize },
    uStarAlpha: { value: mood.starAlpha },
    uDeepColor: { value: new THREE.Color(mood.deepColor) },
    uShallowColor: { value: new THREE.Color(mood.shallowColor) },
    uSssColor: { value: new THREE.Color(mood.sssColor) },
    uFoamColor: { value: new THREE.Color(mood.foamColor) },
    uFogColor: { value: new THREE.Color(mood.fogColor) },
    uFogDensity: { value: mood.fogDensity },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uChop;
      uniform float uQuayZ;
      uniform float uUseQuayFoam;
      uniform vec4 uWaves[6];
      uniform float uAmps[6];

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec3 vTangentX;
      varying vec3 vTangentZ;
      varying float vWaveHeight;

      void main() {
        vec4 baseW = modelMatrix * vec4(position, 1.0);
        // Calm harbor swell near quay wall when quay foam is active
        float shelter = mix(1.0, smoothstep(uQuayZ - 0.5, uQuayZ + 5.2, baseW.z), uUseQuayFoam);
        vec3 disp = vec3(0.0);
        vec3 tx = vec3(1.0, 0.0, 0.0);
        vec3 tz = vec3(0.0, 0.0, 1.0);

        for (int i = 0; i < 6; i++) {
          vec4 w = uWaves[i];
          float k = 6.2831853 / w.w;
          float c = sqrt(9.81 / k);
          float a = uAmps[i] * uChop * shelter;
          float q = w.z / max(k * a * 6.0, 0.0001);
          vec2 d = w.xy;
          float phase = k * dot(d, baseW.xz) - k * c * uTime;
          float s = sin(phase);
          float co = cos(phase);

          disp.x += q * a * d.x * co;
          disp.y += a * s;
          disp.z += q * a * d.y * co;

          float wa = k * a;
          tx += vec3(-q * wa * d.x * d.x * s, wa * d.x * co, -q * wa * d.x * d.y * s);
          tz += vec3(-q * wa * d.x * d.y * s, wa * d.y * co, -q * wa * d.y * d.y * s);
        }

        vec3 wp = baseW.xyz + disp;
        vWorldPos = wp;
        vTangentX = normalize(tx);
        vTangentZ = normalize(tz);
        vNormal = normalize(cross(vTangentZ, vTangentX));
        vWaveHeight = disp.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec3 vTangentX;
      varying vec3 vTangentZ;
      varying float vWaveHeight;

      uniform float uTime;
      uniform float uQuality;
      uniform float uQuayZ;
      uniform float uUseQuayFoam;
      uniform float uUseVesselFoam;
      uniform vec2 uVesselCenter;
      uniform float uVesselHeading;
      uniform vec2 uVesselSize;
      uniform float uVesselSpeed;

      uniform vec3 uSunDir;
      uniform vec3 uSkyZenith;
      uniform vec3 uSkyMid;
      uniform vec3 uSkyHorizon;
      uniform vec3 uCloudColor;
      uniform vec3 uCloudShadow;
      uniform float uCloudAlpha;
      uniform vec3 uSunGlowColor;
      uniform vec3 uSunDiscColor;
      uniform float uSunDiscSize;
      uniform float uStarAlpha;

      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSssColor;
      uniform vec3 uFoamColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;

      ${SHARED_SKY_GLSL}

      // Cheap analytical 2-3 octave procedural ripple height scaled by quality tier
      float rippleHeight(vec2 p, float t) {
        mat2 r1 = mat2(0.87, 0.49, -0.49, 0.87);
        mat2 r2 = mat2(0.76, -0.65, 0.65, 0.76);
        float a = envNoise((r1 * p) * 0.85 + vec2(t * 0.22, -t * 0.14));
        float b = envNoise((r2 * p) * 1.95 + vec2(-t * 0.34, t * 0.26));
        if (uQuality < 0.25) return a * 0.62 + b * 0.38;
        float c = envNoise((r1 * p) * 4.20 + vec2(t * 0.46, t * 0.31));
        return a * 0.50 + b * 0.34 + c * 0.16;
      }

      void main() {
        vec3 toCam = cameraPosition - vWorldPos;
        float dist = length(toCam);
        vec3 V = toCam / max(dist, 0.0001);

        // Smooth distance attenuation prevents moire shimmering on distant water
        float atten = 1.0 / (1.0 + dist * 0.045);
        float eps = 0.065;
        float h0 = rippleHeight(vWorldPos.xz, uTime);
        float hx = rippleHeight(vWorldPos.xz + vec2(eps, 0.0), uTime);
        float hz = rippleHeight(vWorldPos.xz + vec2(0.0, eps), uTime);
        vec3 capN = normalize(vec3((h0 - hx) * 1.55 * atten, 1.0, (h0 - hz) * 1.55 * atten));

        vec3 N = normalize(
          vTangentX * capN.x +
          vNormal   * capN.y +
          vTangentZ * capN.z
        );
        if (N.y < 0.0) N.y = -N.y;

        float NoV = max(dot(N, V), 0.0);
        float fresnel = 0.03 + 0.97 * pow(1.0 - NoV, 4.6);

        vec3 R = reflect(-V, N);
        R.y = max(R.y, 0.005);
        vec3 skyRefl = evalSkyColor(
          normalize(R),
          uTime,
          uSunDir,
          uSkyZenith,
          uSkyMid,
          uSkyHorizon,
          uCloudColor,
          uCloudShadow,
          uCloudAlpha,
          uSunGlowColor,
          uSunDiscColor,
          uSunDiscSize,
          uStarAlpha
        );

        // Crisp sunlit water glints & sparkles across wavelets (zero extra draw calls!)
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(L + V);
        float specBase = max(dot(N, H), 0.0);
        float sunSpec = pow(specBase, 420.0) * 1.9 + pow(specBase, 48.0) * 0.14;
        if (uQuality > 0.25) {
          float glintNoise = envNoise(vWorldPos.xz * 7.5 + vec2(uTime * 1.35, -uTime * 0.92));
          float glint = smoothstep(0.76, 0.96, glintNoise) * pow(specBase, 24.0) * atten * (0.45 + 0.55 * uQuality);
          sunSpec += glint * 1.35;
        }
        skyRefl += uSunDiscColor * sunSpec;

        // Beer-Lambert shallow teal -> deep maritime slate absorption
        float shoreBlend = uUseQuayFoam > 0.5 ? smoothstep(uQuayZ, uQuayZ + 12.0, vWorldPos.z) : 0.72;
        vec3 waterBody = mix(uShallowColor, uDeepColor, shoreBlend);

        // Subsurface scatter along backlit wave crests
        float sss = pow(max(0.0, dot(V, normalize(-L + N * 0.45))), 3.0)
                  * smoothstep(-0.02, 0.08, vWaveHeight);
        waterBody += uSssColor * sss * 0.52;

        // Contact AO darkening right against the quay wall
        float quayAO = uUseQuayFoam > 0.5 ? mix(0.58, 1.0, smoothstep(uQuayZ - 0.1, uQuayZ + 1.4, vWorldPos.z)) : 1.0;
        waterBody *= quayAO;

        vec3 col = mix(waterBody, skyRefl, clamp(0.14 + fresnel * 0.80, 0.0, 0.94));

        // Subtle animated foam band near quay wall & vessel hull
        float froth = smoothstep(0.32, 0.78, h0 * 0.65 + envNoise(vWorldPos.xz * 3.1 + uTime * 0.35) * 0.35);
        float foam = 0.0;

        if (uUseQuayFoam > 0.5) {
          float qDist = abs(vWorldPos.z - uQuayZ);
          float qBand = (1.0 - smoothstep(0.02, 0.52, qDist)) * (0.30 + 0.70 * froth);
          foam = max(foam, qBand * 0.42);
        }

        if (uUseVesselFoam > 0.5) {
          float ch = cos(uVesselHeading);
          float sh = sin(uVesselHeading);
          vec2 rel = vWorldPos.xz - uVesselCenter;
          vec2 local = mat2(ch, sh, -sh, ch) * rel;
          float u = clamp((local.x + uVesselSize.x) / (2.0 * uVesselSize.x), 0.0, 1.0);
          float wBeam = uVesselSize.y * (u > 0.68 ? pow(max(0.0, cos(1.5708 * (u - 0.68) / 0.32)), 0.72) : (u < 0.2 ? 0.58 + 0.42 * sin(1.5708 * u / 0.2) : 1.0));
          float hullEdge = abs(abs(local.y) - wBeam);
          float along = step(-uVesselSize.x - 0.4, local.x) * step(local.x, uVesselSize.x + 0.4);
          float collar = (1.0 - smoothstep(0.02, 0.24, hullEdge)) * along * (0.35 + 0.65 * froth);
          float sternDist = max(0.0, -uVesselSize.x - local.x);
          float wash = (1.0 - smoothstep(0.15, 0.6 + sternDist * 0.28, abs(local.y))) * exp(-sternDist * 0.22) * smoothstep(0.0, 0.4, sternDist);
          foam = max(foam, collar * 0.55 + wash * uVesselSpeed * 0.78 * froth);

          // Soft ambient occlusion under the hull overhang
          float hullMask = max(abs(local.x) - uVesselSize.x, abs(local.y) - wBeam);
          col *= mix(0.55, 1.0, smoothstep(-0.1, 0.65, hullMask));
        }

        col = mix(col, uFoamColor, clamp(foam, 0.0, 0.85));

        // Exponential distance fog matching scene.fog
        float fogAmt = 1.0 - exp(-dist * dist * uFogDensity * uFogDensity);
        col = mix(col, uFogColor, clamp(fogAmt, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const geometry = buildGradedWaterGeometry(size, segs);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'HarborWaterV2';
  mesh.frustumCulled = false;
  mesh.renderOrder = 0;

  let elapsed = 0;
  function update(t, dt, updateOpts) {
    const speed = updateOpts?.speed ?? 1;
    const playing = updateOpts?.playing !== false;
    if (typeof t === 'number') {
      elapsed = t * (playing ? 1 : 0) + (playing ? 0 : elapsed);
      // Direct deterministic clock when t is provided (great for scrubbing)
      if (playing) uniforms.uTime.value = t;
    } else if (playing && dt) {
      elapsed += dt * speed;
      uniforms.uTime.value = elapsed;
    }
    if (updateOpts?.chop !== undefined) uniforms.uChop.value = updateOpts.chop;
    if (updateOpts?.vesselSpeed !== undefined) uniforms.uVesselSpeed.value = updateOpts.vesselSpeed;
  }

  function setMood(moodId) {
    const m = LIGHTING_MOODS[moodId] || LIGHTING_MOODS.day;
    uniforms.uSunDir.value.copy(m.sunDir);
    uniforms.uSkyZenith.value.setHex(m.skyZenith);
    uniforms.uSkyMid.value.setHex(m.skyMid);
    uniforms.uSkyHorizon.value.setHex(m.skyHorizon);
    uniforms.uCloudColor.value.setHex(m.cloudColor);
    uniforms.uCloudShadow.value.setHex(m.cloudShadow);
    uniforms.uCloudAlpha.value = m.cloudAlpha;
    uniforms.uSunGlowColor.value.setHex(m.sunGlowColor);
    uniforms.uSunDiscColor.value.setHex(m.sunDiscColor);
    uniforms.uSunDiscSize.value = m.sunDiscSize;
    uniforms.uStarAlpha.value = m.starAlpha;
    uniforms.uDeepColor.value.setHex(m.deepColor);
    uniforms.uShallowColor.value.setHex(m.shallowColor);
    uniforms.uSssColor.value.setHex(m.sssColor);
    uniforms.uFoamColor.value.setHex(m.foamColor);
    uniforms.uFogColor.value.setHex(m.fogColor);
    uniforms.uFogDensity.value = m.fogDensity;
  }

  function setQuality(level = 'high') {
    uniforms.uQuality.value = level === 'low' ? 0.0 : level === 'balanced' ? 0.5 : 1.0;
  }

  return { mesh, uniforms, update, setMood, setQuality, dispose: () => { geometry.dispose(); material.dispose(); } };
}

/**
 * Smooth procedural atmospheric sky dome supporting 'day' | 'golden' | 'blue' moods
 * with sun/moon disc, horizon glow, drifting clouds, and subtle blue-hour stars.
 */
export function createSkyDome(opts = {}) {
  const mood = LIGHTING_MOODS[opts.mood] || LIGHTING_MOODS.day;
  const radius = opts.radius ?? 220;

  const uniforms = {
    uTime: { value: 0 },
    uSunDir: { value: mood.sunDir.clone() },
    uSkyZenith: { value: new THREE.Color(mood.skyZenith) },
    uSkyMid: { value: new THREE.Color(mood.skyMid) },
    uSkyHorizon: { value: new THREE.Color(mood.skyHorizon) },
    uCloudColor: { value: new THREE.Color(mood.cloudColor) },
    uCloudShadow: { value: new THREE.Color(mood.cloudShadow) },
    uCloudAlpha: { value: mood.cloudAlpha },
    uSunGlowColor: { value: new THREE.Color(mood.sunGlowColor) },
    uSunDiscColor: { value: new THREE.Color(mood.sunDiscColor) },
    uSunDiscSize: { value: mood.sunDiscSize },
    uStarAlpha: { value: mood.starAlpha },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSkyZenith;
      uniform vec3 uSkyMid;
      uniform vec3 uSkyHorizon;
      uniform vec3 uCloudColor;
      uniform vec3 uCloudShadow;
      uniform float uCloudAlpha;
      uniform vec3 uSunGlowColor;
      uniform vec3 uSunDiscColor;
      uniform float uSunDiscSize;
      uniform float uStarAlpha;

      ${SHARED_SKY_GLSL}

      void main() {
        vec3 dir = normalize(vDir);
        vec3 col = evalSkyColor(
          dir,
          uTime,
          uSunDir,
          uSkyZenith,
          uSkyMid,
          uSkyHorizon,
          uCloudColor,
          uCloudShadow,
          uCloudAlpha,
          uSunGlowColor,
          uSunDiscColor,
          uSunDiscSize,
          uStarAlpha
        );
        // Smooth blend below horizon to match distant ocean haze
        float below = smoothstep(0.0, -0.14, dir.y);
        col = mix(col, uSkyHorizon * 0.65, below);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const geometry = new THREE.SphereGeometry(radius, 36, 20);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'SkyDomeV2';
  mesh.renderOrder = -50;
  mesh.frustumCulled = false;

  function update(t, _dt, updateOpts) {
    if (updateOpts?.playing !== false && typeof t === 'number') {
      uniforms.uTime.value = t;
    }
    if (updateOpts?.timeOfDay && LIGHTING_MOODS[updateOpts.timeOfDay]) {
      // Lightweight guard: caller typically uses applyLightingMood when mood changes
    }
  }

  function setMood(moodId) {
    const m = LIGHTING_MOODS[moodId] || LIGHTING_MOODS.day;
    uniforms.uSunDir.value.copy(m.sunDir);
    uniforms.uSkyZenith.value.setHex(m.skyZenith);
    uniforms.uSkyMid.value.setHex(m.skyMid);
    uniforms.uSkyHorizon.value.setHex(m.skyHorizon);
    uniforms.uCloudColor.value.setHex(m.cloudColor);
    uniforms.uCloudShadow.value.setHex(m.cloudShadow);
    uniforms.uCloudAlpha.value = m.cloudAlpha;
    uniforms.uSunGlowColor.value.setHex(m.sunGlowColor);
    uniforms.uSunDiscColor.value.setHex(m.sunDiscColor);
    uniforms.uSunDiscSize.value = m.sunDiscSize;
    uniforms.uStarAlpha.value = m.starAlpha;
  }

  return { mesh, uniforms, update, setMood, dispose: () => { geometry.dispose(); material.dispose(); } };
}

/**
 * Apply a consistent maritime lighting preset across scene, lights, water, sky, and optional renderer.
 * Works cleanly with partial light rigs (`{ hemi, key, fill, rim }`).
 */
export function applyLightingMood(scene, lights, water, sky, mood = 'day', renderer) {
  const m = LIGHTING_MOODS[mood] || LIGHTING_MOODS.day;

  if (scene) {
    if (scene.fog && scene.fog.isFogExp2) {
      scene.fog.color.setHex(m.fogColor);
      scene.fog.density = m.fogDensity;
    } else if (scene.fog && scene.fog.isFog) {
      scene.fog.color.setHex(m.fogColor);
    } else {
      scene.fog = new THREE.FogExp2(m.fogColor, m.fogDensity);
    }
    if (!scene.background || !scene.background.isColor) {
      scene.background = new THREE.Color(m.fogColor);
    } else {
      scene.background.setHex(m.fogColor);
    }
    if ('environmentIntensity' in scene) {
      scene.environmentIntensity = m.envIntensity;
    }
  }

  if (lights) {
    const hemi = lights.hemi || lights.hemiLight;
    const key = lights.key || lights.keyLight || lights.sun;
    const fill = lights.fill || lights.fillLight;
    const rim = lights.rim || lights.rimLight;

    if (hemi) {
      hemi.color.setHex(m.hemiSky);
      hemi.groundColor.setHex(m.hemiGround);
      hemi.intensity = m.hemiIntensity;
    }
    if (key) {
      key.color.setHex(m.sunColor);
      key.intensity = m.sunIntensity;
      key.position.copy(m.sunPos);
    }
    if (fill) {
      fill.color.setHex(m.fillColor);
      fill.intensity = m.fillIntensity;
    }
    if (rim) {
      rim.color.setHex(m.rimColor);
      rim.intensity = m.rimIntensity;
    }
  }

  if (water && typeof water.setMood === 'function') {
    water.setMood(m.id);
  }
  if (sky && typeof sky.setMood === 'function') {
    sky.setMood(m.id);
  }
  if (renderer && 'toneMappingExposure' in renderer) {
    renderer.toneMappingExposure = m.exposure;
  }

  return m;
}
