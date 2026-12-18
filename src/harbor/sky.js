// Both the sky dome and the sea sample the same coastal light field. This
// keeps the sunrise and the reflected cloud banks together through a turn.
export const coastalSky = /* glsl */ `
  const vec3 dawnSun = vec3(-0.767, 0.068, -0.638);

  vec3 skyRadiance(vec3 ray, sampler2D panorama, float dawn, vec3 haze, float daylight) {
    float h = max(ray.y, 0.0);
    float azimuth = atan(ray.z, ray.x) / 6.2831853 + 0.5;
    // Compress the vertical extent of the photographed sky to put its cloud
    // ceiling into the low-angle view from the water.
    vec2 uv = vec2(azimuth, 0.51 + asin(min(0.99, h * 2.15)) / 3.1415926);
    vec3 photo = texture2D(panorama, uv).rgb;
    float lum = dot(photo, vec3(0.2126, 0.7152, 0.0722));
    float cloud = smoothstep(0.30, 1.55, lum);
    vec3 day = mix(haze * 0.76, photo * daylight * 0.72, smoothstep(0.01, 0.22, h));
    vec3 horizon = vec3(0.23, 0.265, 0.36);
    vec3 highAir = vec3(0.014, 0.049, 0.077);
    vec3 twilight = mix(highAir, horizon, exp(-h * 14.0));
    twilight *= mix(0.70, 1.15, cloud);
    float facing = max(0.0, dot(ray.xz, dawnSun.xz));
    float glow = pow(facing, 12.0) * exp(-abs(h - dawnSun.y) * 10.0);
    twilight += vec3(0.42, 0.29, 0.21) * glow * mix(0.68, 1.25, cloud);
    twilight += vec3(0.042, 0.036, 0.062) * cloud * smoothstep(0.03, 0.19, h);
    float radius = length(ray - dawnSun);
    twilight += vec3(7.0, 3.3, 1.3) * (1.0 - smoothstep(0.009, 0.012, radius));
    twilight += vec3(0.59, 0.39, 0.24) * exp(-radius * 33.0);
    return mix(day, twilight, dawn);
  }
`;
