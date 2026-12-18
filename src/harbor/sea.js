import { wakeProfile } from './wake.js';
import * as T from 'three';
import { coastalSky } from './sky.js';

const WAVES = [
  [ 0.88,  0.47, 0.16, 15.0, 0.11],
  [ 0.62, -0.78, 0.14,  9.6, 0.072],
  [-0.45,  0.89, 0.11,  6.2, 0.045],
  [ 0.94, -0.34, 0.10,  4.0, 0.030],
  [-0.78, -0.62, 0.08,  2.5, 0.017],
  [ 0.25,  0.97, 0.07,  1.5, 0.010],
  [-0.92,  0.39, 0.06,  0.9, 0.006],
  [ 0.52, -0.85, 0.05,  0.55, 0.004],
];

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

export function sampleGerstnerHeight(x, z, time, chop = 1.0) {
  const shelter = smoothstep(-1.4, 3.8, z);
  let y = 0;
  for (let i = 0; i < 4; i++) {
    const [dx, dz, , wl, amp] = WAVES[i];
    const k = (Math.PI * 2) / wl;
    const c = Math.sqrt(9.81 / k);
    const phase = k * (dx * x + dz * z) - k * c * time;
    y += amp * chop * shelter * Math.sin(phase);
  }
  return y;
}

function createGradedOceanGeometry(seg = 128) {
  const count = (seg + 1) * (seg + 1);
  const pos = new Float32Array(count * 3);
  const idx = [];

  let p = 0;
  for (let iz = 0; iz <= seg; iz++) {
    const nz = (iz / seg) * 2 - 1;
    const z = nz * 16 + Math.sign(nz) * Math.pow(Math.abs(nz), 3.1) * 90 + 10 + 280 * nz**13;
    for (let ix = 0; ix <= seg; ix++) {
      const nx = (ix / seg) * 2 - 1;
      const x = nx * 18 + Math.sign(nx) * Math.pow(Math.abs(nx), 3.1) * 95 + 280 * nx**13;
      pos[p++] = x;
      pos[p++] = 0;
      pos[p++] = z;
    }
  }

  for (let iz = 0; iz < seg; iz++) {
    for (let ix = 0; ix < seg; ix++) {
      const a = iz * (seg + 1) + ix;
      const b = a + 1;
      const c = a + (seg + 1);
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  return geo;
}

export function createOceanSystem(capillaryNormalMap, initialSkyTex) {
  const waveVecs = WAVES.map(([dx, dz, steep, wl]) => {
    const l = Math.hypot(dx, dz);
    return new T.Vector4(dx / l, dz / l, steep, wl);
  });
  const waveAmps = WAVES.map((w) => w[4]);

  const reflTarget = new T.WebGLRenderTarget(512, 320, {
    type: T.HalfFloatType,
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
    depthBuffer: true,
  });

  const uniforms = {
    uTime: { value: 0 },
    uChop: { value: 1.0 },
    uSpeed: { value: 1.0 },
    uVesselCenter: { value: new T.Vector2(0, 14) },
    uVesselHeading: { value: 0 },
    uPilot: { value: new T.Vector2() },
    uWaves: { value: waveVecs },
    uAmps: { value: waveAmps },
    uCapillaryMap: { value: capillaryNormalMap },
    uSkyEquirect: { value: initialSkyTex },
    uDusk: { value:1 },
    uSkyIntensity: { value: 0.9 },
    uPlanarRefl: { value: reflTarget.texture },
    uUsePlanar: { value: 0.0 },
    uReflectionViewProjection: { value: new T.Matrix4() },
    uSunDir: { value: new T.Vector3(-0.5, 0.35, -0.75).normalize() },
    uSunColor: { value: new T.Color(0xf4f7fb) },
    uFogColor: { value: new T.Color(0xa2b6d4) },
    uFogDensity: { value: 0.024 },
    uDeepColor: { value: new T.Color(0x082129) },
    uShallowColor: { value: new T.Color(0x165256) },
    uSssColor: { value: new T.Color(0x398f88) },
  };

  const mat = new T.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uChop;
      uniform float uSpeed, uVesselHeading;
      uniform vec2 uVesselCenter, uPilot;
      ${wakeProfile}
      uniform mat4 uReflectionViewProjection;
      uniform vec4 uWaves[8];
      uniform float uAmps[8];

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec3 vTangentX;
      varying vec3 vTangentZ;
      varying float vWaveHeight;
      varying vec4 vReflCoord;

      void main() {
        vec4 baseWorld = modelMatrix * vec4(position, 1.0);
        float shelter = smoothstep(-1.4, 3.8, baseWorld.z);

        vec3 disp = vec3(0.0);
        vec3 tx = vec3(1.0, 0.0, 0.0);
        vec3 tz = vec3(0.0, 0.0, 1.0);

        for (int i = 0; i < 8; i++) {
          vec4 w = uWaves[i];
          float k = 6.2831853 / w.w;
          float c = sqrt(9.81 / k);
          float a = uAmps[i] * uChop * shelter;
          float q = w.z / max(k * a * 8.0, 0.0001);
          vec2 d = w.xy;
          float phase = k * dot(d, baseWorld.xz) - k * c * uTime;
          float s = sin(phase);
          float co = cos(phase);

          disp.x += q * a * d.x * co;
          disp.y += a * s;
          disp.z += q * a * d.y * co;

          float wa = k * a;
          tx += vec3(-q * wa * d.x * d.x * s, wa * d.x * co, -q * wa * d.x * d.y * s);
          tz += vec3(-q * wa * d.x * d.y * s, wa * d.y * co, -q * wa * d.y * d.y * s);
        }

        vec3 displaced = baseWorld.xyz + disp;
        float cs = cos(uVesselHeading), sn = sin(uVesselHeading);
        mat2 localFrame = mat2(cs, sn, -sn, cs);
        vec3 pressure = .108 * pressureWave(localFrame*(displaced.xz-uVesselCenter), 5.36, .20, .29, .13)
                      + .044 * pressureWave(localFrame*(displaced.xz-uPilot), 1.10, .144, .265, .42);
        pressure *= uSpeed * uSpeed;
        vec2 slope = transpose(localFrame) * pressure.yz;
        displaced.y += pressure.x;
        tx.y += dot(slope, tx.xz);
        tz.y += dot(slope, tz.xz);
        vWorldPos = displaced;
        vTangentX = normalize(tx);
        vTangentZ = normalize(tz);
        vNormal = normalize(cross(vTangentZ, vTangentX));
        vWaveHeight = disp.y;

        vec4 clipPos = projectionMatrix * viewMatrix * vec4(displaced, 1.0);
        vReflCoord = uReflectionViewProjection * vec4(displaced.x, 0.0, displaced.z, 1.0);
        gl_Position = clipPos;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec3 vTangentX;
      varying vec3 vTangentZ;
      varying float vWaveHeight;
      varying vec4 vReflCoord;

      uniform float uTime;
      uniform vec2 uPilot;
      uniform float uSpeed;
      uniform vec2 uVesselCenter;
      uniform float uVesselHeading;
      uniform sampler2D uCapillaryMap;
      uniform sampler2D uSkyEquirect;
      uniform float uSkyIntensity, uDusk;
      uniform sampler2D uPlanarRefl;
      uniform float uUsePlanar;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSssColor;

      float hash(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      // Hull half-beam envelope matching 10.8u sleek vessel
      float hullWidth(float dx) {
        float u = clamp((dx + 5.4) / 10.8, 0.0, 1.0);
        if (u < 0.22) return 0.93 * (0.48 + 0.52 * sin(1.5708 * u / 0.22));
        if (u <= 0.68) return 0.93;
        return 0.93 * pow(max(0.0, cos(1.5708 * (u - 0.68) / 0.32)), 0.72);
      }

      ${coastalSky}

      void main() {
        vec3 toCam = cameraPosition - vWorldPos;
        float dist = length(toCam);
        vec3 V = toCam / max(dist, 0.001);

        // Multi-directional rotated capillary micro-ripples
        float capAtten = mix(0.52,1.0,smoothstep(-1.1,5.5,vWorldPos.z)) / (1.0 + dist * 0.037);
        mat2 rot1 = mat2(0.92, 0.39, -0.39, 0.92);
        mat2 rot2 = mat2(0.79, -0.61, 0.61, 0.79);
        vec2 uv1 = (rot1 * vWorldPos.xz) * 0.22 + vec2(uTime * 0.024, -uTime * 0.018);
        vec2 uv2 = (rot2 * vWorldPos.xz) * 0.54 + vec2(-uTime * 0.032, uTime * 0.021);
        vec3 n1 = texture2D(uCapillaryMap, uv1).xyz * 2.0 - 1.0;
        vec3 n2 = texture2D(uCapillaryMap, uv2).xyz * 2.0 - 1.0;
        vec3 capN = normalize(vec3((n1.xy + n2.xy) * 0.32 * capAtten, 1.0));

        mat3 tbn = mat3(normalize(vTangentX), normalize(vTangentZ), normalize(vNormal));
        vec3 N = normalize(tbn * capN);
        if (N.y < 0.0) N.y = -N.y;

        float NoV = max(dot(N, V), 0.0);
        float fresnel = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);

        // Reflect real coastal HDRI sky + local planar reflection
        vec3 R = reflect(-V, N);
        R.y = abs(R.y);
        vec3 skyRefl = skyRadiance(R, uSkyEquirect, uDusk, uFogColor, uSkyIntensity);
        vec3 keyDir = normalize(mix(uSunDir, dawnSun, uDusk));
        float sunRefl = max(0.0, dot(R, keyDir));
        skyRefl += mix(uSunColor, vec3(1.0, 0.60, 0.30), uDusk) * pow(sunRefl, 850.0) * 2.8;

        if (uUsePlanar > 0.001) {
          vec2 uv = 0.5 + 0.5 * vReflCoord.xy / vReflCoord.w;
          vec2 uvDistorted = uv + N.xz * vec2(0.027, 0.047) / (1.0 + dist * 0.013);
          vec4 local = texture2D(uPlanarRefl, uvDistorted);
          vec2 edgeFade = smoothstep(vec2(0.), vec2(0.035), min(uvDistorted, 1.0 - uvDistorted));
          vec2 shipSpace = vWorldPos.xz - uVesselCenter;
          float ch = cos(uVesselHeading), sh = sin(uVesselHeading);
          vec2 localSpace = mat2(ch, sh, -sh, ch) * shipSpace;
          float distanceFromHull = length(localSpace);
          float waterClarity = mix(.18, .74, 1.0 - smoothstep(4.0, 8.0, distanceFromHull));
          float coverage = edgeFade.x * edgeFade.y * uUsePlanar * waterClarity;
          skyRefl = skyRefl * (1.0 - local.a * coverage) + local.rgb * coverage;
        }

        // Beer-Lambert depth absorption + crest subsurface scatter
        float depth = mix(1.6, 16.0, smoothstep(-1.4, 5.0, vWorldPos.z));
        vec3 transmit = exp(-vec3(0.46, 0.16, 0.09) * depth);
        vec3 bodyCol = mix(uDeepColor, uShallowColor, transmit.g);

        float sss = pow(max(0.0, dot(V, normalize(-uSunDir + N * 0.4))), 3.0)
                  * smoothstep(-0.02, 0.16, vWaveHeight);
        bodyCol += uSssColor * sss * 0.55;

        bodyCol *= mix(vec3(1.0), vec3(0.42, 0.66, 0.94), uDusk);
        vec3 col = mix(bodyCol, skyRefl, clamp(0.11 + fresnel * 0.89, 0.0, 0.97));

        // Work in ship space so both bow shoulders and the screw wash follow the turn.
        float cH = cos(uVesselHeading);
        float sH = sin(uVesselHeading);
        vec2 rel = vWorldPos.xz - uVesselCenter;
        vec2 d = mat2(cH, sH, -sH, cH) * rel;

        float wBeam = hullWidth(d.x);
        float edge = abs(d.y);
        float hullDist = max(abs(d.x) - 5.45, edge - wBeam);
        col *= 0.48 + 0.52 * smoothstep(-0.14, 0.65, hullDist);

        vec2 flow = vec2(d.x + uTime * 0.84, d.y);
        float eddy = noise(flow * vec2(1.7, 3.6));
        float broken = noise(flow * vec2(8.0, 13.0) + eddy * 1.8);
        float bubbles = noise(flow * vec2(22.0, 36.0) + broken);
        float froth = smoothstep(0.26, 0.79, eddy * 0.32 + broken * 0.43 + bubbles * 0.25);
        float aft = max(0.0, 5.36 - d.x);
        float collar = (1.0 - smoothstep(0.02, 0.20, abs(edge - wBeam)))
                     * smoothstep(-5.55, -4.72, d.x) * (1.0 - smoothstep(5.25, 5.54, d.x));
        float apex = 0.20 + 0.29 * aft;
        float armDist = edge - apex + (eddy - 0.5) * 0.15;
        float bowWave = exp(-abs(armDist) / (0.065 + aft * 0.034))
                      * smoothstep(0.06, 1.2, aft) * exp(-aft * 0.12);
        float waveTrain = 0.5 + 0.5 * cos(armDist * 19.0 - aft * 0.67 + eddy * 1.3);
        float troughs = pow(waveTrain, 5.0) * exp(-abs(armDist + 0.24) * 2.8) * exp(-aft * 0.19);
        float stern = max(0.0, -5.1 - d.x);
        float propWash = (1.0 - smoothstep(0.10, 0.48 + stern * 0.15, edge + (eddy - 0.5) * 0.38))
                       * smoothstep(0.0, 0.48, stern) * exp(-stern * 0.19);
        float foam = clamp(collar * 0.60 + bowWave * 0.95 + troughs * 0.26
                         * smoothstep(0.15, 0.9, aft) + propWash * 0.94, 0.0, 1.0);
        foam *= uSpeed * (0.18 + 0.82 * froth);
        // A thin stationary fringe remains along the hull even after berthing.
        float scum=exp(-abs(hullDist-.02-.045*eddy)*26.)*smoothstep(.3,.67,broken);
        foam=max(foam,scum*.42);
        vec2 boat = mat2(cH, sH, -sH, cH) * (vWorldPos.xz - uPilot);
        float trail = max(0.0, 1.10 - boat.x);
        float ridge = abs(abs(boat.y) - min(0.35, trail * 0.46) - trail * 0.18);
        float pilotBow = exp(-ridge / (0.034 + trail * 0.026)) * exp(-trail * .39)
                       * smoothstep(0.0, .35, trail);
        float pilotWash = exp(-abs(boat.y + .08 * (eddy-.5)) / (.16 + trail * .04))
                        * exp(-max(0., trail-2.15) * .44) * smoothstep(2.1, 2.4, trail);
        foam = max(foam,(pilotBow + pilotWash) * (.18 + .82*froth) * uSpeed);
        col *= mix(.68,1.,smoothstep(.08,.56,length(boat * vec2(.32,1.))));
        // Aerated water persists below the white crests of both wakes.
        float churn = max(propWash, pilotWash) + .45*bowWave;
        float lace = noise(flow * vec2(48., 83.) + 3.1*bubbles);
        col = mix(col, vec3(.07,.28,.26), clamp(churn*uSpeed*(.13+.34*broken),0.,.55));
        foam *= mix(.56,1.24,smoothstep(.18,.78,lace));
        vec3 foamCol = mix(vec3(0.40, 0.55, 0.66), vec3(0.85, 0.90, 0.92), bubbles);
        col = mix(col, foamCol, clamp(foam * (1.0 - 0.30 * uDusk), 0.0, 0.91));

        float fogAmt = 1.0 - exp(-dist * dist * uFogDensity * uFogDensity);
        vec3 haze = mix(uFogColor, vec3(0.21, 0.24, 0.38), uDusk);
        col = mix(col, haze, clamp(fogAmt, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const mesh = new T.Mesh(createGradedOceanGeometry(320), mat);
  mesh.frustumCulled = false;

  // Bow Spray Particles (260 feathered mist sprites around bulbous bow stem)
  const sprayCount = 260;
  const sprayGeo = new T.BufferGeometry();
  const seeds = new Float32Array(sprayCount * 4);
  const dummyPos = new Float32Array(sprayCount * 3);
  for (let i = 0; i < sprayCount; i++) {
    seeds[i * 4 + 0] = Math.random();
    seeds[i * 4 + 1] = (Math.random() - 0.5) * 2.0;
    seeds[i * 4 + 2] = 0.5 + Math.random() * 0.8;
    seeds[i * 4 + 3] = 0.65 + Math.random() * 0.9;
  }
  sprayGeo.setAttribute('position', new T.BufferAttribute(dummyPos, 3));
  sprayGeo.setAttribute('aSeed', new T.BufferAttribute(seeds, 4));

  const sprayUniforms = {
    uTime: { value: 0 },
    uSpeed: { value: 1.0 },
    uVesselCenter: uniforms.uVesselCenter,
    uVesselHeading: uniforms.uVesselHeading,
    uPixelRatio: { value: 1.5 },
    uFogColor: uniforms.uFogColor,
    uFogDensity: uniforms.uFogDensity,
  };

  const sprayMat = new T.ShaderMaterial({
    uniforms: sprayUniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      attribute vec4 aSeed;
      uniform float uTime;
      uniform float uSpeed;
      uniform vec2 uVesselCenter;
      uniform float uVesselHeading;
      uniform float uPixelRatio;
      uniform float uFogDensity;
      varying float vLife;
      varying float vFog;

      void main() {
        float life = fract(uTime * 0.9 + aSeed.x);
        vLife = life;
        float side = aSeed.y >= 0.0 ? 1.0 : -1.0;
        vec3 localEmit = vec3(5.28 - abs(aSeed.y) * 0.35, 0.06, side * 0.14);
        vec3 vel = vec3(
          -0.95 * aSeed.z,
          (1.35 + 0.65 * abs(aSeed.y)) * aSeed.z,
          side * (0.72 + 0.78 * abs(aSeed.y)) * aSeed.z
        ) * clamp(uSpeed, 0.05, 1.0);

        float t = life * 0.85;
        vec3 pLocal = localEmit + vel * t + vec3(0.0, -2.7 * t * t, 0.0);

        float c = cos(uVesselHeading);
        float s = sin(uVesselHeading);
        vec3 pWorld = vec3(
          uVesselCenter.x + pLocal.x * c + pLocal.z * s,
          pLocal.y,
          uVesselCenter.y - pLocal.x * s + pLocal.z * c
        );

        vec4 mvPos = viewMatrix * vec4(pWorld, 1.0);
        float dist = length(mvPos.xyz);
        vFog = 1.0 - exp(-pow(dist * uFogDensity, 1.45));

        gl_PointSize = (20.0 * aSeed.w * (0.5 + life * 1.4) * uPixelRatio) / max(-mvPos.z, 0.6);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vLife;
      varying float vFog;
      uniform float uSpeed;
      uniform vec3 uFogColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r = length(c);
        if (r > 0.5) discard;
        float edge = smoothstep(0.5, 0.02, r);
        float alpha = edge * edge * sin(vLife * 3.14159) * 0.28 * smoothstep(0.06, 0.45, uSpeed);
        vec3 col = mix(vec3(0.90, 0.94, 0.98), uFogColor, clamp(vFog, 0.0, 1.0));
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const spray = new T.Points(sprayGeo, sprayMat);
  spray.frustumCulled = false;

  const reflCamera = new T.PerspectiveCamera();
  const normal = new T.Vector3(0, 1, 0);
  const look = new T.Vector3();
  const clipPlane = new T.Plane();
  const clip = new T.Vector4();
  const corner = new T.Vector4();
  const clearColor = new T.Color();

  function renderPlanarReflection(renderer, scene, camera) {
    reflCamera.position.copy(camera.position).reflect(normal);
    look.set(0, 0, -1).applyQuaternion(camera.quaternion).reflect(normal).add(reflCamera.position);
    reflCamera.up.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(normal);
    reflCamera.lookAt(look);
    reflCamera.updateMatrixWorld();
    reflCamera.layers.set(1);
    reflCamera.projectionMatrix.copy(camera.projectionMatrix);
    uniforms.uReflectionViewProjection.value.multiplyMatrices(reflCamera.projectionMatrix, reflCamera.matrixWorldInverse);

    // Clip at the waterline. Submerged hull plating must not conceal its reflection.
    clipPlane.set(normal, -0.004).applyMatrix4(reflCamera.matrixWorldInverse);
    clip.set(clipPlane.normal.x, clipPlane.normal.y, clipPlane.normal.z, clipPlane.constant);
    const p = reflCamera.projectionMatrix.elements;
    corner.set((Math.sign(clip.x) + p[8]) / p[0], (Math.sign(clip.y) + p[9]) / p[5], -1, (1 + p[10]) / p[14]);
    clip.multiplyScalar(2 / clip.dot(corner));
    p[2] = clip.x; p[6] = clip.y; p[10] = clip.z + 1; p[14] = clip.w;

    const target = renderer.getRenderTarget();
    const shadowUpdate = renderer.shadowMap.autoUpdate;
    const background = scene.background;
    const alpha = renderer.getClearAlpha();
    renderer.getClearColor(clearColor);
    renderer.shadowMap.autoUpdate = false;
    scene.background = null;
    renderer.setClearColor(0, 0);
    renderer.setRenderTarget(reflTarget);
    renderer.render(scene, reflCamera);
    renderer.setRenderTarget(target);
    renderer.setClearColor(clearColor, alpha);
    scene.background = background;
    renderer.shadowMap.autoUpdate = shadowUpdate;
  }

  function resizeReflection(width, height) {
    const scale = Math.min(0.8, 1728 / Math.max(width, height));
    reflTarget.setSize(Math.max(2, Math.round(width * scale)), Math.max(2, Math.round(height * scale)));
  }

  function dispose() {
    reflTarget.dispose();
    mesh.geometry.dispose();
    mat.dispose();
    sprayGeo.dispose();
    sprayMat.dispose();
  }

  return { mesh, spray, uniforms, sprayUniforms, renderPlanarReflection, resizeReflection, dispose };
}
