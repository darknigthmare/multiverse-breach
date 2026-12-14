// Surface detail is independent of the geometry and hero atlases. The same
// repeatable grain is shared by all courses and filtered at distance by WebGL.
export function makeKartSurfaceGrain(size = 128) {
  const data = new Uint8Array(size * size * 4);
  let seed = 3091;
  for (let i = 0; i < data.length; i += 4) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const grain = seed >>> 24;
    data[i] = grain;
    data[i + 1] = grain > 247 ? 236 : grain < 15 ? 25 : 128;
    data[i + 2] = 128 + Math.round(48 * Math.sin((i / 4 % size) * Math.PI * 8 / size));
    data[i + 3] = 255;
  }
  return data;
}

export const KART_MATERIAL = { ground: 1, road: 2, horizon: 3, scenery: 4, chassis: 5, barrier: 6, ghost: 7 };

export const KART_MESH_FRAGMENT = `
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vColor;
uniform vec3 uEye;
uniform vec3 uFog;
uniform vec2 uFogRange;
uniform float uLightMix;
uniform float uMaterial;
uniform float uClearance;
uniform sampler2D uGrain;
void main() {
  vec3 delta = (uEye - vWorld) / 512.0;
  float distanceToEye = length(delta) * 512.0;
  vec3 view = normalize(delta);
  vec3 normal = normalize(vNormal);
  vec3 light = normalize(vec3(-0.35, 0.92, 0.4));
  float sun = max(dot(normal, light), 0.0);
  float sky = normal.y * 0.5 + 0.5;
  vec3 ambient = mix(vec3(0.39,0.39,0.47), vec3(0.69,0.76,0.86), sky);
  vec3 lit = ambient + vec3(0.43,0.37,0.29) * sun;
  vec3 color = vColor.rgb * mix(vec3(1.0), lit, uLightMix);
  float alpha = vColor.a;
  if (uMaterial == 1.0 || uMaterial == 2.0) {
    vec2 uv = vWorld.xz / 76.0;
    vec3 grain = texture2D(uGrain, uv).rgb - 0.5;
    float broad = texture2D(uGrain, uv * 0.124).r - 0.5;
    if (uMaterial == 2.0) {
      float grazing = pow(max(0.0, 1.0 - abs(dot(normal, view))), 3.0);
      color *= 0.87 + grain.x * 0.16 + grain.y * 0.29 + grain.z * 0.06 + broad * 0.035;
      color += grazing * (0.048 + uFog * 0.22);
    } else {
      color *= 0.91 + grain.x * 0.19 + grain.y * 0.34 + broad * 0.21;
    }
  }
  if (uMaterial == 4.0) {
    // Keep nearby gantries and non-solid scenery from blocking a chase camera
    // during a drift or a return from off-road. Overview has zero clearance.
    alpha *= smoothstep(uClearance * 0.62, uClearance + 0.1, distanceToEye);
    if (alpha < 0.03) discard;
  }
  if (uMaterial == 6.0) {
    float rim = 1.0 - abs(dot(normal, view));
    alpha *= 0.16 + rim * rim;
  }
  if (uMaterial == 7.0) {
    float rim = 1.0 - abs(dot(normal, view));
    float bands = smoothstep(0.7, 0.97, fract(vWorld.y * 0.46));
    color = mix(color, vec3(0.05, 0.75, 1.0), 0.76) + 0.48 * rim + bands * 0.28;
    alpha *= 0.42 + rim * rim * 0.45;
  }
  if (uMaterial == 3.0 || uMaterial == 4.0) {
    color *= 0.85 + 0.26 * smoothstep(0.0, 65.0, vWorld.y);
    float emissive = smoothstep(0.56, 0.94, max(max(vColor.r, vColor.g), vColor.b));
    color = mix(color, vColor.rgb, emissive * 0.8);
  }
  if (uMaterial == 5.0 || uMaterial == 4.0) {
    float rim = 1.0 - abs(dot(view, normal));
    float shine = pow(max(dot(normal, normalize(view + light)), 0.0), 26.0);
    color += vec3(0.52,0.81,1.0) * rim * rim * 0.14 + vec3(1.0,0.91,0.78) * shine * 0.25;
  }
  float fog = smoothstep(uFogRange.x, uFogRange.y, distanceToEye);
  gl_FragColor = vec4(mix(color, uFog, fog), alpha);
}`;

// Orient the sky using the same lens and camera basis as the track, including
// the player's heading across ±pi. No baked background on the road mesh.
export const KART_SKY_FRAGMENT = `
varying vec2 vUv;
uniform vec3 uSky;
uniform vec3 uFog;
uniform vec3 uForward;
uniform vec3 uHorizontal;
uniform vec3 uVertical;
void main() {
  vec2 screen = 2.0 * vUv - 1.0;
  vec3 ray = normalize(uForward + screen.x * uHorizontal + screen.y * uVertical);
  float height = max(0.0, ray.y);
  float darkSky = 1.0 - smoothstep(0.13, 0.44, dot(uSky, vec3(0.21,0.72,0.07)));
  vec3 color = mix(uFog, uSky * (1.0 - 0.34 * height), smoothstep(0.0, 0.30, height));
  float azimuth = atan(ray.z, ray.x);
  float wave = 0.17 + sin(azimuth * 3.0) * 0.045 + sin(azimuth * 6.0 + 0.2) * 0.028;
  float arc = exp(-abs(height - wave) * 14.0);
  color += mix(vec3(0.065,0.25,0.23), vec3(0.2,0.069,0.23), 0.5 + 0.5 * sin(azimuth * 2.0)) * arc * darkSky;
  color += vec3(0.15,0.012,0.036) * exp(-abs(height - 0.08) * 15.0) * darkSky;
  vec2 grid = vec2(azimuth * 216.0 / 6.2831853, height * 38.0);
  vec2 tile = floor(grid);
  float seed = fract(sin(dot(vec2(mod(tile.x,216.0),tile.y),vec2(17.73,33.92))) * 3749.3);
  float point = 1.0 - smoothstep(0.01, 0.107, length(fract(grid) - vec2(0.5)));
  color += vec3(step(0.83,seed) * point * darkSky * smoothstep(0.04,0.21,height) * 0.85);
  vec3 light = normalize(vec3(0.91,0.25,-0.38));
  float d = length(ray - light);
  color += vec3(1.0,0.8,0.58) * (0.68 * exp(-d * 9.0) + 0.84 * (1.0 - smoothstep(0.048,0.051,d)));
  gl_FragColor = vec4(color, 1.0);
}`;
