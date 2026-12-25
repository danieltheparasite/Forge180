"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { PixelAvatar } from "@/components/pixel-avatar";
import { Portrait } from "@/components/portrait";
import { Btn, Icon, Kbd, Label, Panel, RailBtn, Seg, type IconName } from "@/components/studio/ui";
import { DEFAULT_PALETTE, SIZES, blankAvatar, cleanName, cloneAvatar, fromJSON, isBlank, pngOf, resize, thumbOf, toJSON, type Avatar } from "@/lib/avatar";
import { renderCard } from "@/lib/card";
import { RARITY_STYLE } from "@/lib/relics";
import { rankOf, shareUrl } from "@/lib/share";
import { TITLES, earnedTitles, titleById, titleCtx } from "@/lib/titles";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

type Tool = "pencil" | "eraser" | "fill" | "pick" | "line" | "rect" | "ellipse";
const TOOLS: { id: Tool; label: string; key: string; icon: IconName; hint: string }[] = [
  { id: "pencil", label: "Pencil", key: "P", icon: "pencil", hint: "Paint squares. Right-click erases." },
  { id: "eraser", label: "Eraser", key: "E", icon: "eraser", hint: "Clear squares." },
  { id: "fill", label: "Fill", key: "F", icon: "fill", hint: "Flood a connected area." },
  { id: "pick", label: "Picker", key: "I", icon: "pick", hint: "Take a colour from the canvas." },
  { id: "line", label: "Line", key: "L", icon: "line", hint: "Drag a straight line." },
  { id: "rect", label: "Rectangle", key: "R", icon: "rect", hint: "Drag a rectangle. Toggle fill in Brush." },
  { id: "ellipse", label: "Ellipse", key: "O", icon: "ellipse", hint: "Drag an ellipse. Toggle fill in Brush." },
];
const ZOOMS = [6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40];
const RULER = 18;

const PRESETS: { name: string; colors: string[] }[] = [
  { name: "Forge", colors: DEFAULT_PALETTE },
  { name: "Complexion", colors: ["#fff0e6", "#f6cfb0", "#e8b894", "#d9a070", "#c68a5a", "#a96e43", "#8a5330", "#6b3b22", "#4d281a", "#2a160f", "#0d1210", "#f4fff4", "#ff4d4d", "#3dff7a", "#a77bff"] },
  { name: "Phosphor", colors: ["#050a07", "#0d1f14", "#0f3d22", "#145c32", "#1c8a47", "#2fbf63", "#3dff7a", "#7dffa5", "#b8ffd0", "#e8fff0", "#ffb02e", "#ff4d4d", "#38e1ff", "#f4fff4", "#1a2f24"] },
  { name: "Amber CRT", colors: ["#0a0600", "#1f1200", "#3d2400", "#5c3700", "#8a5200", "#b36b00", "#ffb02e", "#ffc760", "#ffdc99", "#fff0cc", "#ff7a1a", "#ff4d4d", "#ffe45e", "#fff8e8", "#2a1800"] },
  { name: "Handheld", colors: ["#0f380f", "#1d4a1a", "#306230", "#4a7c2f", "#6a9a3a", "#8bac0f", "#9bbc0f", "#b4cf3a", "#cfe07a", "#e6efb0", "#2b3a1a", "#566b2f", "#7d9444", "#a2b85f", "#e8f2c8"] },
  { name: "Slate", colors: ["#0b0e12", "#161b22", "#232a33", "#323b47", "#46515f", "#5f6b7a", "#8a96a6", "#b4bdc9", "#dfe5ec", "#ffffff", "#3a8dff", "#38e1ff", "#a77bff", "#ff4d4d", "#ffb02e"] },
  { name: "Dusk", colors: ["#14091f", "#2a1240", "#46185e", "#6a1f78", "#94277f", "#c2307c", "#ea4a6f", "#ff7a5c", "#ffa65c", "#ffd27a", "#ffefb8", "#6a4aff", "#38a0ff", "#38e1ff", "#fff7ea"] },
];

const toRgb = (h: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
const toHex = (r: number, g: number, b: number) => "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");

const line = (x0: number, y0: number, x1: number, y1: number) => {
  const out: [number, number][] = []; const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let err = dx + dy;
  for (;;) { out.push([x0, y0]); if (x0 === x1 && y0 === y1) break; const e2 = 2 * err; if (e2 >= dy) { err += dy; x0 += sx; } if (e2 <= dx) { err += dx; y0 += sy; } }
  return out;
};
const rectCells = (x0: number, y0: number, x1: number, y1: number, filled: boolean) => {
  const out: [number, number][] = []; const [a, b] = [Math.min(x0, x1), Math.max(x0, x1)], [c, d] = [Math.min(y0, y1), Math.max(y0, y1)];
  for (let y = c; y <= d; y++) for (let x = a; x <= b; x++) if (filled || x === a || x === b || y === c || y === d) out.push([x, y]);
  return out;
};
const ellipseCells = (x0: number, y0: number, x1: number, y1: number, filled: boolean) => {
  const [a, b] = [Math.min(x0, x1), Math.max(x0, x1)], [c, d] = [Math.min(y0, y1), Math.max(y0, y1)];
  const cx = (a + b) / 2, cy = (c + d) / 2, rx = (b - a + 1) / 2, ry = (d - c + 1) / 2;
  const inside = (x: number, y: number) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  const out: [number, number][] = [];
  for (let y = c; y <= d; y++) for (let x = a; x <= b; x++) if (inside(x, y) && (filled || !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1))) out.push([x, y]);
  return out;
};

/** A ruler strip that scrolls with the canvas. */
function Ruler({ size, cell, vertical, at }: { size: number; cell: number; vertical?: boolean; at: number | null }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, len = size * cell, dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = (vertical ? RULER : len) * dpr; c.height = (vertical ? len : RULER) * dpr; c.style.width = (vertical ? RULER : len) + "px"; c.style.height = (vertical ? len : RULER) + "px";
    const g = c.getContext("2d")!; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, c.width, c.height);
    if (at !== null) { g.fillStyle = "rgba(61,255,122,.22)"; vertical ? g.fillRect(0, at * cell, RULER, cell) : g.fillRect(at * cell, 0, cell, RULER); }
    g.strokeStyle = "rgba(150,190,165,.5)"; g.fillStyle = "rgba(150,190,165,.75)"; g.font = "8px 'JetBrains Mono Variable', monospace"; g.textBaseline = "top"; g.lineWidth = 1;
    for (let i = 0; i <= size; i++) {
      const p = Math.round(i * cell) + 0.5, major = i % 4 === 0, tl = major ? 9 : 4;
      g.beginPath(); if (vertical) { g.moveTo(RULER, p); g.lineTo(RULER - tl, p); } else { g.moveTo(p, RULER); g.lineTo(p, RULER - tl); } g.stroke();
      if (major && i < size) { if (vertical) { g.save(); g.translate(2, p + 2); g.fillText(String(i), 0, 0); g.restore(); } else g.fillText(String(i), p + 2, 1); }
    }
  }, [size, cell, vertical, at]);
  return <canvas ref={ref} aria-hidden className="block" />;
}

export default function Studio() {
  const { state, stats, ready, user, cloud, setProfile } = useStore();
  const cv = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const av = useRef<Avatar>(blankAvatar(24));
  const hist = useRef<Avatar[]>([]), redo = useRef<Avatar[]>([]);
  const drag = useRef<{ tool: Tool; erase: boolean; sx: number; sy: number; lx: number; ly: number } | null>(null);
  const pan = useRef<{ x: number; y: number; sl: number; st: number } | null>(null);
  const over = useRef<[number, number][]>([]);
  const cursor = useRef<[number, number] | null>(null);
  const space = useRef(false);
  const loaded = useRef(false);
  const userZoom = useRef(false);
  const [, bump] = useState(0);
  const [tool, setTool] = useState<Tool>("pencil");
  const [color, setColor] = useState(3);
  const [brush, setBrush] = useState(1);
  const [mirrorX, setMirrorX] = useState(true);
  const [mirrorY, setMirrorY] = useState(false);
  const [grid, setGrid] = useState(true);
  const [dither, setDither] = useState(false);
  const [filled, setFilled] = useState(false);
  const [bg, setBg] = useState<"check" | "dark" | "light">("check");
  const [cell, setCell] = useState(20);
  const [hover, setHover] = useState<[number, number] | null>(null);
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [saved, setSaved] = useState<"idle" | "dirty" | "saved">("idle");
  const [rev, setRev] = useState(0); // bumps on every edit so the autosave timer always re-arms
  const dirty = useCallback(() => { setSaved("dirty"); setRev((r) => r + 1); }, []);
  const [msg, setMsg] = useState("");
  const [panel, setPanel] = useState<"paint" | "identity">("paint");
  const [help, setHelp] = useState(false);
  const [hexDraft, setHexDraft] = useState<string | null>(null);
  const render = useCallback(() => bump((n) => n + 1), []);

  // ---------- canvas rendering
  const redraw = useCallback(() => {
    const c = cv.current; if (!c) return; const a = av.current, n = a.size, px = n * cell, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (c.width !== px * dpr) { c.width = c.height = px * dpr; c.style.width = c.style.height = px + "px"; }
    const g = c.getContext("2d")!; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const [b1, b2] = bg === "check" ? ["#17201b", "#111915"] : bg === "dark" ? ["#0d1410", "#0d1410"] : ["#eef3ef", "#dfe7e1"];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? b1 : b2; g.fillRect(x * cell, y * cell, cell, cell); const v = a.px[y * n + x]; if (v) { g.fillStyle = a.palette[v - 1]; g.fillRect(x * cell, y * cell, cell, cell); } }
    const cur = cursor.current;
    if (cur) { g.fillStyle = "rgba(61,255,122,.07)"; g.fillRect(cur[0] * cell, 0, cell, px); g.fillRect(0, cur[1] * cell, px, cell); }
    if (grid && cell >= 8) { for (let i = 1; i < n; i++) { g.fillStyle = i % 8 === 0 ? "rgba(120,170,140,.32)" : "rgba(120,170,140,.14)"; g.fillRect(i * cell, 0, 1, px); g.fillRect(0, i * cell, px, 1); } }
    g.setLineDash([4, 4]); g.strokeStyle = "rgba(255,176,46,.7)"; g.lineWidth = 1;
    if (mirrorX) { g.beginPath(); g.moveTo(px / 2, 0); g.lineTo(px / 2, px); g.stroke(); }
    if (mirrorY) { g.beginPath(); g.moveTo(0, px / 2); g.lineTo(px, px / 2); g.stroke(); }
    g.setLineDash([]);
    g.fillStyle = "rgba(61,255,122,.38)"; for (const [x, y] of over.current) g.fillRect(x * cell, y * cell, cell, cell);
    if (cur) { g.strokeStyle = "#3dff7a"; g.lineWidth = 1.5; g.strokeRect(cur[0] * cell + 0.75, cur[1] * cell + 0.75, cell - 1.5, cell - 1.5); }
  }, [cell, grid, mirrorX, mirrorY, bg]);
  useEffect(() => { redraw(); });

  // ---------- fit the canvas to the stage until the user zooms by hand
  const fit = useCallback(() => {
    const s = stage.current; if (!s) return;
    const m = s.clientWidth < 640 ? 20 : 56, avail = Math.min(s.clientWidth - RULER - m, s.clientHeight - RULER - m), want = Math.floor(avail / av.current.size);
    setCell(ZOOMS.filter((z) => z <= want).pop() ?? ZOOMS[0]);
  }, []);
  useEffect(() => { const s = stage.current!; const ro = new ResizeObserver(() => { if (!userZoom.current) fit(); }); ro.observe(s); fit(); return () => ro.disconnect(); }, [fit]);
  const zoom = (dir: 1 | -1) => { userZoom.current = true; setCell((c) => { const i = ZOOMS.indexOf(c); return ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, (i < 0 ? 5 : i) + dir))]; }); };
  const fitNow = () => { userZoom.current = false; fit(); };
  useEffect(() => {
    const s = stage.current!; const w = (e: WheelEvent) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoom(e.deltaY < 0 ? 1 : -1); };
    s.addEventListener("wheel", w, { passive: false }); return () => s.removeEventListener("wheel", w);
  }, []);

  // ---------- load the saved drawing
  useEffect(() => {
    if (!ready || loaded.current) return; loaded.current = true;
    const p = state.profile, a = fromJSON(p?.avatar); if (a) av.current = a;
    setName(p?.name ?? user?.username ?? ""); setBio(p?.bio ?? ""); fit(); render();
  }, [ready, state.profile, user, render, fit]);

  // ---------- editing primitives
  const snap = () => { hist.current.push(cloneAvatar(av.current)); if (hist.current.length > 100) hist.current.shift(); redo.current = []; };
  const changed = () => { dirty(); render(); };
  const put = (x: number, y: number, v: number, b = brush, d = false) => {
    const a = av.current, n = a.size, o = Math.floor((b - 1) / 2);
    for (let j = 0; j < b; j++) for (let i = 0; i < b; i++) {
      const px = x - o + i, py = y - o + j; if (px < 0 || py < 0 || px >= n || py >= n) continue;
      if (d && v && (px + py) % 2) continue;
      a.px[py * n + px] = v; if (mirrorX) a.px[py * n + (n - 1 - px)] = v; if (mirrorY) a.px[(n - 1 - py) * n + px] = v; if (mirrorX && mirrorY) a.px[(n - 1 - py) * n + (n - 1 - px)] = v;
    }
  };
  const flood = (x: number, y: number, v: number) => {
    const a = av.current, n = a.size, t = a.px[y * n + x]; if (t === v) return; const st = [[x, y]];
    while (st.length) { const [cx, cy] = st.pop()!; if (cx < 0 || cy < 0 || cx >= n || cy >= n || a.px[cy * n + cx] !== t) continue; a.px[cy * n + cx] = v; st.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]); }
  };
  const cellAt = (e: { clientX: number; clientY: number }): [number, number] => {
    const r = cv.current!.getBoundingClientRect(), n = av.current.size;
    return [Math.max(0, Math.min(n - 1, Math.floor(((e.clientX - r.left) / r.width) * n))), Math.max(0, Math.min(n - 1, Math.floor(((e.clientY - r.top) / r.height) * n)))];
  };
  const shape = (t: Tool, x0: number, y0: number, x1: number, y1: number) => (t === "line" ? line(x0, y0, x1, y1) : t === "rect" ? rectCells(x0, y0, x1, y1, filled) : ellipseCells(x0, y0, x1, y1, filled));
  const act = (t: Tool, x: number, y: number, erase: boolean) => {
    if (t === "pencil" || t === "eraser") put(x, y, erase || t === "eraser" ? 0 : color, brush, dither && t === "pencil" && !erase);
    else if (t === "fill") flood(x, y, erase ? 0 : color);
    else if (t === "pick") { const v = av.current.px[y * av.current.size + x]; if (v) { setColor(v); setTool("pencil"); } }
  };

  const down = (e: React.PointerEvent) => {
    if (space.current || e.button === 1) { e.preventDefault(); const s = stage.current!; pan.current = { x: e.clientX, y: e.clientY, sl: s.scrollLeft, st: s.scrollTop }; cv.current!.setPointerCapture(e.pointerId); return; }
    e.preventDefault(); cv.current!.setPointerCapture(e.pointerId); cv.current!.focus();
    const [x, y] = cellAt(e), erase = e.button === 2; cursor.current = [x, y];
    if (tool === "pick") { act("pick", x, y, false); redraw(); return; }
    snap(); drag.current = { tool, erase, sx: x, sy: y, lx: x, ly: y }; act(tool, x, y, erase); changed();
  };
  const move = (e: React.PointerEvent) => {
    if (pan.current) { const s = stage.current!, p = pan.current; s.scrollLeft = p.sl - (e.clientX - p.x); s.scrollTop = p.st - (e.clientY - p.y); return; }
    const [x, y] = cellAt(e); const prev = cursor.current; cursor.current = [x, y]; const d = drag.current;
    if (!prev || prev[0] !== x || prev[1] !== y) setHover([x, y]);
    if (d) {
      if (d.tool === "pencil" || d.tool === "eraser") { for (const [px, py] of line(d.lx, d.ly, x, y)) put(px, py, d.erase || d.tool === "eraser" ? 0 : color, brush, dither && d.tool === "pencil" && !d.erase); d.lx = x; d.ly = y; dirty(); }
      else if (d.tool === "line" || d.tool === "rect" || d.tool === "ellipse") over.current = shape(d.tool, d.sx, d.sy, x, y);
    }
    redraw();
  };
  const up = (e: React.PointerEvent) => {
    if (pan.current) { pan.current = null; return; }
    const d = drag.current; if (!d) return; const [x, y] = cellAt(e);
    if (d.tool === "line" || d.tool === "rect" || d.tool === "ellipse") for (const [px, py] of shape(d.tool, d.sx, d.sy, x, y)) put(px, py, d.erase ? 0 : color, d.tool === "line" ? brush : 1);
    over.current = []; drag.current = null; changed();
  };
  const leave = () => { if (drag.current || pan.current) return; cursor.current = null; setHover(null); redraw(); };

  const undo = () => { const p = hist.current.pop(); if (!p) return; redo.current.push(cloneAvatar(av.current)); av.current = p; changed(); };
  const redoIt = () => { const p = redo.current.pop(); if (!p) return; hist.current.push(cloneAvatar(av.current)); av.current = p; changed(); };
  const flipH = () => { snap(); const a = av.current, n = a.size; for (let y = 0; y < n; y++) for (let x = 0; x < n / 2; x++) { const i = y * n + x, j = y * n + n - 1 - x, t = a.px[i]; a.px[i] = a.px[j]; a.px[j] = t; } changed(); };
  const flipV = () => { snap(); const a = av.current, n = a.size; for (let y = 0; y < n / 2; y++) for (let x = 0; x < n; x++) { const i = y * n + x, j = (n - 1 - y) * n + x, t = a.px[i]; a.px[i] = a.px[j]; a.px[j] = t; } changed(); };
  const nudge = (dx: number, dy: number) => { snap(); const a = av.current, n = a.size, px = new Uint8Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const sx = x - dx, sy = y - dy; if (sx >= 0 && sy >= 0 && sx < n && sy < n) px[y * n + x] = a.px[sy * n + sx]; } a.px = px; changed(); };
  const outline = () => {
    const a = av.current, n = a.size; if (isBlank(a)) return; snap(); const src = a.px.slice();
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (src[y * n + x]) continue; const o = (dx: number, dy: number) => { const xx = x + dx, yy = y + dy; return xx >= 0 && yy >= 0 && xx < n && yy < n && src[yy * n + xx] > 0; }; if (o(1, 0) || o(-1, 0) || o(0, 1) || o(0, -1)) a.px[y * n + x] = color; }
    changed();
  };
  const clear = () => { if (isBlank(av.current)) return; snap(); av.current.px.fill(0); changed(); };
  const setSize = (n: number) => { if (n === av.current.size) return; snap(); av.current = resize(av.current, n); cursor.current = null; if (!userZoom.current) setTimeout(fit, 0); changed(); };
  const setSwatch = (hex: string) => { if (!/^#[0-9a-f]{6}$/i.test(hex)) return; snap(); av.current.palette[color - 1] = hex.toLowerCase(); changed(); };
  const applyPreset = (name: string) => { const p = PRESETS.find((x) => x.name === name); if (!p) return; snap(); av.current.palette = [...p.colors]; changed(); };

  // ---------- keyboard
  useEffect(() => {
    const kd = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement; if (t.closest("input,textarea,select") && !(t instanceof HTMLCanvasElement)) return;
      if (e.key === " ") space.current = true;
      if (e.key === "Escape") { setHelp(false); return; }
      const meta = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
      if (meta && k === "z") { e.preventDefault(); e.shiftKey ? redoIt() : undo(); return; }
      if (meta && k === "y") { e.preventDefault(); redoIt(); return; }
      if (meta || e.altKey) return;
      const m: Record<string, Tool> = { p: "pencil", e: "eraser", f: "fill", i: "pick", l: "line", r: "rect", o: "ellipse" };
      if (m[k]) { setTool(m[k]); return; }
      if (k === "m") { e.shiftKey ? setMirrorY((v) => !v) : setMirrorX((v) => !v); }
      else if (k === "g") setGrid((v) => !v); else if (k === "d") setDither((v) => !v); else if (k === "x") setFilled((v) => !v);
      else if (k === "?" || k === "/") setHelp((v) => !v);
      else if (k === "=" || k === "+") zoom(1); else if (k === "-") zoom(-1); else if (k === "0") fitNow();
      else if (k === "[") setBrush((b) => Math.max(1, b - 1)); else if (k === "]") setBrush((b) => Math.min(3, b + 1));
      else if (/^[1-9]$/.test(e.key)) setColor(+e.key);
      else if (t instanceof HTMLCanvasElement && e.key.startsWith("Arrow")) {
        e.preventDefault(); const n = av.current.size, [cx, cy] = cursor.current ?? [0, 0]; cursor.current = [Math.max(0, Math.min(n - 1, cx + (e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0))), Math.max(0, Math.min(n - 1, cy + (e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0)))]; setHover(cursor.current); redraw();
      } else if (t instanceof HTMLCanvasElement && (e.key === " " || e.key === "Enter") && cursor.current) { e.preventDefault(); snap(); act(tool, cursor.current[0], cursor.current[1], false); changed(); }
    };
    const ku = (e: KeyboardEvent) => { if (e.key === " ") space.current = false; };
    window.addEventListener("keydown", kd); window.addEventListener("keyup", ku); return () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); };
  });

  // ---------- save and share
  const ctx = useMemo(() => titleCtx(state, stats), [state, stats]);
  const earned = useMemo(() => new Set(earnedTitles({ ...ctx, hasAvatar: true }).map((t) => t.id)), [ctx]);
  const title = titleById(state.profile?.title);
  const save = useCallback((extra?: Partial<NonNullable<typeof state.profile>>) => {
    const a = av.current;
    setProfile({ avatar: isBlank(a) ? undefined : (toJSON(a) as unknown as Record<string, number>), thumb: isBlank(a) ? undefined : thumbOf(a), name: cleanName(name) || undefined, bio: bio.slice(0, 140), ...extra });
    setSaved("saved");
  }, [name, bio, setProfile]);
  useEffect(() => { if (saved !== "dirty") return; const t = setTimeout(() => save(), 1200); return () => clearTimeout(t); }, [rev, saved, save]);

  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(""), 2200); };
  const shared = () => ({ name: cleanName(name) || "operator", avatar: av.current, title: title.id, level: stats.level, xp: stats.xp, streak: stats.streak, days: Math.max(stats.cleared.p1, stats.cleared.p2), relics: ctx.owned, lc: stats.lcSolved });
  const rel = () => shareUrl("", shared());
  const copy = async () => { save(); try { await navigator.clipboard.writeText(location.origin + rel()); flash("Link copied"); } catch { flash("Copy failed"); } };
  const exportPng = (scale: number) => { const l = document.createElement("a"); l.href = pngOf(av.current, scale); l.download = `forge180-${cleanName(name) || "avatar"}-${av.current.size * scale}.png`; l.click(); flash(`PNG ${av.current.size * scale}px saved`); };
  const downloadCard = async () => {
    const d = shared(), blob = await renderCard({ name: d.name, title: title.name, titleRank: title.rank, rank: rankOf(d.level), level: d.level, xp: d.xp, streak: d.streak, days: d.days, relics: d.relics, lc: d.lc }, pngOf(d.avatar, Math.max(4, Math.floor(360 / d.avatar.size))));
    const l = document.createElement("a"); l.href = URL.createObjectURL(blob); l.download = `forge180-${d.name}.png`; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5000); flash("Card saved");
  };

  const a = av.current, blank = isBlank(a), view = cloneAvatar(a);
  const cur = TOOLS.find((t) => t.id === tool)!;
  const [r, gC, b] = toRgb(a.palette[color - 1]);
  const used = useMemo(() => { const u = new Set<number>(); a.px.forEach((v) => v && u.add(v)); return u; }, [a.px, saved]); // eslint-disable-line react-hooks/exhaustive-deps
  const hv = hover ? a.px[hover[1] * a.size + hover[0]] : 0;
  const stageBg = { backgroundColor: "#080c0a", backgroundImage: "radial-gradient(rgba(120,170,140,.16) 1px, transparent 1px)", backgroundSize: "16px 16px" };

  return (
    <AppShell wide>
      {/* command bar */}
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 border border-border bg-card px-3 py-2">
        <div className="flex items-baseline gap-2"><h1 className="text-[22px] leading-none">Studio</h1><span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">operator avatar · {a.size}×{a.size}</span></div>
        <div className="flex items-center gap-1.5">
          <Btn icon="undo" onClick={undo} disabled={!hist.current.length} title="Undo (Ctrl+Z)">Undo</Btn>
          <Btn icon="redo" onClick={redoIt} disabled={!redo.current.length} title="Redo (Ctrl+Shift+Z)">Redo</Btn>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-muted-foreground" aria-live="polite">{msg ? <span className="text-accent">{msg}</span> : saved === "dirty" ? "Saving…" : saved === "saved" ? <span className="inline-flex items-center gap-1"><Icon name="check" size={12} className="text-accent" />Saved on this device</span> : "Autosaves as you draw"}</span>
          <Btn icon="keys" onClick={() => setHelp(true)} title="Keyboard shortcuts (?)">Shortcuts</Btn>
          <Btn variant="primary" icon="link" onClick={copy} disabled={blank}>Share</Btn>
        </div>
      </div>

      <div className="grid items-stretch gap-px border border-border bg-border lg:h-[min(calc(100vh-190px),860px)] lg:min-h-[560px] lg:grid-cols-[48px_minmax(0,1fr)_330px]">
        {/* tool rail */}
        <div className="flex gap-0.5 overflow-x-auto bg-card p-1.5 lg:flex-col lg:overflow-visible" role="toolbar" aria-label="Tools" aria-orientation="vertical">
          {TOOLS.map((t) => <RailBtn key={t.id} icon={t.icon} label={t.label} keys={t.key} active={tool === t.id} onClick={() => setTool(t.id)} />)}
          <span className="mx-1 my-1 w-px self-stretch bg-border lg:mx-0 lg:h-px lg:w-auto lg:self-auto" />
          <RailBtn icon="mirrorX" label="Mirror horizontally" keys="M" active={mirrorX} onClick={() => setMirrorX((v) => !v)} />
          <RailBtn icon="mirrorY" label="Mirror vertically" keys="⇧M" active={mirrorY} onClick={() => setMirrorY((v) => !v)} />
          <RailBtn icon="dither" label="Dither pencil" keys="D" active={dither} onClick={() => setDither((v) => !v)} />
          <RailBtn icon="grid" label="Pixel grid" keys="G" active={grid} onClick={() => setGrid((v) => !v)} />
        </div>

        {/* stage */}
        <div className="flex min-h-0 min-w-0 flex-col bg-card">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-border px-3 py-1.5">
            <div className="flex items-center gap-2"><span className="font-label text-[9px] uppercase tracking-[.14em] text-muted-foreground" style={{ fontFamily: "Silkscreen, monospace" }}>Grid</span><Seg label="Canvas size" value={a.size} onChange={setSize} options={SIZES.map((s) => ({ v: s as number, l: s, t: `${s} by ${s}` }))} /></div>
            <div className="flex items-center gap-1">
              <button onClick={() => zoom(-1)} aria-label="Zoom out" className="grid h-7 w-7 place-items-center border border-border text-muted-foreground hover:bg-muted hover:text-foreground"><Icon name="minus" size={14} /></button>
              <span className="w-[44px] text-center font-mono text-[11px] tabular-nums">{cell}px</span>
              <button onClick={() => zoom(1)} aria-label="Zoom in" className="grid h-7 w-7 place-items-center border border-border text-muted-foreground hover:bg-muted hover:text-foreground"><Icon name="plus" size={14} /></button>
              <button onClick={fitNow} aria-label="Fit to window" title="Fit (0)" className="ml-1 grid h-7 w-7 place-items-center border border-border text-muted-foreground hover:bg-muted hover:text-foreground"><Icon name="fit" size={14} /></button>
            </div>
            <div className="ml-auto flex items-center gap-2"><span className="font-label text-[9px] uppercase tracking-[.14em] text-muted-foreground" style={{ fontFamily: "Silkscreen, monospace" }}>Backdrop</span><Seg label="Backdrop" value={bg} onChange={setBg} options={[{ v: "check", l: "Check" }, { v: "dark", l: "Dark" }, { v: "light", l: "Light" }]} /></div>
          </div>

          <div ref={stage} className="relative h-[60vh] min-h-[360px] overflow-auto lg:h-auto lg:min-h-0 lg:flex-1" style={stageBg}>
            <div className="grid min-h-full min-w-full place-items-center p-2 sm:p-6">
              <div className="grid shadow-[0_24px_60px_-20px_rgba(0,0,0,.9)]" style={{ gridTemplateColumns: `${RULER}px auto`, gridTemplateRows: `${RULER}px auto`, background: "#0a100d", outline: "1px solid rgba(120,170,140,.35)" }}>
                <div style={{ borderRight: "1px solid rgba(120,170,140,.25)", borderBottom: "1px solid rgba(120,170,140,.25)" }} />
                <Ruler size={a.size} cell={cell} at={hover ? hover[0] : null} />
                <Ruler size={a.size} cell={cell} vertical at={hover ? hover[1] : null} />
                <canvas ref={cv} tabIndex={0} aria-label={`Drawing canvas, ${a.size} by ${a.size}. Arrow keys move, space paints.`}
                  onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={leave} onContextMenu={(e) => e.preventDefault()}
                  className="block touch-none outline-none focus-visible:ring-1 focus-visible:ring-accent" style={{ imageRendering: "pixelated", cursor: tool === "pick" ? "copy" : "crosshair" }} />
              </div>
            </div>
          </div>

          <div className="flex h-7 items-center gap-4 overflow-x-auto whitespace-nowrap border-t border-border px-3 font-mono text-[10.5px] text-muted-foreground">
            <span className="w-[68px] tabular-nums text-foreground">{hover ? `X ${String(hover[0]).padStart(2, "0")}  Y ${String(hover[1]).padStart(2, "0")}` : "X --  Y --"}</span>
            <span className="inline-flex items-center gap-1.5"><i className="inline-block h-2.5 w-2.5 border border-border" style={{ background: hv ? a.palette[hv - 1] : "transparent" }} />{hover ? (hv ? a.palette[hv - 1] : "empty") : ""}</span>
            <span className="text-foreground">{cur.label}</span><span className="hidden md:inline">{cur.hint}</span>
            <span className="ml-auto hidden sm:inline">{a.size}×{a.size} · {cell}px squares{mirrorX ? " · mirror X" : ""}{mirrorY ? " · mirror Y" : ""}{dither ? " · dither" : ""}</span>
          </div>
        </div>

        {/* inspector */}
        <aside className="flex min-h-0 min-w-0 flex-col gap-px overflow-y-auto bg-border" aria-label="Inspector">
          <div className="bg-card p-3">
            <Label right={<span className="normal-case tracking-normal text-muted-foreground" style={{ fontFamily: "inherit" }}>live</span>}>Preview</Label>
            <div className="flex items-end gap-3">
              <PixelAvatar avatar={view} size={96} className="border border-border bg-[hsl(var(--screen))]" />
              <PixelAvatar avatar={view} size={48} className="border border-border bg-[hsl(var(--screen))]" />
              <PixelAvatar avatar={view} size={24} className="border border-border bg-[hsl(var(--screen))]" />
              <div className="ml-auto flex min-w-0 max-w-[120px] items-center gap-2 border border-border p-1.5"><Portrait thumb={blank ? null : thumbOf(a)} size={28} /><div className="min-w-0"><div className="truncate font-pixel text-[13px] leading-none">{cleanName(name) || "operator"}</div><div className="mt-1 truncate text-[8px] uppercase tracking-wider text-muted-foreground">{title.name}</div></div></div>
            </div>
          </div>

          <div role="tablist" className="grid grid-cols-2 bg-card">
            {([["paint", "Paint"], ["identity", "Identity"]] as const).map(([id, l]) => <button key={id} role="tab" aria-selected={panel === id} onClick={() => setPanel(id)} className={cn("h-9 border-b-2 font-mono text-[11.5px] transition-colors", panel === id ? "border-accent text-accent" : "border-transparent text-muted-foreground hover:text-foreground")}>{l}</button>)}
          </div>

          {panel === "paint" ? (
            <div className="space-y-px bg-border">
              <div className="bg-card p-3">
                <Label right={<span className="normal-case tracking-normal" style={{ fontFamily: "inherit" }}>#{color}</span>}>Colour</Label>
                <div className="flex items-start gap-3">
                  <div className="h-[58px] w-[58px] shrink-0 border border-border" style={{ background: a.palette[color - 1], boxShadow: "inset 0 0 0 2px rgba(0,0,0,.35)" }} />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <input value={hexDraft ?? a.palette[color - 1]} aria-label="Hex colour" spellCheck={false} maxLength={7} onChange={(e) => { setHexDraft(e.target.value); const v = e.target.value.startsWith("#") ? e.target.value : "#" + e.target.value; if (/^#[0-9a-f]{6}$/i.test(v)) setSwatch(v); }} onBlur={() => setHexDraft(null)}
                      className="h-7 w-full border border-border bg-field px-2 font-mono text-[12px] uppercase outline-none focus:border-accent" />
                    {([["R", r, 0], ["G", gC, 1], ["B", b, 2]] as const).map(([l, v, ch]) => {
                      const lo = [r, gC, b].map((x, i) => (i === ch ? 0 : x)), hi = [r, gC, b].map((x, i) => (i === ch ? 255 : x));
                      return <label key={l} className="flex items-center gap-2"><span className="w-3 font-mono text-[10px] text-muted-foreground">{l}</span>
                        <input type="range" min={0} max={255} value={v} aria-label={`${l} channel`} onChange={(e) => { const n = [r, gC, b]; n[ch] = +e.target.value; setSwatch(toHex(n[0], n[1], n[2])); }} className="lab-range h-4 min-w-0 flex-1" style={{ background: `linear-gradient(90deg, rgb(${lo}), rgb(${hi})) center/100% 4px no-repeat` }} />
                        <span className="w-7 text-right font-mono text-[10px] tabular-nums text-muted-foreground">{v}</span></label>;
                    })}
                  </div>
                </div>
              </div>

              <div className="bg-card p-3">
                <Label right={<select aria-label="Palette preset" value="" onChange={(e) => { if (e.target.value) applyPreset(e.target.value); }} className="h-6 border border-border bg-field px-1 font-mono text-[10px] normal-case tracking-normal text-foreground outline-none focus:border-accent" style={{ fontFamily: "inherit" }}><option value="">Presets…</option>{PRESETS.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}</select>}>Palette</Label>
                <div className="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label="Colour">
                  {a.palette.map((c, i) => (
                    <button key={i} role="radio" aria-checked={color === i + 1} aria-label={`Colour ${i + 1} ${c}`} title={`${i + 1 <= 9 ? `${i + 1} · ` : ""}${c}`} onClick={() => { setColor(i + 1); if (tool === "eraser" || tool === "pick") setTool("pencil"); }}
                      className={cn("relative aspect-square border transition-transform hover:scale-[1.06]", color === i + 1 ? "z-10 border-foreground outline outline-2 outline-offset-1 outline-accent" : "border-border")} style={{ background: c }}>
                      {used.has(i + 1) && <span className="absolute bottom-0.5 right-0.5 h-1 w-1 bg-black/55 ring-1 ring-white/50" />}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[10.5px] leading-snug text-muted-foreground">Editing a swatch repaints every square that uses it. A dot marks colours in use. Keys 1 to 9 select.</p>
              </div>

              <div className="bg-card p-3">
                <Label>Brush</Label>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Seg label="Brush size" value={brush} onChange={setBrush} options={[1, 2, 3].map((v) => ({ v, l: `${v}px`, t: `Brush ${v}` }))} />
                  <Btn active={filled} onClick={() => setFilled((v) => !v)} title="Fill shapes (X)">Fill shapes</Btn>
                </div>
              </div>

              <div className="bg-card p-3">
                <Label>Canvas</Label>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Btn icon="flipH" onClick={flipH} title="Flip horizontally">Flip H</Btn>
                  <Btn icon="flipV" onClick={flipV} title="Flip vertically">Flip V</Btn>
                  <Btn icon="outline" onClick={outline} disabled={blank} title="Outline the drawing with the selected colour">Outline</Btn>
                  <Btn variant="danger" icon="trash" onClick={clear} disabled={blank}>Clear</Btn>
                </div>
                <div className="mt-2.5 flex items-center gap-3">
                  <span className="text-[10px] uppercase tracking-[.14em] text-muted-foreground" style={{ fontFamily: "Silkscreen, monospace" }}>Nudge</span>
                  <div className="inline-grid grid-cols-3 gap-px border border-border bg-border">
                    {([[null], ["upA", 0, -1], [null], ["left", -1, 0], [null], ["right", 1, 0], [null], ["downA", 0, 1], [null]] as const).map((c, i) => c[0] ? <button key={i} aria-label={`Nudge ${c[0]}`} onClick={() => nudge(c[1] as number, c[2] as number)} className="grid h-7 w-7 place-items-center bg-card text-muted-foreground hover:bg-muted hover:text-foreground"><Icon name={c[0] as IconName} size={13} /></button> : <span key={i} className="h-7 w-7 bg-card" />)}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-px bg-border">
              <div className="space-y-3 bg-card p-3">
                <label className="block"><Label>Callsign</Label><input value={name} maxLength={20} onChange={(e) => { setName(cleanName(e.target.value)); dirty(); }} placeholder="letters, numbers, _ and -" className="h-8 w-full border border-border bg-field px-2.5 font-mono text-[12px] outline-none focus:border-accent" /></label>
                <label className="block"><Label right={<span className="normal-case tracking-normal" style={{ fontFamily: "inherit" }}>{bio.length}/140</span>}>Bio</Label><textarea value={bio} maxLength={140} rows={2} onChange={(e) => { setBio(e.target.value); dirty(); }} placeholder="What are you building?" className="w-full resize-none border border-border bg-field px-2.5 py-2 font-mono text-[12px] outline-none focus:border-accent" /></label>
              </div>
              <div className="bg-card p-3">
                <Label right={<span className="normal-case tracking-normal" style={{ fontFamily: "inherit" }}>{earned.size}/{TITLES.length} earned</span>}>Title</Label>
                <div className="max-h-64 divide-y divide-border overflow-y-auto border border-border">
                  {TITLES.map((t) => { const ok = earned.has(t.id), on = title.id === t.id, rs = RARITY_STYLE[t.rank]; return (
                    <button key={t.id} disabled={!ok} onClick={() => save({ title: t.id })} aria-pressed={on} className={cn("flex w-full items-center gap-2.5 px-2.5 py-1.5 text-left transition-colors", ok && "hover:bg-muted", on && "bg-accent/10", !ok && "opacity-45")}>
                      <span className="h-2 w-2 shrink-0" style={{ background: ok ? rs.color : "hsl(var(--border))" }} />
                      <span className="min-w-0 flex-1"><span className="block truncate text-[12px] font-medium" style={{ color: ok ? rs.color : undefined }}>{ok ? t.name : "Locked title"}</span><span className="block truncate text-[10px] text-muted-foreground">{t.hint}</span></span>
                      {on && <Icon name="check" size={14} className="text-accent" />}
                    </button>); })}
                </div>
              </div>
              <div className="space-y-2.5 bg-card p-3">
                <Label>Share &amp; export</Label>
                <p className="text-[11px] leading-snug text-muted-foreground">The link carries your whole card, drawing included. Anyone can open it. No account needed.</p>
                <div className="grid grid-cols-2 gap-1.5">
                  <Btn variant="primary" icon="link" onClick={copy} disabled={blank}>Copy link</Btn>
                  <Link href={rel()} target="_blank" className={cn(blank && "pointer-events-none opacity-35")}><Btn className="w-full" icon="right">Open card</Btn></Link>
                  <Btn icon="card" onClick={downloadCard} disabled={blank}>Card PNG</Btn>
                  <Btn icon="down" onClick={() => exportPng(Math.max(8, Math.floor(512 / a.size)))} disabled={blank}>Avatar PNG</Btn>
                </div>
                {user && cloud ? (
                  <label className="flex cursor-pointer items-center gap-2 pt-1 text-[11.5px]"><input type="checkbox" className="h-3.5 w-3.5 accent-[hsl(var(--accent))]" checked={state.profile?.public !== false} onChange={(e) => setProfile({ public: e.target.checked })} />Show me on the public wall · <Link className="underline" href={`/u/${user.username}`}>/u/{user.username}</Link></label>
                ) : <p className="text-[10.5px] text-muted-foreground">{cloud ? <><Link className="underline" href="/login">Sign in</Link> for a permanent profile page and a place on the public wall.</> : "Cloud profiles are off on this deployment. Links still work."}</p>}
              </div>
            </div>
          )}
        </aside>
      </div>

      {help && (
        <div role="dialog" aria-modal="true" aria-label="Keyboard shortcuts" className="dark fixed inset-0 z-[90] grid place-items-center bg-black/70 p-4" onClick={() => setHelp(false)}>
          <div className="w-full max-w-xl border border-border bg-card" onClick={(e) => e.stopPropagation()}>
            <div className="flex h-10 items-center justify-between border-b border-border px-4"><h2 className="font-pixel text-lg">Keyboard shortcuts</h2><button aria-label="Close" onClick={() => setHelp(false)} className="text-muted-foreground hover:text-foreground"><Icon name="close" size={16} /></button></div>
            <dl className="grid grid-cols-1 gap-x-8 gap-y-1.5 p-4 text-[12px] sm:grid-cols-2">
              {([["Pencil / Eraser", "P  E"], ["Fill / Picker", "F  I"], ["Line / Rect / Ellipse", "L  R  O"], ["Mirror X / Mirror Y", "M  ⇧M"], ["Dither / Grid", "D  G"], ["Fill shapes", "X"], ["Brush size", "[  ]"], ["Colours 1 to 9", "1 … 9"], ["Zoom in / out / fit", "+  −  0"], ["Pan", "Space + drag"], ["Undo / Redo", "Ctrl Z  ⇧Z"], ["Move cursor / paint", "Arrows  Space"], ["Erase while drawing", "Right-click"], ["This panel", "?"]] as const).map(([k, v]) => <div key={k} className="flex items-center justify-between border-b border-border/60 py-1"><dt className="text-muted-foreground">{k}</dt><dd className="flex gap-1">{v.split("  ").map((x) => <Kbd key={x}>{x}</Kbd>)}</dd></div>)}
            </dl>
          </div>
        </div>
      )}
    </AppShell>
  );
}
