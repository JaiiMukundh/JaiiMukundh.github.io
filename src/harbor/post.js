import * as T from 'three';
import { contactShade } from './contactShade.js';

export function createPostPipeline(renderer, width, height) {
  const gl = renderer.getContext();
  const isWebGL2 = renderer.capabilities.isWebGL2;
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const glRenderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : '';
  const isSoftware = /swiftshader|llvmpipe|software/i.test(glRenderer);

  const mainTarget = new T.WebGLRenderTarget(width, height, {
    type: T.HalfFloatType,
    format: T.RGBAFormat,
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
    depthBuffer: true,
    stencilBuffer: false,
    depthTexture: new T.DepthTexture(width, height, T.UnsignedIntType),
    samples: isWebGL2 && !isSoftware ? Math.min(4, renderer.capabilities.maxSamples) : 0,
  });

  const bw = Math.max(64, Math.floor(width * 0.25));
  const bh = Math.max(64, Math.floor(height * 0.25));

  const brightTarget = new T.WebGLRenderTarget(bw, bh, {
    type: T.HalfFloatType,
    format: T.RGBAFormat,
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
    depthBuffer: false,
  });

  const blurTarget = new T.WebGLRenderTarget(bw, bh, {
    type: T.HalfFloatType,
    format: T.RGBAFormat,
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
    depthBuffer: false,
  });

  const triGeo = new T.BufferGeometry();
  triGeo.setAttribute(
    'position',
    new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)
  );

  const postScene = new T.Scene();
  const postCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const brightMat = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tScene: { value: mainTarget.texture },
      uThreshold: { value: 1.15 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform sampler2D tScene;
      uniform float uThreshold;
      void main() {
        vec3 col = texture2D(tScene, vUv).rgb;
        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        float soft = clamp((luma - uThreshold) / max(luma, 0.001), 0.0, 1.0);
        gl_FragColor = vec4(col * soft, 1.0);
      }
    `,
  });

  const blurMat = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tTex: { value: brightTarget.texture },
      uTexel: { value: new T.Vector2(1 / bw, 1 / bh) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform sampler2D tTex;
      uniform vec2 uTexel;
      void main() {
        vec2 o = uTexel * 1.5;
        vec3 sum = texture2D(tTex, vUv).rgb * 0.28;
        sum += texture2D(tTex, vUv + vec2(o.x, o.y)).rgb * 0.18;
        sum += texture2D(tTex, vUv + vec2(-o.x, o.y)).rgb * 0.18;
        sum += texture2D(tTex, vUv + vec2(o.x, -o.y)).rgb * 0.18;
        sum += texture2D(tTex, vUv + vec2(-o.x, -o.y)).rgb * 0.18;
        gl_FragColor = vec4(sum, 1.0);
      }
    `,
  });

  const compositeMat = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tScene: { value: mainTarget.texture },
      tBloom: { value: blurTarget.texture },
      sceneDepth: {value: mainTarget.depthTexture},
      inverseProjection: {value: new T.Matrix4()},
      focalScale: {value: new T.Vector2()},
      shadeContacts: {value: true},
      uBloomStrength: { value: 0.22 },
      uTime: { value: 0 },
      uDofBlur: { value: 0 },
      uTexel: { value: new T.Vector2(1 / width, 1 / height) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform sampler2D tScene;
      uniform sampler2D tBloom;
      uniform float uBloomStrength;
      uniform float uTime;
      uniform float uDofBlur;
      uniform vec2 uTexel;

      ${contactShade}

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      vec3 aces(vec3 x) {
        return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
      }

      void main() {
        vec3 col = texture2D(tScene, vUv).rgb;

        if (uDofBlur > 0.01) {
          float rad = smoothstep(0.25, 0.78, length(vUv - 0.5));
          vec2 off = uTexel * (uDofBlur * rad * 1.8);
          vec3 blurSample = (
            texture2D(tScene, vUv + off).rgb +
            texture2D(tScene, vUv - off).rgb +
            texture2D(tScene, vUv + vec2(off.x, -off.y)).rgb +
            texture2D(tScene, vUv + vec2(-off.x, off.y)).rgb
          ) * 0.25;
          col = mix(col, blurSample, rad * uDofBlur * 0.55);
        }

        if (shadeContacts) col *= contactVisibility(vUv);
        vec3 bloom = texture2D(tBloom, vUv).rgb;
        col += bloom * uBloomStrength;
        // Separate the quay and skyline with a cool marine layer. The sky
        // dome has no depth and the near-field vessel stays clear.
        float range = -surfaceAt(vUv).z;
        float mist = smoothstep(17., 42., range) * (1. - smoothstep(125., 160., range));
        col = mix(col, vec3(.070,.087,.109), mist*.48);
        float luma=dot(col,vec3(.2126,.7152,.0722));
        // Roll off bright paint and retain color in the shaded steel.
        col=mix(vec3(luma),col,.84);
        col += vec3(.002,.006,.005) * (1.-smoothstep(.0,.17,luma));
        col=aces(max(vec3(0.),col*vec3(.80,.83,.78)-.008));

        float vig = 1.0 - smoothstep(.30,.77,length(vUv-.5));
        col *= mix(0.87, 0.96, vig);

        float grain = (hash12(gl_FragCoord.xy + fract(uTime) * 137.0) - 0.5) * 0.005;
        col = clamp(col + grain, 0.0, 1.0);

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });

  const quad = new T.Mesh(triGeo, compositeMat);
  postScene.add(quad);

  function setSize(w, h, tier) {
    // Drop multisampling on slow devices, retaining one shader path so a
    // quality change during the crossing never recompiles the entire port.
    if (tier === 'low' && mainTarget.samples) {
      mainTarget.dispose();
      mainTarget.samples = 0;
    }
    const rw = Math.max(2, Math.floor(w));
    const rh = Math.max(2, Math.floor(h));
    mainTarget.setSize(rw, rh);
    const nbw = Math.max(64, Math.floor(rw * 0.25));
    const nbh = Math.max(64, Math.floor(rh * 0.25));
    brightTarget.setSize(nbw, nbh);
    blurTarget.setSize(nbw, nbh);
    blurMat.uniforms.uTexel.value.set(1 / nbw, 1 / nbh);
    compositeMat.uniforms.uTexel.value.set(1 / rw, 1 / rh);
  }

  function render(scene, camera, tier, time, bloomStrength, dofBlur) {
    renderer.toneMapping = T.NoToneMapping;
    renderer.setRenderTarget(mainTarget);
    renderer.clear();
    renderer.render(scene, camera);

    if (tier === 'high') {
      quad.material = brightMat;
      renderer.setRenderTarget(brightTarget);
      renderer.render(postScene, postCam);

      quad.material = blurMat;
      renderer.setRenderTarget(blurTarget);
      renderer.render(postScene, postCam);
    }

    compositeMat.uniforms.uBloomStrength.value = tier === 'high' ? bloomStrength : 0.0;
    compositeMat.uniforms.shadeContacts.value = tier !== 'low';
    compositeMat.uniforms.inverseProjection.value.copy(camera.projectionMatrixInverse);
    const projection = camera.projectionMatrix.elements;
    compositeMat.uniforms.focalScale.value.set(.5 * projection[0], .5 * projection[5]);
    compositeMat.uniforms.uTime.value = time;
    compositeMat.uniforms.uDofBlur.value = dofBlur;
    quad.material = compositeMat;
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCam);
  }

  function dispose() {
    mainTarget.dispose();
    brightTarget.dispose();
    blurTarget.dispose();
    triGeo.dispose();
    brightMat.dispose();
    blurMat.dispose();
    compositeMat.dispose();
  }

  return { setSize, render, dispose };
}
