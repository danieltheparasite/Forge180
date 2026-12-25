/*
 * The operator's face is hand drawn: a small pixel canvas (16, 24 or 32 squares) with a 15-colour palette
 * you can recolour. There are no presets and no generators. A drawing is stored as run-length-encoded
 * palette indices, so it is small enough to travel inside a share link.
 */
export const SIZES = [16, 24, 32] as const;
export const MAX_COLORS = 15;

export const DEFAULT_PALETTE = [
  "#0d1210", "#f4fff4", "#3dff7a", "#1c9a45", "#0f5c2a", "#ffb02e", "#ff4d4d", "#38e1ff",
  "#3a8dff", "#a77bff", "#ff7ad9", "#ffe45e", "#f6cfb0", "#d9a070", "#8a5330",
];

/** px holds palette indices: 0 is transparent, 1..15 point into palette[0..14]. */
export interface Avatar { size: number; palette: string[]; px: Uint8Array }
export interface AvatarJSON { v: 2; size: number; palette: string[]; px: string }

export const blankAvatar = (size = 24): Avatar => ({ size, palette: [...DEFAULT_PALETTE], px: new Uint8Array(size * size) });
export const isBlank = (a: Avatar) => a.px.every((v) => v === 0);
export const cloneAvatar = (a: Avatar): Avatar => ({ size: a.size, palette: [...a.palette], px: a.px.slice() });

const HEX = /^#[0-9a-f]{6}$/i;
const validSize = (n: unknown): n is number => typeof n === "number" && (SIZES as readonly number[]).includes(n);

/** run-length encode: each run is one hex digit (the index) plus a two-character base-36 length */
export function encodePx(px: Uint8Array): string {
  let out = "", i = 0;
  while (i < px.length) {
    let j = i; while (j < px.length && px[j] === px[i]) j++;
    out += px[i].toString(16) + (j - i).toString(36).padStart(2, "0"); i = j;
  }
  return out;
}
export function decodePx(s: string, size: number): Uint8Array | null {
  if (typeof s !== "string" || s.length % 3) return null;
  const px = new Uint8Array(size * size); let at = 0;
  for (let i = 0; i < s.length; i += 3) {
    const c = parseInt(s[i], 16), n = parseInt(s.slice(i + 1, i + 3), 36);
    if (!Number.isFinite(c) || !Number.isFinite(n) || n < 1 || c > MAX_COLORS || at + n > px.length) return null;
    px.fill(c, at, at + n); at += n;
  }
  return at === px.length ? px : null;
}

export function toJSON(a: Avatar): AvatarJSON { return { v: 2, size: a.size, palette: a.palette, px: encodePx(a.px) }; }
export function fromJSON(o: unknown): Avatar | null {
  const r = o as Partial<AvatarJSON> | null;
  if (!r || r.v !== 2 || !validSize(r.size) || !Array.isArray(r.palette) || typeof r.px !== "string") return null;
  const palette = DEFAULT_PALETTE.map((d, i) => (typeof r.palette![i] === "string" && HEX.test(r.palette![i]) ? r.palette![i].toLowerCase() : d));
  const px = decodePx(r.px, r.size); return px ? { size: r.size, palette, px } : null;
}

/** one URL-safe string: size.pixels.palette */
export const serialize = (a: Avatar) => `${a.size}.${encodePx(a.px)}.${a.palette.map((c) => c.slice(1)).join("")}`;
export function parse(s: string | null | undefined): Avatar | null {
  if (!s) return null;
  const [size, rle, pal] = s.split(".");
  const n = Number(size); if (!validSize(n) || !rle || !pal || pal.length !== MAX_COLORS * 6 || !/^[0-9a-f]+$/i.test(pal)) return null;
  return fromJSON({ v: 2, size: n, px: rle, palette: Array.from({ length: MAX_COLORS }, (_, i) => "#" + pal.slice(i * 6, i * 6 + 6)) });
}

export function paint(ctx: CanvasRenderingContext2D, a: Avatar, scale = 1) {
  for (let y = 0; y < a.size; y++) for (let x = 0; x < a.size; x++) {
    const v = a.px[y * a.size + x]; if (!v) continue;
    ctx.fillStyle = a.palette[v - 1]; ctx.fillRect(x * scale, y * scale, scale, scale);
  }
}
/** a PNG data URL of the drawing at an integer scale (nearest neighbour, transparent background) */
export function pngOf(a: Avatar, scale: number): string {
  const c = document.createElement("canvas"); c.width = c.height = a.size * scale; paint(c.getContext("2d")!, a, scale); return c.toDataURL("image/png");
}
/** the small portrait kept in the profile and shown on leaderboards (about 64 px) */
export const thumbOf = (a: Avatar) => pngOf(a, Math.max(2, Math.ceil(64 / a.size)));

export const cleanName = (s: string) => s.replace(/[^A-Za-z0-9_\-]/g, "").slice(0, 20);

/** nearest-neighbour resample, so changing the grid size keeps your drawing */
export function resize(a: Avatar, size: number): Avatar {
  const px = new Uint8Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) px[y * size + x] = a.px[Math.floor((y * a.size) / size) * a.size + Math.floor((x * a.size) / size)];
  return { size, palette: [...a.palette], px };
}
