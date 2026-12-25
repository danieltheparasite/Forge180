/*
 * Every surface map is generated here from seeded, tileable value noise. No image files.
 *   normal map    : derived from a height field (plastic stipple, plinth grooves)
 *   roughness map : smudges and hairline scratches, so highlights break up like real material
 *   albedo map    : the faint uneven yellowing of old ABS plastic
 */
import * as THREE from "three";

export function rng(seed: number) {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Tileable fractal value noise in [0,1], size x size. */
function fbm(size: number, cells: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  let amp = 0.5, freq = cells, total = 0;
  for (let o = 0; o < octaves; o++) {
    const rnd = rng(seed + o * 101);
    const grid = Float32Array.from({ length: freq * freq }, rnd);
    for (let y = 0; y < size; y++) {
      const gy = (y / size) * freq, y0 = Math.floor(gy), ty = gy - y0, sy = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x++) {
        const gx = (x / size) * freq, x0 = Math.floor(gx), tx = gx - x0, sx = tx * tx * (3 - 2 * tx);
        const a = grid[(y0 % freq) * freq + (x0 % freq)], b = grid[(y0 % freq) * freq + ((x0 + 1) % freq)];
        const c = grid[((y0 + 1) % freq) * freq + (x0 % freq)], d = grid[((y0 + 1) % freq) * freq + ((x0 + 1) % freq)];
        out[y * size + x] += amp * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
      }
    }
    total += amp; amp *= 0.5; freq *= 2;
  }
  for (let i = 0; i < out.length; i++) out[i] /= total;
  return out;
}

function dataTexture(data: Uint8Array<ArrayBuffer>, size: number, repeat: number, srgb = false) {
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

function normalFromHeight(h: Float32Array, size: number, strength: number) {
  const d = new Uint8Array(size * size * 4);
  const at = (x: number, y: number) => h[((y + size) % size) * size + ((x + size) % size)];
  const n = new THREE.Vector3();
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    n.set((at(x - 1, y) - at(x + 1, y)) * strength, (at(x, y - 1) - at(x, y + 1)) * strength, 1).normalize();
    d.set([(n.x * 0.5 + 0.5) * 255, (n.y * 0.5 + 0.5) * 255, (n.z * 0.5 + 0.5) * 255, 255], (y * size + x) * 4);
  }
  return d;
}

function gray(size: number, f: (i: number, x: number, y: number) => [number, number, number]) {
  const d = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, [r, g, b] = f(i, x, y);
    d.set([r * 255, g * 255, b * 255, 255].map((v) => Math.max(0, Math.min(255, v))), i * 4);
  }
  return d;
}

export function plasticMaps() {
  const S = 256;
  const stipple = fbm(S, 64, 2, 11), broad = fbm(S, 5, 4, 23), smudge = fbm(S, 7, 5, 41), age = fbm(S, 3, 4, 57);
  const rnd = rng(91), scratch = new Float32Array(S * S);
  for (let k = 0; k < 46; k++) {
    let x = rnd() * S, y = rnd() * S;
    const a = rnd() * Math.PI, len = 8 + rnd() * 50;
    for (let i = 0; i < len; i++, x += Math.cos(a), y += Math.sin(a)) scratch[(((y | 0) % S + S) % S) * S + (((x | 0) % S + S) % S)] = 1;
  }
  const height = Float32Array.from(stipple, (v, i) => v + broad[i] * 0.35 - scratch[i] * 0.2);
  return {
    normal: dataTexture(normalFromHeight(height, S, 2.4), S, 1.2),
    // three reads roughness from the green channel
    rough: dataTexture(gray(S, (i) => { const r = 0.5 + (smudge[i] - 0.5) * 0.75 - scratch[i] * 0.22; return [r, r, r]; }), S, 0.55),
    albedo: dataTexture(gray(S, (i) => { const v = 0.95 + (age[i] - 0.5) * 0.1 + (stipple[i] - 0.5) * 0.015; return [v + 0.012, v, v - 0.02]; }), S, 0.4, true),
  };
}

export function plinthMaps() {
  const S = 512, cell = 64;
  const grain = fbm(S, 96, 2, 7), wear = fbm(S, 6, 5, 77);
  const groove = (x: number, y: number) => {
    const d = Math.min(x % cell, cell - (x % cell), y % cell, cell - (y % cell));
    return d < 2 ? 1 - d / 2 : 0;
  };
  const height = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) height[y * S + x] = grain[y * S + x] * 0.16 - groove(x, y) * 0.55;
  return {
    normal: dataTexture(normalFromHeight(height, S, 2.2), S, 1),
    rough: dataTexture(gray(S, (i, x, y) => { const r = 0.16 + Math.max(0, wear[i] - 0.42) * 1.5 + groove(x, y) * 0.5; return [r, r, r]; }), S, 1),
  };
}

export function noiseCanvasTexture(seed: number, base: string) {
  const c = document.createElement("canvas"); c.width = c.height = 16;
  const g = c.getContext("2d")!, rnd = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, 16, 16);
  for (let y = 0; y < 16; y += 2) for (let x = 0; x < 16; x += 2) {
    const v = rnd();
    if (v > 0.68) g.fillStyle = "rgba(255,255,255,.28)"; else if (v < 0.3) g.fillStyle = "rgba(0,0,0,.28)"; else continue;
    g.fillRect(x, y, 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  return t;
}
