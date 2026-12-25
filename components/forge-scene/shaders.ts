/*
 * Custom shading on top of three's physically based materials:
 *   patchSurface   : subsurface scattering (back-lit translucency) + fresnel rim light
 *   patchReflector : planar reflection, blurred by the surface's own roughness map
 *   FOG / COMPOSITE: raymarched volumetric fog, then ACES filmic tone mapping
 *   CARD           : orbiting cards, hidden correctly behind the computer by reading scene depth
 */
import * as THREE from "three";

export const lightDirs = {
  /** view-space directions, updated every frame from the world-space light positions */
  rim: { value: new THREE.Vector3() },
  back: { value: new THREE.Vector3() },
};

export function patchSurface(mat: THREE.MeshStandardMaterial, o: { rim?: number; rimColor?: string; sss?: number; sssColor?: string; thickness?: number }) {
  const u = {
    uRim: { value: o.rim ?? 0 }, uRimColor: { value: new THREE.Color(o.rimColor ?? "#4dffa0") },
    uSss: { value: o.sss ?? 0 }, uSssColor: { value: new THREE.Color(o.sssColor ?? "#ffb072") }, uThick: { value: o.thickness ?? 1 },
    uRimDir: lightDirs.rim, uBackDir: lightDirs.back,
  };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uRim,uSss,uThick; uniform vec3 uRimColor,uSssColor,uRimDir,uBackDir;")
      .replace("#include <opaque_fragment>", /* glsl */ `
        {
          vec3 V = normalize(vViewPosition);
          float ndv = saturate(dot(normal, V));
          // Schlick-shaped rim, strongest on edges that face the rim lamp
          float facing = smoothstep(-0.35, 0.85, dot(normal, uRimDir));
          outgoingLight += uRimColor * pow(1.0 - ndv, 3.5) * uRim * (0.25 + 0.75 * facing);
          // translucency: light entering from behind, bent by the normal, leaving toward the eye
          vec3 H = normalize(uBackDir + normal * 0.45);
          float through = pow(saturate(dot(V, -H)), 3.0);
          float wrap = saturate((dot(normal, uBackDir) + 0.6) / 1.6) * (1.0 - ndv);
          outgoingLight += diffuseColor.rgb * uSssColor * (through * 1.4 + wrap * 0.5 + 0.04) * uSss * uThick;
        }
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => "forge-surface";
  return mat;
}

export function patchReflector(mat: THREE.MeshStandardMaterial, map: THREE.Texture, matrix: THREE.Matrix4, strength: number) {
  const u = { uRefl: { value: map }, uReflMatrix: { value: matrix }, uReflStrength: { value: strength } };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nuniform mat4 uReflMatrix; varying vec4 vRefl; varying vec3 vLocal;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvRefl = uReflMatrix * modelMatrix * vec4(transformed, 1.0); vLocal = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform sampler2D uRefl; uniform float uReflStrength; varying vec4 vRefl; varying vec3 vLocal;")
      .replace("#include <opaque_fragment>", /* glsl */ `
        {
          vec3 V = normalize(vViewPosition);
          vec2 bump = (normal.xy - nonPerturbedNormal.xy) * 0.035;
          vec2 uv = vRefl.xy / vRefl.w + bump;
          float lod = roughnessFactor * 6.0;
          float spread = 0.0015 + roughnessFactor * 0.018;
          vec4 sum = vec4(0.0);
          for (int i = 0; i < 9; i++) {
            float a = float(i) * 2.39996, r = sqrt(float(i) / 9.0) * spread;
            sum += textureLod(uRefl, uv + vec2(cos(a), sin(a)) * r, lod);
          }
          float fres = 0.22 + 0.78 * pow(1.0 - saturate(dot(nonPerturbedNormal, V)), 3.0);
          outgoingLight += sum.rgb / 9.0 * fres * uReflStrength * (1.0 - roughnessFactor * 0.6);
        }
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => "forge-reflector";
  return mat;
}

const VERT = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

export const fogMaterial = () => new THREE.ShaderMaterial({
  depthTest: false, depthWrite: false,
  uniforms: {
    tDepth: { value: null }, uProjInv: { value: new THREE.Matrix4() }, uViewInv: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() },
    uTime: { value: 0 }, uScreenPos: { value: new THREE.Vector3() }, uPower: { value: 0 },
  },
  vertexShader: VERT,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tDepth; uniform mat4 uProjInv, uViewInv; uniform vec3 uCam, uScreenPos; uniform float uTime, uPower;
    varying vec2 vUv;
    float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float noise(vec3 x) {
      vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                 mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
    }
    void main() {
      float d = texture2D(tDepth, vUv).x;
      vec4 v = uProjInv * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
      vec3 world = (uViewInv * vec4(v.xyz / v.w, 1.0)).xyz;
      vec3 ray = world - uCam; float surface = length(ray); ray /= surface;
      // march only the slab of space around the plinth
      float centre = dot(-uCam, ray), t0 = centre - 5.5, t1 = min(centre + 5.5, surface);
      const int STEPS = 22;
      float dt = max(t1 - t0, 0.0) / float(STEPS);
      float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      vec3 light = vec3(0.0); float trans = 1.0;
      for (int i = 0; i < STEPS; i++) {
        vec3 p = uCam + ray * (t0 + dt * (float(i) + jitter));
        float n = noise(p * 0.85 + vec3(uTime * 0.09, -uTime * 0.05, uTime * 0.04)) * 0.65 + noise(p * 2.3 - vec3(uTime * 0.12)) * 0.35;
        float low = exp(-max(p.y + 0.3, 0.0) * 1.15);
        float area = smoothstep(6.2, 2.0, length(p.xz * vec2(1.0, 1.25)));
        float dens = (0.012 + low * 0.11) * area * smoothstep(0.25, 0.85, n);
        // a shaft from a lamp high behind the machine
        vec3 q = p - vec3(0.0, 6.4, -2.6); vec3 axis = normalize(vec3(0.0, -1.0, 0.34));
        float along = dot(q, axis), off = length(q - axis * along);
        float cone = smoothstep(0.34, 0.08, off / max(along, 0.001)) * smoothstep(0.5, 3.0, along) * smoothstep(7.4, 4.0, along);
        vec3 s = p - uScreenPos;
        float glow = uPower * max(dot(normalize(s), vec3(-0.25, 0.0, 0.97)), 0.0) / (1.0 + dot(s, s) * 1.6);
        float shaftDens = cone * (0.35 + 0.65 * n) * 0.05;
        light += trans * dt * (vec3(0.16, 0.85, 0.42) * (dens * (0.22 + glow * 3.2)) + vec3(0.30, 0.95, 0.55) * shaftDens * 0.85);
        trans *= exp(-dens * dt * 0.55);
      }
      gl_FragColor = vec4(light, trans);
    }`,
});

export const compositeMaterial = () => new THREE.ShaderMaterial({
  depthTest: false, depthWrite: false, blending: THREE.NoBlending,
  uniforms: { tColor: { value: null }, tCover: { value: null }, tFog: { value: null }, uTime: { value: 0 }, uExposure: { value: 0.92 }, uEdge: { value: new THREE.Vector2(0.08, 0.04) }, uTexel: { value: new THREE.Vector2() } },
  vertexShader: VERT,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tColor, tCover, tFog; uniform float uTime, uExposure; uniform vec2 uEdge, uTexel;
    varying vec2 vUv;
    // ACES filmic (Stephen Hill's fit of the reference rendering transform)
    const mat3 ACES_IN = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
    const mat3 ACES_OUT = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
    vec3 fitRRT(vec3 v) { return (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.4329510) + 0.238081); }
    vec3 aces(vec3 c) { return clamp(ACES_OUT * fitRRT(ACES_IN * c / 0.6), 0.0, 1.0); }
    vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    void main() {
      vec4 fog = texture2D(tFog, vUv) * 0.4;
      fog += (texture2D(tFog, vUv + uTexel * vec2(1.5, 0.5)) + texture2D(tFog, vUv + uTexel * vec2(-0.5, 1.5))
            + texture2D(tFog, vUv + uTexel * vec2(-1.5, -0.5)) + texture2D(tFog, vUv + uTexel * vec2(0.5, -1.5))) * 0.15;
      float cover = texture2D(tCover, vUv).a;
      vec3 hdr = texture2D(tColor, vUv).rgb * fog.a + fog.rgb;
      vec3 col = srgb(aces(hdr * uExposure));
      // where there is no geometry the page shows through, and light is added on top of it
      float fade = smoothstep(0.0, uEdge.x, 1.0 - vUv.y) * smoothstep(0.0, uEdge.y, vUv.x) * smoothstep(0.0, uEdge.y, 1.0 - vUv.x) * smoothstep(0.0, 0.06, vUv.y);
      col *= mix(fade, 1.0, cover);
      float grain = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      col += grain * (cover * 0.018 + 0.004) * step(0.004, max(col.g, cover));
      float a = max(cover, clamp(max(col.r, max(col.g, col.b)) * 0.55, 0.0, 1.0));
      gl_FragColor = vec4(min(col, vec3(a)), a);
    }`,
});

export function cardMaterial(map: THREE.Texture, depth: THREE.Texture, resolution: THREE.Vector2, linear: { value: number }) {
  return new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide,
    uniforms: { uMap: { value: map }, uDepth: { value: depth }, uRes: { value: resolution }, uLinear: linear, uOpacity: { value: 0 }, uDim: { value: 1 }, uHover: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec2 vUv; varying vec3 vN, vV;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal); vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap, uDepth; uniform vec2 uRes; uniform float uLinear, uOpacity, uDim, uHover;
      varying vec2 vUv; varying vec3 vN, vV;
      void main() {
        if (uLinear < 0.5 && gl_FragCoord.z > texture2D(uDepth, gl_FragCoord.xy / uRes).x) discard;
        vec3 c = texture2D(uMap, vUv).rgb;
        float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
        vec2 e = min(vUv, 1.0 - vUv) * vec2(1.6, 1.0);
        float edge = 1.0 - smoothstep(0.0, 0.11, min(e.x, e.y));
        c *= uDim * (1.0 + uHover * 0.18);
        c += vec3(0.20, 1.0, 0.52) * edge * (fres * 0.9 + uHover * 0.45 + 0.04) * uDim;
        if (uLinear > 0.5) c = pow(c, vec3(2.2)) * 1.6;
        gl_FragColor = vec4(c, uOpacity);
      }`,
  });
}
