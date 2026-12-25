/*
 * The Pixel Dex: 96 collectible sprites, unlocked by finishing tasks (three are free, then one for every
 * two tasks you finish). Sixteen sprite types in six colourways. Same drawing engine as every icon in the app.
 */
import { PAL, type Pal, type SpriteName } from "@/lib/sprites";

export const DEX_TYPES: { sprite: SpriteName; name: string }[] = [
  { sprite: "cube", name: "Block" }, { sprite: "cam", name: "Camera" }, { sprite: "crt", name: "Monitor" }, { sprite: "gem", name: "Gem" },
  { sprite: "sword", name: "Blade" }, { sprite: "pick", name: "Pickaxe" }, { sprite: "floppy", name: "Floppy" }, { sprite: "chip", name: "Chip" },
  { sprite: "robot", name: "Bot" }, { sprite: "heart", name: "Heart" }, { sprite: "eye", name: "Eye" }, { sprite: "bug", name: "Bug" },
  { sprite: "key", name: "Key" }, { sprite: "potion", name: "Flask" }, { sprite: "trophy", name: "Cup" }, { sprite: "scroll", name: "Scroll" },
];
export const DEX_MARKS = ["I", "II", "III", "IV", "V", "VI"];
export const DEX_TOTAL = DEX_TYPES.length * DEX_MARKS.length;
const NEUTRAL = new Set(["k", "w", "s", "S", "d", "t", "T", "K", "H"]);

function hueShift(hex: string, deg: number) {
  const n = parseInt(hex.slice(1), 16), r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return hex;
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + deg + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [rr, gg, bb] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return "#" + [rr, gg, bb].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("");
}
const cache = new Map<number, Pal | undefined>();
/** the colourway for Mk I..VI: Mk I is the original art, the rest rotate every hue */
export function marksPal(mark: number): Pal | undefined {
  if (!mark) return undefined;
  if (cache.has(mark)) return cache.get(mark);
  const out: Pal = {}; for (const k of Object.keys(PAL)) if (!NEUTRAL.has(k)) out[k] = hueShift(PAL[k], mark * 55);
  cache.set(mark, out); return out;
}

export interface DexEntry { i: number; sprite: SpriteName; name: string; pal?: Pal }
export const DEX: DexEntry[] = Array.from({ length: DEX_TOTAL }, (_, i) => {
  const t = DEX_TYPES[i % DEX_TYPES.length], mark = Math.floor(i / DEX_TYPES.length);
  return { i, sprite: t.sprite, name: `${t.name} Mk ${DEX_MARKS[mark]}`, pal: marksPal(mark) };
});

export const dexUnlocked = (tasksDone: number) => Math.min(DEX_TOTAL, 3 + Math.floor(tasksDone / 2));
/** finished tasks until the next sprite unlocks (0 when the dex is complete) */
export const dexNextIn = (tasksDone: number) => (dexUnlocked(tasksDone) >= DEX_TOTAL ? 0 : 2 - (tasksDone % 2));
