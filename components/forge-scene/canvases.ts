/* Canvas-drawn faces: the orbiting cards and the Macintosh's screen. */
import { frameUrl, SPRITES, type SpriteName } from "@/lib/sprites";

export type CardSpec =
  | { kind: "win"; sprite: SpriteName; title: string; sub: string }
  | { kind: "slot"; sprite: SpriteName; big: string; small: string }
  | { kind: "cam"; sprite: SpriteName; id: string; label: string }
  | { kind: "term"; title: string; lines: string[] };

/** Card size in design units. Every card is the same size, so the ring reads as one system. */
export const CARD_W = 180, CARD_H = 112;
const RES = 3;

const GREEN = "#3dff7a", INK = "#dff2e4", MUTED = "#8fa397", RED = "#ff4d4d";
const PIXEL = "'Pixelify Sans Variable', monospace", LABEL = "'Silkscreen', monospace", MONO = "'JetBrains Mono Variable', monospace";

const images = new Map<string, HTMLImageElement>();
export async function loadSprites(names: SpriteName[]) {
  await Promise.all(names.flatMap((name) => Array.from({ length: SPRITES[name].frames }, (_, f) => {
    const img = new Image();
    img.src = frameUrl(name, f);
    images.set(`${name}:${f}`, img);
    return img.decode().catch(() => {});
  })));
}
export async function loadFonts() {
  if (!document.fonts) return;
  await Promise.all([`700 20px ${PIXEL}`, `600 20px ${PIXEL}`, `400 10px ${LABEL}`, `700 10px ${LABEL}`, `500 11px ${MONO}`].map((f) => document.fonts.load(f).catch(() => [])));
}

function sprite(g: CanvasRenderingContext2D, name: SpriteName, x: number, y: number, size: number, t: number, fps = 4) {
  const img = images.get(`${name}:${Math.floor(t * fps) % SPRITES[name].frames}`);
  if (!img || !img.complete || !img.naturalWidth) return;
  g.imageSmoothingEnabled = false;
  g.drawImage(img, x, y, size, size);
}

/** Shrinks the font until the text fits, so long labels never spill out of a card. */
function fit(g: CanvasRenderingContext2D, text: string, weight: number, size: number, family: string, max: number) {
  let s = size;
  do g.font = `${weight} ${s}px ${family}`; while (g.measureText(text).width > max && --s > 7);
}

function wrap(g: CanvasRenderingContext2D, text: string, max: number) {
  const lines: string[] = [""];
  for (const word of text.split(" ")) {
    const next = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word;
    if (g.measureText(next).width > max && lines[lines.length - 1]) lines.push(word); else lines[lines.length - 1] = next;
  }
  return lines.slice(0, 2);
}

function scanlines(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = "rgba(0,0,0,.22)";
  for (let y = 0; y < h; y += 3) g.fillRect(0, y, w, 1);
}

function titleBar(g: CanvasRenderingContext2D, title: string, icon: SpriteName, t: number) {
  const grad = g.createLinearGradient(0, 0, CARD_W, 0);
  grad.addColorStop(0, "#084421"); grad.addColorStop(1, "#1ba74b");
  g.fillStyle = grad; g.fillRect(2, 2, CARD_W - 4, 21);
  sprite(g, icon, 7, 6, 13, t);
  g.fillStyle = "#d8ffe4"; g.textAlign = "left"; g.textBaseline = "middle";
  fit(g, title, 700, 9, LABEL, 108); g.fillText(title, 25, 13.5);
  g.strokeStyle = "rgba(216,255,228,.75)"; g.lineWidth = 1;
  for (let i = 0; i < 3; i++) g.strokeRect(CARD_W - 40 + i * 12 + 0.5, 8.5, 8, 8);
  g.fillStyle = "rgba(216,255,228,.75)";
  g.fillRect(CARD_W - 38, 14, 5, 1);
}

export function drawCard(c: HTMLCanvasElement, spec: CardSpec, t: number) {
  if (c.width !== CARD_W * RES) { c.width = CARD_W * RES; c.height = CARD_H * RES; }
  const g = c.getContext("2d")!;
  g.setTransform(RES, 0, 0, RES, 0, 0);
  const screen = spec.kind === "cam" || spec.kind === "term";
  g.fillStyle = screen ? "#04120a" : "#111815";
  g.fillRect(0, 0, CARD_W, CARD_H);
  g.textBaseline = "middle";

  if (spec.kind === "win") {
    titleBar(g, `${spec.title.toLowerCase()}.exe`.toUpperCase(), spec.sprite, t);
    sprite(g, spec.sprite, 13, 42, 48, t);
    g.textAlign = "left"; g.fillStyle = INK;
    fit(g, spec.title, 700, 23, PIXEL, 98); g.fillText(spec.title, 72, 50);
    g.fillStyle = MUTED; g.font = `500 11px ${MONO}`;
    wrap(g, spec.sub, 98).forEach((l, i) => g.fillText(l, 72, 71 + i * 15));
  } else if (spec.kind === "slot") {
    titleBar(g, `${spec.small}.inv`.toUpperCase(), spec.sprite, t);
    g.fillStyle = "#060b09"; g.fillRect(14, 38, 60, 60);
    g.fillStyle = "#2c3a33"; g.fillRect(14, 96, 60, 2); g.fillRect(72, 38, 2, 60);
    sprite(g, spec.sprite, 20, 44, 48, t);
    g.textAlign = "left"; g.fillStyle = "#fff";
    fit(g, spec.big, 700, 30, PIXEL, 86); g.fillText(spec.big, 86, 62);
    g.fillStyle = MUTED; fit(g, spec.small.toUpperCase(), 400, 10, LABEL, 86); g.fillText(spec.small.toUpperCase(), 86, 86);
  } else if (spec.kind === "cam") {
    const v = g.createRadialGradient(CARD_W / 2, CARD_H / 2, 5, CARD_W / 2, CARD_H / 2, 110);
    v.addColorStop(0, "#0d2e1a"); v.addColorStop(1, "#030b06");
    g.fillStyle = v; g.fillRect(0, 0, CARD_W, CARD_H);
    sprite(g, spec.sprite, CARD_W / 2 - 26, 28, 52, t, 6);
    scanlines(g, CARD_W, CARD_H);
    g.fillStyle = GREEN; g.font = `700 10px ${LABEL}`;
    g.textAlign = "left"; g.fillText(spec.id, 17, 17); g.fillText(spec.label, 17, CARD_H - 15);
    g.textAlign = "right"; g.fillText("REC", CARD_W - 17, 17);
    if (Math.floor(t * 1.7) % 2 === 0) { g.fillStyle = RED; g.beginPath(); g.arc(CARD_W - 47, 17, 3.5, 0, 7); g.fill(); }
    g.strokeStyle = GREEN; g.lineWidth = 2;
    const corner = (x: number, y: number, dx: number, dy: number) => { g.beginPath(); g.moveTo(x + dx * 10, y); g.lineTo(x, y); g.lineTo(x, y + dy * 10); g.stroke(); };
    corner(7, 7, 1, 1); corner(CARD_W - 7, 7, -1, 1); corner(7, CARD_H - 7, 1, -1); corner(CARD_W - 7, CARD_H - 7, -1, -1);
  } else {
    titleBar(g, spec.title.toUpperCase(), "term", t);
    g.textAlign = "left"; g.font = `500 10.5px ${MONO}`; g.fillStyle = GREEN;
    g.shadowColor = GREEN; g.shadowBlur = 5;
    spec.lines.forEach((l, i) => g.fillText(l + (i === spec.lines.length - 1 && Math.floor(t * 2) % 2 ? "█" : ""), 11, 39 + i * 18));
    g.shadowBlur = 0;
    scanlines(g, CARD_W, CARD_H);
  }

  g.strokeStyle = "rgba(61,255,122,.6)"; g.lineWidth = 2; g.strokeRect(1, 1, CARD_W - 2, CARD_H - 2);
}

export const SCREEN_W = 640, SCREEN_H = 464;

/** `boot` runs 0 → 1 once on load: the tube warms up from a line, then the picture arrives. */
export function drawScreen(c: HTMLCanvasElement, t: number, boot: number) {
  if (c.width !== SCREEN_W) { c.width = SCREEN_W; c.height = SCREEN_H; }
  const g = c.getContext("2d")!;
  const W = SCREEN_W, H = SCREEN_H;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
  if (boot <= 0) return;
  if (boot < 0.35) {
    // a bright line that opens into a dim, warming tube
    const k = boot / 0.35, w = W * Math.min(1, k * 1.6), open = Math.max(0, k - 0.5) * 2, h = Math.max(4, H * open);
    g.globalAlpha = 1 - open * 0.85; g.fillStyle = GREEN; g.fillRect((W - w) / 2, (H - h) / 2, w, h); g.globalAlpha = 1;
    return;
  }
  const v = g.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, W * 0.66);
  v.addColorStop(0, "#0c3019"); v.addColorStop(1, "#020a05");
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.textBaseline = "middle"; g.fillStyle = GREEN; g.shadowColor = GREEN; g.shadowBlur = 10;
  if (boot < 0.7) {
    g.textAlign = "left"; g.font = `500 24px ${MONO}`;
    ["FORGE180 ROM 1.0", "memory ........ ok", "mounting 180 days", "waking operator"].slice(0, 1 + Math.floor((boot - 0.35) / 0.09)).forEach((l, i) => g.fillText(l, 48, 80 + i * 44));
  } else {
    const sec = 872 + Math.floor(t), two = (n: number) => String(n).padStart(2, "0");
    g.font = `700 22px ${LABEL}`;
    g.textAlign = "left"; g.fillText(`REC ${two(Math.floor(sec / 3600))}:${two(Math.floor(sec / 60) % 60)}:${two(sec % 60)}`, 58, 42);
    if (Math.floor(t * 1.7) % 2 === 0) { g.fillStyle = RED; g.shadowColor = RED; g.beginPath(); g.arc(38, 42, 8, 0, 7); g.fill(); g.fillStyle = GREEN; g.shadowColor = GREEN; }
    g.textAlign = "right"; g.fillText("CAM 01", W - 30, 42);
    g.shadowBlur = 0; sprite(g, "eye", W / 2 - 64, 70, 128, t, 3); g.shadowBlur = 14;
    g.textAlign = "center";
    g.font = `700 126px ${PIXEL}`; g.fillText("FORGE180", W / 2, 270);
    g.font = `700 32px ${LABEL}`; g.fillText(`WATCHING YOU SHIP${Math.floor(t * 2) % 2 ? "_" : " "}`, W / 2, 358);
    g.font = `700 24px ${LABEL}`;
    g.textAlign = "left"; g.fillText("D001 > D180", 30, H - 34);
    for (let i = 0; i < 10; i++) { const x = W - 250 + i * 22; if (i < 3 + (Math.floor(t / 2) % 4)) g.fillRect(x, H - 45, 16, 22); else { g.strokeStyle = GREEN; g.lineWidth = 2; g.strokeRect(x, H - 45, 16, 22); } }
  }
  g.shadowBlur = 0;
  // a slow refresh band, then scanlines
  const band = ((t * 0.16) % 1.3) * H - H * 0.15;
  const b = g.createLinearGradient(0, band - 40, 0, band + 40);
  b.addColorStop(0, "rgba(61,255,122,0)"); b.addColorStop(0.5, "rgba(61,255,122,.07)"); b.addColorStop(1, "rgba(61,255,122,0)");
  g.fillStyle = b; g.fillRect(0, band - 40, W, 80);
  g.fillStyle = "rgba(0,0,0,.34)";
  for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 2);
}
