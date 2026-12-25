import { RARITY_STYLE, type Rarity } from "@/lib/relics";

export interface CardData { name: string; title: string; titleRank: Rarity; rank: string; level: number; xp: number; streak: number; days: number; relics: number; lc: number }

const GREEN = "#3dff7a";

/** Draws a shareable operator card (900x500) onto a canvas and returns it as a PNG. */
export async function renderCard(d: CardData, face: string): Promise<Blob> {
  await Promise.all([document.fonts.load("700 40px 'Pixelify Sans Variable'"), document.fonts.load("700 12px Silkscreen"), document.fonts.load("500 14px 'JetBrains Mono Variable'")]).catch(() => {});
  const W = 900, H = 500, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d")!; g.imageSmoothingEnabled = false;
  g.fillStyle = "#060a07"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(61,255,122,.07)"; g.lineWidth = 1;
  for (let x = 0; x < W; x += 24) { g.beginPath(); g.moveTo(x + .5, 0); g.lineTo(x + .5, H); g.stroke(); }
  for (let y = 0; y < H; y += 24) { g.beginPath(); g.moveTo(0, y + .5); g.lineTo(W, y + .5); g.stroke(); }
  g.strokeStyle = GREEN; g.lineWidth = 4; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#060a07"; for (const [x, y] of [[10, 10], [W - 26, 10], [10, H - 26], [W - 26, H - 26]]) g.fillRect(x, y, 16, 16);
  // portrait
  const px = 40, py = 40, pw = 330, ph = 410;
  const grd = g.createRadialGradient(px + pw / 2, py + ph * .4, 10, px + pw / 2, py + ph * .4, ph * .8); grd.addColorStop(0, "#14301f"); grd.addColorStop(1, "#050a07");
  g.fillStyle = grd; g.fillRect(px, py, pw, ph);
  const img = new Image(); img.src = face; await img.decode().catch(() => {});
  if (img.width) { const s = Math.min(pw / img.width, ph / img.height); const w = img.width * s, h = img.height * s; g.drawImage(img, px + (pw - w) / 2, py + (ph - h) / 2, w, h); }
  g.fillStyle = "rgba(0,0,0,.22)"; for (let y = py; y < py + ph; y += 3) g.fillRect(px, y, pw, 1);
  g.strokeStyle = GREEN; g.lineWidth = 2;
  for (const [x, y, sx, sy] of [[px + 6, py + 6, 1, 1], [px + pw - 6, py + ph - 6, -1, -1]]) { g.beginPath(); g.moveTo(x, y + 14 * sy); g.lineTo(x, y); g.lineTo(x + 14 * sx, y); g.stroke(); }
  g.fillStyle = "#ff4d4d"; g.beginPath(); g.arc(px + 20, py + 22, 5, 0, 7); g.fill();
  g.fillStyle = GREEN; g.font = "700 11px Silkscreen"; g.fillText("REC  CAM 01", px + 32, py + 26);
  // text
  const x0 = 410;
  g.fillStyle = "#7fa58d"; g.font = "700 12px Silkscreen"; g.fillText("> OPERATOR", x0, 62);
  g.fillStyle = "#e8fbe9"; g.font = "700 54px 'Pixelify Sans Variable'"; let nm = d.name.toUpperCase(); while (g.measureText(nm).width > W - x0 - 40 && nm.length > 3) nm = nm.slice(0, -1);
  g.fillText(nm, x0, 118);
  g.fillStyle = RARITY_STYLE[d.titleRank].color; g.font = "600 25px 'Pixelify Sans Variable'"; g.fillText("◆ " + d.title, x0, 158);
  g.fillStyle = "#9fb3a8"; g.font = "500 14px 'JetBrains Mono Variable'"; g.fillText(`RANK  ${d.rank}  ·  LEVEL ${d.level}`, x0, 188);
  const stats: [string, string][] = [["XP", String(d.xp)], ["STREAK", `${d.streak} d`], ["DAYS CLEARED", `${d.days}/180`], ["RELICS", `${d.relics}/28`], ["LEETCODE", String(d.lc)], ["TITLE TIER", RARITY_STYLE[d.titleRank].label.toUpperCase()]];
  stats.forEach(([k, v], i) => {
    const cx = x0 + (i % 2) * 230, cy = 232 + Math.floor(i / 2) * 62;
    g.fillStyle = "#0d1812"; g.fillRect(cx, cy, 210, 50); g.strokeStyle = "#1c3a28"; g.lineWidth = 2; g.strokeRect(cx + 1, cy + 1, 208, 48);
    g.fillStyle = "#6f8f7b"; g.font = "700 10px Silkscreen"; g.fillText(k, cx + 12, cy + 19);
    g.fillStyle = GREEN; g.font = "700 26px 'Pixelify Sans Variable'"; g.fillText(v, cx + 12, cy + 42);
  });
  // footer
  let h = 7; for (const ch of d.name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  g.fillStyle = "#3b5a47"; for (let i = 0, x = x0; i < 30; i++) { const w = ((h >> (i % 24)) & 1) + 1 + (i % 3 === 0 ? 1 : 0); g.fillRect(x, 424, w * 2, 20); x += w * 2 + 3; }
  g.fillStyle = "#6f8f7b"; g.font = "700 10px Silkscreen"; g.fillText("FORGE180  ·  180 DAYS  ·  OPEN SOURCE", x0, 466);
  g.fillStyle = "rgba(0,0,0,.18)"; for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1);
  return new Promise((res) => c.toBlob((b) => res(b!), "image/png"));
}
