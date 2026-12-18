// Height and analytic slope of a spreading pressure wave in vessel space.
// The crest widens downstream. A smaller trough follows on the inboard side.
export const wakeProfile = /* glsl */ `
  vec3 pressureWave(vec2 p, float bow, float beam, float spread, float decay) {
    float aft = bow - p.x;
    if (aft <= 0. || aft > 30.) return vec3(0.);
    float run = min(aft, 1.);
    float gain = run*run*(3.-2.*run);
    float falloff = exp(-decay*aft);
    float width = beam + .026*aft;
    float lateral = abs(p.y) - beam - spread*aft;
    float t = lateral / width;
    if (abs(t) > 5.) return vec3(0.);
    float crest = exp(-t*t);
    float trough = .42*exp(-.72*(t+1.65)*(t+1.65));
    float wave = (crest-trough)*falloff;
    float slope = (-2.*t*crest + 1.44*(t+1.65)*trough)*gain*falloff/width;
    float dx = slope*(spread+.026*t) + wave*(decay*gain-6.*run*(1.-run));
    return vec3(wave*gain, dx, slope*sign(p.y));
  }
`;
