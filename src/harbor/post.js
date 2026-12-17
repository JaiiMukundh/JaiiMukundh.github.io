import * as T from 'three';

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
    samples: isWebGL2 && !isSoftware ? 4 : 0,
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

        vec3 bloom = texture2D(tBloom, vUv).rgb;
        col += bloom * uBloomStrength;
        col = aces(col);

        float vig = smoothstep(1.32, 0.35, length(vUv - 0.5));
        col *= mix(0.89, 1.0, vig);

        float grain = (hash12(gl_FragCoord.xy + fract(uTime) * 137.0) - 0.5) * 0.005;
        col = clamp(col + grain, 0.0, 1.0);

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });

  const quad = new T.Mesh(triGeo, compositeMat);
  postScene.add(quad);

  function setSize(w, h) {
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
    if (tier === 'low') {
      renderer.setRenderTarget(null);
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      renderer.render(scene, camera);
      return;
    }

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
