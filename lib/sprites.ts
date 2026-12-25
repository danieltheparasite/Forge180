/*
 * Pixel sprites, drawn in code. 16x16, a shared palette, an automatic 1px outline,
 * optional animation frames, and palette overrides so one sprite can be many items.
 * Nothing here is copied from any game: every shape is original.
 */
export type Pal = Record<string, string>;

export const PAL: Pal = {
  k: "#0d1210", w: "#f4fff4", s: "#b9c9c0", S: "#6f8379", d: "#34413b",
  G: "#3dff7a", g: "#1c9a45", D: "#0f5c2a",
  a: "#ffb02e", A: "#b36a00", r: "#ff4d4d", R: "#a31515",
  b: "#3a8dff", B: "#1e4fa8", c: "#38e1ff", C: "#1b8aa8",
  y: "#ffe45e", Y: "#c9a227", p: "#ff7ad9", P: "#a8429a",
  v: "#a77bff", V: "#5c3fb3", n: "#b98a5a", N: "#6b4a2b",
  t: "#d8cfb8", T: "#a89f88", o: "#ff8a3d", O: "#b34a14",
  K: "#e0ac69", H: "#3b2a1a",
};

const N = 16;
type Cell = string | null;

class Canvas {
  d: Cell[] = Array(N * N).fill(null);
  p(x: number, y: number, c: Cell) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < N && y < N) this.d[y * N + x] = c; }
  r(x: number, y: number, w: number, h: number, c: Cell) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.p(x + i, y + j, c); }
  poly(pts: number[][], c: Cell) {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const px = x + 0.5, py = y + 0.5; let inside = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [xi, yi] = pts[i], [xj, yj] = pts[j];
        if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
      }
      if (inside) this.p(x, y, c);
    }
  }
  ell(cx: number, cy: number, rx: number, ry: number, c: Cell) {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry; if (dx * dx + dy * dy <= 1) this.p(x, y, c); }
  }
  ln(x1: number, y1: number, x2: number, y2: number, c: Cell, t = 1) {
    const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) || 1;
    for (let i = 0; i <= n; i++) { const x = x1 + ((x2 - x1) * i) / n, y = y1 + ((y2 - y1) * i) / n; this.r(Math.round(x), Math.round(y), t, t, c); }
  }
  /** blit rows of palette keys; '.' is transparent */
  grid(x: number, y: number, rows: string[]) { rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") this.p(x + i, y + j, ch); })); }
  outline(c = "k") {
    const src = this.d.slice();
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (src[y * N + x]) continue;
      const near = (dx: number, dy: number) => { const xx = x + dx, yy = y + dy; return xx >= 0 && yy >= 0 && xx < N && yy < N && src[yy * N + xx]; };
      if (near(1, 0) || near(-1, 0) || near(0, 1) || near(0, -1)) this.d[y * N + x] = c;
    }
  }
}

export interface SpriteDef { frames: number; outline?: boolean; draw: (g: Canvas, f: number) => void }

const flameShape = (g: Canvas, f: number) => {
  const tip = [[8, 0.5], [7, 1.5], [9.5, 1]][f % 3];
  g.poly([tip, [11, 6], [13, 10], [11, 14], [8, 15], [5, 14], [3, 10], [5, 6]], "o");
  g.poly([[8, 5 + (f % 2)], [10, 8], [11, 11], [9, 14], [7, 14], [5, 11], [6, 8]], "y");
  g.poly([[8, 9], [9, 11], [8, 13], [7, 11]], "w");
};

export const SPRITES = {
  cube: { frames: 2, draw: (g, f) => {
    g.poly([[8, 1], [14, 4.5], [8, 8], [2, 4.5]], "G"); g.poly([[2, 4.5], [8, 8], [8, 14.5], [2, 11]], "g"); g.poly([[8, 8], [14, 4.5], [14, 11], [8, 14.5]], "D");
    g.ln(2, 4, 8, 8, "k"); g.ln(8, 8, 14, 4, "k"); g.ln(8, 8, 8, 14, "k");
    g.p(7, 2, "w"); g.p(8, 2, "w"); g.p(6, 3, "w"); if (f) { g.p(4, 5, "w"); g.p(5, 5, "w"); } else { g.p(10, 4, "w"); }
  } },
  cam: { frames: 2, draw: (g, f) => {
    g.r(12, 3, 2, 11, "S"); g.r(9, 7, 4, 2, "S"); g.r(2, 4, 9, 6, "s"); g.r(2, 4, 9, 1, "w"); g.r(2, 9, 9, 1, "S"); g.r(1, 3, 10, 1, "d");
    g.r(1, 5, 3, 4, "d"); g.r(1, 6, 2, 2, "c"); g.p(1, 6, "w"); g.p(9, 5, f ? "r" : "R"); g.r(5, 6, 3, 1, "S");
  } },
  crt: { frames: 2, draw: (g, f) => {
    g.r(2, 2, 12, 10, "t"); g.r(2, 10, 12, 2, "T"); g.r(3, 3, 10, 7, "d"); g.r(4, 4, 8, 5, "D"); g.r(4, 6, 8, 1, "g");
    g.p(5, 5, "G"); g.p(6, 5, "G"); g.p(5, 7, "G"); if (f) { g.p(7, 7, "G"); g.p(8, 7, "G"); } g.p(12, 11, "G"); g.r(6, 12, 4, 1, "T"); g.r(4, 13, 8, 2, "T");
  } },
  term: { frames: 2, draw: (g, f) => {
    g.r(1, 2, 14, 12, "d"); g.r(1, 2, 14, 2, "B"); g.p(13, 2, "w"); g.p(11, 2, "s");
    g.p(3, 6, "G"); g.p(4, 7, "G"); g.p(3, 8, "G"); if (f) g.r(7, 9, 3, 1, "G"); g.r(3, 11, 6, 1, "S");
  } },
  flame: { frames: 3, draw: (g, f) => flameShape(g, f) },
  chest: { frames: 2, draw: (g, f) => {
    g.r(2, 8, 12, 6, "n"); g.r(2, 8, 12, 1, "N"); g.r(2, 13, 12, 1, "N");
    if (!f) {
      g.r(2, 5, 12, 3, "n"); g.r(3, 4, 10, 1, "n"); g.r(2, 7, 12, 1, "N"); g.r(4, 4, 1, 10, "Y"); g.r(11, 4, 1, 10, "Y"); g.r(7, 7, 2, 3, "y"); g.p(8, 8, "k");
    } else {
      g.r(3, 6, 10, 2, "y"); g.p(5, 5, "w"); g.p(9, 4, "w"); g.p(11, 6, "w"); g.p(7, 6, "a"); g.r(4, 8, 1, 6, "Y"); g.r(11, 8, 1, 6, "Y");
      g.r(2, 1, 12, 3, "n"); g.r(2, 3, 12, 1, "N"); g.r(4, 1, 1, 3, "Y"); g.r(11, 1, 1, 3, "Y");
    }
  } },
  gem: { frames: 3, draw: (g, f) => {
    g.poly([[4, 3], [12, 3], [14.5, 7], [8, 14.5], [1.5, 7]], "c"); g.poly([[1.5, 7], [14.5, 7], [8, 14.5]], "C"); g.poly([[4, 3], [8, 3], [7, 7], [1.5, 7]], "w");
    g.ln(8, 3, 9, 7, "w"); g.p(5, 4, "w");
    if (f === 1) { g.p(13, 2, "w"); g.p(13, 1, "w"); g.p(13, 3, "w"); g.p(12, 2, "w"); g.p(14, 2, "w"); }
    if (f === 2) { g.p(2, 3, "w"); }
  } },
  sword: { frames: 3, draw: (g, f) => {
    g.ln(13, 2, 7, 8, "s", 2); g.ln(14, 2, 8, 8, "w", 1); g.ln(4, 7, 8, 11, "Y", 2); g.ln(5, 10, 2, 13, "N", 2); g.p(1, 14, "Y");
    if (f) g.ln(13 - f * 2, 2 + f * 2, 12 - f * 2, 3 + f * 2, "w", 1);
  } },
  pick: { frames: 2, draw: (g, f) => {
    g.ln(9, 3, 3, 13, "N", 2); g.ln(2, 6, 5, 3, "s", 2); g.ln(5, 3, 9, 2, "s", 2); g.ln(9, 2, 13, 4, "s", 2); g.ln(13, 4, 14, 8, "S", 2);
    g.p(5, 3, "w"); g.p(9, 2, "w"); if (f) { g.p(11, 3, "w"); g.p(12, 4, "w"); }
  } },
  floppy: { frames: 2, draw: (g, f) => {
    g.r(2, 2, 12, 12, "B"); g.r(5, 2, 6, 5, "s"); g.r(8, 3, 2, 3, "d"); g.r(4, 9, 8, 5, "w"); g.r(5, 10, 6, 1, "S"); g.r(5, 12, 4, 1, "S");
    if (f) { g.p(12, 3, "G"); g.p(3, 3, "w"); } else g.p(12, 3, "b");
  } },
  cd: { frames: 4, draw: (g, f) => {
    const cols = ["c", "p", "y", "G"];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const dx = x + 0.5 - 8, dy = y + 0.5 - 8, d = Math.hypot(dx, dy);
      if (d > 7 || d < 2) continue;
      if (d > 6.2) g.p(x, y, "S"); else if (d < 3.4) g.p(x, y, "s");
      else { const a = (Math.atan2(dy, dx) + Math.PI) / (Math.PI * 2); g.p(x, y, cols[(Math.floor(a * 8) + f) % 4]); }
    }
    g.p(5, 4, "w"); g.p(6, 3, "w");
  } },
  chip: { frames: 2, draw: (g, f) => {
    for (const i of [4, 7, 10]) { g.r(i, 1, 1, 2, "a"); g.r(i, 13, 1, 2, "a"); g.r(1, i, 2, 1, "a"); g.r(13, i, 2, 1, "a"); }
    g.r(3, 3, 10, 10, "d"); g.r(3, 3, 10, 1, "S"); g.r(5, 5, 6, 6, "S"); g.r(6, 6, 4, 4, f ? "G" : "g"); g.p(4, 4, "w");
  } },
  robot: { frames: 2, draw: (g, f) => {
    g.r(8, 1, 1, 3, "S"); g.p(8, 1, f ? "r" : "R"); g.r(3, 4, 10, 9, "s"); g.r(3, 4, 10, 1, "w"); g.r(3, 12, 10, 1, "S"); g.r(1, 7, 2, 4, "S"); g.r(13, 7, 2, 4, "S");
    if (f) { g.r(5, 8, 2, 1, "c"); g.r(9, 8, 2, 1, "c"); } else { g.r(5, 7, 2, 2, "c"); g.r(9, 7, 2, 2, "c"); } g.r(6, 11, 4, 1, "d");
  } },
  heart: { frames: 2, draw: (g, f) => {
    g.grid(2, 2, ["..rrr..rrr..", ".rrrrrrrrrr.", "rrwrrrrrrrrr", "rwwrrrrrrrrr", "rrrrrrrrrrrr", "rrrrrrrrrrrR", ".rrrrrrrrrR.", "..rrrrrrrR..", "...rrrrrR...", "....rrrR....", ".....rR....."]);
    if (f) g.p(4, 3, "w");
  } },
  eye: { frames: 4, draw: (g, f) => {
    const h = [5, 3, 0.8, 3][f];
    g.poly([[1, 8], [8, 8 - h], [15, 8], [8, 8 + h]], "w");
    if (h > 2) { g.ell(8, 8, 3, Math.min(3, h), "c"); g.ell(8, 8, 1.3, 1.3, "k"); g.p(7, 7, "w"); } else g.ln(2, 8, 14, 8, "k");
  } },
  bug: { frames: 2, draw: (g, f) => {
    g.ell(8, 9.5, 4, 4.5, "G"); g.ell(8, 4.5, 2.5, 2, "g"); g.ln(8, 6, 8, 13, "g");
    const d = f ? 1 : 0;
    g.ln(4, 8, 1, 6 + d, "k"); g.ln(4, 10, 1, 10 - d, "k"); g.ln(5, 12, 2, 14, "k"); g.ln(12, 8, 15, 6 + d, "k"); g.ln(12, 10, 15, 10 - d, "k"); g.ln(11, 12, 14, 14, "k");
    g.ln(7, 3, 5, 1, "k"); g.ln(9, 3, 11, 1, "k"); g.p(6, 9, "k"); g.p(10, 9, "k"); g.p(7, 12, "k"); g.p(9, 12, "k");
  } },
  key: { frames: 2, draw: (g, f) => {
    g.ell(5, 6, 3.6, 3.6, "Y"); g.ell(5, 6, 1.6, 1.6, null); g.r(8, 6, 6, 2, "y"); g.r(11, 8, 1, 3, "y"); g.r(13, 8, 1, 2, "y"); g.p(3, 4, "w"); if (f) { g.p(10, 6, "w"); g.p(11, 6, "w"); }
  } },
  scroll: { frames: 2, draw: (g, f) => {
    g.r(3, 2, 10, 12, "t"); g.r(2, 1, 12, 2, "T"); g.r(2, 13, 12, 2, "T"); g.r(5, 5, 6, 1, "S"); g.r(5, 7, 5, 1, "S"); g.r(5, 9, 6, 1, "S");
    g.ell(11, 11, 2, 2, f ? "r" : "R"); g.p(10, 10, "w");
  } },
  potion: { frames: 3, draw: (g, f) => {
    g.r(7, 1, 2, 2, "n"); g.r(7, 3, 2, 3, "s"); g.poly([[7, 6], [9, 6], [13, 11], [11.5, 14], [4.5, 14], [3, 11]], "s");
    g.poly([[5.2, 10], [10.8, 10], [13, 11], [11.5, 14], [4.5, 14], [3, 11]], "p"); g.p(5, 8, "w");
    g.p([6, 9, 7][f], [12, 11, 10][f], "w"); g.p([9, 6, 9][f], [13, 12, 12][f], "w");
  } },
  trophy: { frames: 3, draw: (g, f) => {
    g.r(4, 2, 8, 6, "y"); g.poly([[4, 8], [12, 8], [10, 10.5], [6, 10.5]], "y"); g.r(2, 3, 2, 3, "Y"); g.r(12, 3, 2, 3, "Y"); g.r(7, 10, 2, 2, "Y"); g.r(4, 12, 8, 2, "Y"); g.r(5, 3, 1, 5, "w"); g.r(6, 12, 4, 1, "y");
    if (f === 1) { g.p(13, 1, "w"); g.p(14, 2, "w"); g.p(12, 2, "w"); g.p(13, 3, "w"); } if (f === 2) { g.p(3, 1, "w"); g.p(2, 2, "w"); g.p(4, 2, "w"); g.p(3, 3, "w"); }
  } },
  coin: { frames: 6, draw: (g, f) => {
    const rx = [6, 5, 3, 1, 3, 5][f]; g.ell(8, 8, rx, 6.5, "Y"); if (rx > 2) g.ell(8, 8, rx - 1.2, 5.3, "y");
    if (rx >= 5) { g.r(8, 5, 1, 6, "Y"); g.p(7, 6, "Y"); g.p(7, 10, "Y"); g.r(6, 10, 3, 1, "Y"); }
  } },
  folder: { frames: 2, draw: (g, f) => {
    g.r(2, 3, 5, 2, "Y"); g.r(2, 4, 12, 9, "y"); g.r(2, 7, 12, 6, "a"); g.r(2, 7, 12, 1, "w"); if (f) g.r(4, 5, 8, 3, "w");
  } },
  book: { frames: 2, draw: (g, f) => {
    g.r(3, 2, 10, 12, "B"); g.r(3, 2, 2, 12, "b"); g.r(5, 13, 8, 1, "w"); g.r(7, 4, 5, 1, "y"); g.r(7, 6, 4, 1, "y"); if (f) g.p(11, 9, "y"); g.r(3, 14, 10, 1, "d");
  } },
  lock: { frames: 1, draw: (g) => {
    g.r(5, 2, 6, 2, "s"); g.r(5, 4, 2, 4, "s"); g.r(9, 4, 2, 4, "s"); g.r(3, 7, 10, 7, "Y"); g.r(3, 7, 10, 1, "y"); g.r(7, 9, 2, 3, "k");
  } },
  star: { frames: 4, draw: (g, f) => {
    const s = [3, 5, 6, 5][f]; g.ln(8, 8 - s, 8, 8 + s, "y", 1); g.ln(8 - s, 8, 8 + s, 8, "y", 1); g.r(7, 7, 2, 2, "w");
    if (s > 4) { g.p(6, 6, "y"); g.p(10, 6, "y"); g.p(6, 10, "y"); g.p(10, 10, "y"); }
  } },
  cursor: { frames: 2, outline: false, draw: (g, f) => {
    g.grid(3, 1, ["k.........", "kk........", "kwk.......", "kwwk......", "kwwwk.....", "kwwwwk....", "kwwwwwk...", "kwwwwwwk..", "kwwwwwwwk.", "kwwwwwkkkk", "kwwkwwk...", "kwk.kwwk..", "kk..kwwk..", "k....kwwk.", ".....kwwk.", "......kk.."]);
    if (f) g.p(5, 4, "c");
  } },
  face: { frames: 2, draw: (g, f) => {
    g.r(3, 2, 10, 4, "H"); g.r(3, 6, 2, 3, "H"); g.r(11, 6, 2, 3, "H"); g.r(4, 5, 8, 8, "K"); g.r(6, 13, 4, 1, "K");
    if (f) { g.r(5, 8, 2, 1, "H"); g.r(9, 8, 2, 1, "H"); } else { g.r(5, 7, 2, 2, "w"); g.p(6, 8, "k"); g.r(9, 7, 2, 2, "w"); g.p(10, 8, "k"); } g.r(7, 11, 2, 1, "R");
  } },
  pencil: { frames: 2, draw: (g, f) => {
    g.ln(12, 3, 5, 10, "y", 3); g.ln(13, 4, 6, 11, "Y", 1); g.ln(12, 1, 14, 3, "p", 2); g.ln(11, 3, 12, 4, "S", 1);
    g.poly([[3, 14], [4, 10.5], [7, 13]], "t"); g.p(3, 14, "k"); g.p(3, 13, f ? "G" : "k");
  } },
  ghost: { frames: 2, draw: (g, f) => {
    g.poly([[3, 15], [3, 6], [5, 2.5], [8, 1.5], [11, 2.5], [13, 6], [13, 15], [11.5, 13], [10, 15], [8, 13], [6, 15], [4.5, 13]], "w"); g.r(5, 6, 2, 3, "k"); g.r(9, 6, 2, 3, "k");
    g.r(7, f ? 11 : 10, 2, f ? 2 : 1, "S");
  } },
  radar: { frames: 8, draw: (g, f) => {
    g.ell(8, 8, 7, 7, "D"); g.ell(8, 8, 5, 5, "g"); g.ell(8, 8, 4.5, 4.5, "D"); g.ell(8, 8, 2, 2, "g"); g.ell(8, 8, 1.6, 1.6, "D");
    const a = (f / 8) * Math.PI * 2; for (let i = 1; i <= 7; i++) g.p(8 + Math.cos(a) * i, 8 + Math.sin(a) * i, "G");
    g.p(11, 5, f > 1 && f < 5 ? "G" : "g");
  } },
} satisfies Record<string, SpriteDef>;

export type SpriteName = keyof typeof SPRITES;

const cache = new Map<string, { uri: string; n: number }>();

/** The sprite as an SVG sprite sheet (frames side by side) in a data URI. */
export function sheet(name: SpriteName, pal?: Pal): { uri: string; n: number } {
  const key = name + (pal ? JSON.stringify(pal) : "");
  const hit = cache.get(key); if (hit) return hit;
  const def: SpriteDef = SPRITES[name];
  const P = { ...PAL, ...pal };
  const paths: Record<string, string> = {};
  for (let f = 0; f < def.frames; f++) {
    const g = new Canvas(); def.draw(g, f); if (def.outline !== false) g.outline("k");
    for (let y = 0; y < N; y++) {
      let x = 0;
      while (x < N) {
        const c = g.d[y * N + x]; if (!c) { x++; continue; }
        let e = x; while (e < N && g.d[y * N + e] === c) e++;
        const hex = c.startsWith("#") ? c : P[c] ?? "#f0f";
        paths[hex] = (paths[hex] ?? "") + `M${x + f * N} ${y}h${e - x}v1h-${e - x}z`;
        x = e;
      }
    }
  }
  const body = Object.entries(paths).map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N * def.frames} ${N}" width="${N * def.frames}" height="${N}" shape-rendering="crispEdges">${body}</svg>`;
  const out = { uri: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`, n: def.frames };
  cache.set(key, out);
  return out;
}

/** Raw data URL of a single frame, for canvas drawing and CSS backgrounds. */
export function frameUrl(name: SpriteName, frame = 0, pal?: Pal): string {
  const s = sheet(name, pal); const def: SpriteDef = SPRITES[name];
  const m = decodeURIComponent(s.uri.slice(5, -2).replace("data:image/svg+xml,", ""));
  const f = frame % def.frames;
  const svg = m.replace(/viewBox="[^"]+"/, `viewBox="${f * N} 0 ${N} ${N}"`).replace(/width="\d+"/, `width="${N}"`);
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
