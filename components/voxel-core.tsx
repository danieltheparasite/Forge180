"use client";
import type { CSSProperties, ReactNode } from "react";
import { PixelIcon } from "@/components/pixel";
import { Rec } from "@/components/retro";

/*
 * The thing the hero orbits: a voxel CRT monitor with a security camera bolted on top,
 * a handful of floating blocks around it. Pure CSS 3D cuboids, no images, no dependencies.
 */

const noise = (() => {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; let r = "";
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const v = rnd(); if (v > 0.72) r += `<rect x='${x}' y='${y}' width='1' height='1' fill='white' fill-opacity='.07'/>`; else if (v < 0.24) r += `<rect x='${x}' y='${y}' width='1' height='1' fill='black' fill-opacity='.14'/>`; }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'>${r}</svg>`)}")`;
})();

type FaceKey = "f" | "b" | "l" | "r" | "t" | "u";
interface BoxProps {
  w: number; h: number; d: number; x?: number; y?: number; z?: number; color: string;
  faces?: Partial<Record<FaceKey, ReactNode>>; faceStyle?: Partial<Record<FaceKey, CSSProperties>>; spin?: string; plain?: boolean;
}

/** A cuboid centred on (x, y, z). Faces are pre-shaded so it reads as flat-shaded low-poly. */
function Box({ w, h, d, x = 0, y = 0, z = 0, color, faces, faceStyle, spin, plain }: BoxProps) {
  const F: { k: FaceKey; fw: number; fh: number; t: string; s: number }[] = [
    { k: "f", fw: w, fh: h, t: `translateZ(${d / 2}px)`, s: 1 },
    { k: "b", fw: w, fh: h, t: `rotateY(180deg) translateZ(${d / 2}px)`, s: 0.52 },
    { k: "r", fw: d, fh: h, t: `rotateY(90deg) translateZ(${w / 2}px)`, s: 0.78 },
    { k: "l", fw: d, fh: h, t: `rotateY(-90deg) translateZ(${w / 2}px)`, s: 0.66 },
    { k: "t", fw: w, fh: d, t: `rotateX(90deg) translateZ(${h / 2}px)`, s: 1.2 },
    { k: "u", fw: w, fh: d, t: `rotateX(-90deg) translateZ(${h / 2}px)`, s: 0.42 },
  ];
  return (
    <div className={`vx-b ${spin ?? ""}`} style={{ transform: `translate3d(${x}px, ${y}px, ${z}px)` }}>
      {F.map((f) => (
        <div key={f.k} className="vx-f" style={{ width: f.fw, height: f.fh, marginLeft: -f.fw / 2, marginTop: -f.fh / 2, transform: f.t, background: plain ? color : `${noise} 0 0 / 24px 24px, ${color}`, filter: `brightness(${f.s})`, ...faceStyle?.[f.k] }}>
          {faces?.[f.k]}
        </div>
      ))}
    </div>
  );
}

const CSS = `
.vx{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}
.vx-b{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}
.vx-f{position:absolute;left:0;top:0;backface-visibility:hidden;image-rendering:pixelated;box-shadow:inset 0 0 0 3px rgba(0,0,0,.3);overflow:hidden}
.vx-sway{transform-style:preserve-3d;animation:vx-sway 15s ease-in-out infinite}
@keyframes vx-sway{0%,100%{transform:rotateY(-34deg)}50%{transform:rotateY(30deg)}}
.vx-bob{transform-style:preserve-3d;animation:vx-bob 4.6s steps(8,end) infinite}
@keyframes vx-bob{50%{transform:translateY(-10px)}}
.vx-cube{animation:vx-spin 9s linear infinite}
.vx-cube.r{animation-direction:reverse;animation-duration:13s}
@keyframes vx-spin{to{transform:var(--p) rotateY(360deg) rotateX(360deg)}}
.vx-lens{animation:vx-lens 5s steps(1) infinite}
@keyframes vx-lens{0%,92%{filter:brightness(1)}95%{filter:brightness(1.7)}}
.vx-led{animation:rec-blink 1.2s steps(1) infinite}
.vx-bezel{padding:20px 22px 30px;display:flex;flex-direction:column;gap:0}
.vx-screen{flex:1;min-height:0;padding:10px 12px;display:flex;flex-direction:column;justify-content:space-between;font-size:10px;line-height:1.2}
.vx-vent{background:repeating-linear-gradient(90deg,rgba(0,0,0,.45) 0 3px,transparent 3px 8px)}
@media (prefers-reduced-motion:reduce){.vx-sway,.vx-bob,.vx-cube,.vx-led,.vx-lens{animation:none}}
`;

const PUTTY = "#cdc6ae", PUTTY_D = "#8f896f", GRAPH = "#2b3530", LENS = "radial-gradient(circle at 36% 34%, #d8fbff 0 7%, #38e1ff 8% 20%, #1c4a78 21% 46%, #0a1424 47%)";

function ScreenFace() {
  return (
    <div className="vx-bezel h-full w-full" style={{ boxShadow: "inset 0 0 0 3px rgba(0,0,0,.25)" }}>
      <div className="screen vx-screen flicker" style={{ boxShadow: "inset 0 0 0 3px #111, inset 0 0 44px rgba(0,0,0,.6)" }}>
        <div className="flex items-center justify-between font-label text-[9px] tracking-widest screen-glow"><Rec /><span>CAM 01</span></div>
        <div className="flex flex-1 flex-col items-center justify-center gap-1 text-center">
          <PixelIcon name="eye" size={48} fps={3} />
          <div className="font-pixel text-[26px] font-bold leading-none screen-glow">FORGE180</div>
          <div className="caret text-[9px] tracking-widest opacity-90">WATCHING YOU SHIP</div>
        </div>
        <div className="flex items-center justify-between font-label text-[8px] tracking-widest opacity-90"><span>D001 ▸ D180</span><span>[▮▮▮▯▯▯▯▯]</span></div>
      </div>
      <div className="mt-2 flex items-center justify-between px-1">
        <div className="h-2 w-16 vx-vent" />
        <i className="vx-led block h-2 w-2 rounded-[50%]" style={{ background: "#3dff7a", boxShadow: "0 0 6px #3dff7a" }} />
      </div>
    </div>
  );
}

const BLOCKS: { c: string; x: number; y: number; z: number; s: number; r?: boolean }[] = [
  { c: "#3dff7a", x: -190, y: -50, z: 70, s: 26 },
  { c: "#ffb02e", x: 200, y: 40, z: 50, s: 22, r: true },
  { c: "#38e1ff", x: -165, y: 120, z: -50, s: 20, r: true },
  { c: "#ff4d4d", x: 170, y: -110, z: -70, s: 18 },
  { c: "#a77bff", x: 20, y: 185, z: 110, s: 20 },
  { c: "#e8e8d8", x: -60, y: -210, z: -60, s: 16, r: true },
];

export function VoxelCore({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`vx ${className ?? ""}`} style={style} aria-hidden>
      <style>{CSS}</style>
      <div className="vx-bob">
        <div className="vx-sway">
          {/* tube + body */}
          <Box w={150} h={140} d={130} x={0} y={-6} z={-150} color={GRAPH} />
          <Box w={236} h={206} d={176} color={PUTTY} faces={{ f: <ScreenFace /> }} faceStyle={{ f: { background: PUTTY, filter: "none" } }} />
          <Box w={236} h={10} d={4} y={96} z={90} color={PUTTY_D} plain />
          {/* stand */}
          <Box w={74} h={24} d={74} y={114} z={-10} color={PUTTY_D} />
          <Box w={196} h={14} d={156} y={132} z={-10} color={GRAPH} />
          {/* camera bolted on top */}
          <Box w={22} h={48} d={22} y={-126} z={-10} color={GRAPH} />
          <Box w={156} h={58} d={66} y={-170} z={8} color="#aab5ae" faceStyle={{ t: { background: `${noise} 0 0 / 24px 24px, #c8d3cc` } }} />
          <Box w={164} h={8} d={74} y={-202} z={10} color={GRAPH} />
          <Box w={54} h={50} d={34} y={-168} z={58} color="#161c19" faces={{ f: <div className="vx-lens h-full w-full" style={{ background: LENS }} /> }} faceStyle={{ f: { filter: "none" } }} />
          <Box w={13} h={13} d={8} x={-60} y={-186} z={44} color="#ff4d4d" spin="vx-led" plain />
          {/* floating blocks */}
          {BLOCKS.map((b, i) => (
            <div key={i} className="vx-bob" style={{ animationDelay: `${i * -0.7}s` }}>
              <div className={`vx-cube ${b.r ? "r" : ""}`} style={{ "--p": `translate3d(${b.x}px, ${b.y}px, ${b.z}px)`, transform: `translate3d(${b.x}px, ${b.y}px, ${b.z}px)`, transformStyle: "preserve-3d", position: "absolute" } as CSSProperties}>
                <Box w={b.s} h={b.s} d={b.s} color={b.c} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
