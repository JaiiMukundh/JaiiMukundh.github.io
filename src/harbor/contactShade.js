// Small-radius screen-space ambient occlusion. Reconstruct positions in
// view space so the sampling radius stays attached to the model as the
// camera travels from the skyline to the container door.
export const contactShade = /* glsl */ `
  uniform sampler2D sceneDepth;
  uniform mat4 inverseProjection;
  uniform vec2 focalScale;
  uniform bool shadeContacts;

  vec3 surfaceAt(vec2 uv) {
    float depth = texture2D(sceneDepth, uv).r;
    vec4 view = inverseProjection * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    return view.xyz / view.w;
  }

  float contactVisibility(vec2 uv) {
    vec3 p = surfaceAt(uv);
    vec3 n = cross(dFdx(p), dFdy(p));
    n *= inversesqrt(max(1e-12, dot(n,n)));
    if (-p.z > 96.0) return 1.0;
    float radius = clamp(-p.z * .043, .022, .62);
    vec2 extent = radius * focalScale / max(.01, -p.z);
    float occlusion = 0.0;
    // Six opposing pairs avoid a directional bias at railings and facades.
    vec2 dir = vec2(.924,.383);
    const mat2 turn = mat2(-.737,.676,-.676,-.737);
    for (int i=0; i<6; ++i) {
      float ring = .15 + float(i) * .145;
      for (int side=0; side<2; ++side) {
        vec2 tap = uv + (side==0 ? dir : -dir) * extent * ring;
        vec3 delta = surfaceAt(clamp(tap,0.0,1.0)) - p;
        float lengthSq = dot(delta,delta);
        float horizon = max(0., dot(n,delta) - .024 * radius) * inversesqrt(max(lengthSq,1e-10));
        occlusion += horizon * (1. - smoothstep(.12,1., lengthSq/(radius*radius)));
      }
      dir = turn * dir;
    }
    return clamp(1.0 - occlusion * .20, .48, 1.);
  }
`;
