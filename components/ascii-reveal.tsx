"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props {
  lines: string[];
  className?: string;
  cols?: number;
  rows?: number;
  ramp?: string;
  noise?: string;
  /** play the reveal when scrolled into view (default) or immediately */
  onView?: boolean;
  radius?: number;
}

const ASPECT = 0.6; // monospace advance / line height

/**
 * ASCII reveal: text is rasterised to a character grid. The grid starts as noise,
 * decodes left-to-right on scroll-in (GSAP), and the pointer re-scrambles cells around it.
 */
export function AsciiReveal({ lines, className, cols = 96, rows = 22, ramp = " .:-=+*#%@", noise = "01<>/\\{}[]#*+=-_~^", onView = true, radius = 7 }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const inkRef = useRef<HTMLPreElement>(null);
  const noiseRef = useRef<HTMLPreElement>(null);
  const key = lines.join("\n");

  useEffect(() => {
    const el = box.current, ink = inkRef.current, nz = noiseRef.current;
    if (!el || !ink || !nz) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = cols * rows;
    const v = new Float32Array(N);
    const delay = new Float32Array(N);
    const heat = new Float32Array(N);
    const rnd = () => noise[(Math.random() * noise.length) | 0];

    const sample = () => {
      const cv = document.createElement("canvas");
      cv.width = cols; cv.height = rows;
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(1 / ASPECT, 0, 0, 1, 0, 0);
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      let size = (rows / lines.length) * 0.92;
      ctx.font = `900 ${size}px "Arial Black", Impact, sans-serif`;
      const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
      const avail = cols * ASPECT * 0.94;
      if (widest > avail) size *= avail / widest;
      ctx.font = `900 ${size}px "Arial Black", Impact, sans-serif`;
      const lh = (rows / lines.length);
      lines.forEach((l, i) => ctx.fillText(l, (cols * ASPECT) / 2, lh * (i + 0.5) + size * 0.04));
      const d = ctx.getImageData(0, 0, cols, rows).data;
      for (let i = 0; i < N; i++) v[i] = d[i * 4 + 3] / 255;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) delay[r * cols + c] = (c / cols) * 0.7 + Math.random() * 0.3;
    };

    const fit = () => {
      const w = el.clientWidth;
      const fs = w / (cols * ASPECT);
      el.style.height = `${fs * rows}px`;
      for (const p of [ink, nz]) { p.style.fontSize = `${fs}px`; p.style.lineHeight = `${fs}px`; }
    };

    const prog = { p: reduce ? 1 : 0 };
    let frame = 0;
    const draw = () => {
      frame++;
      let out = "";
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const val = v[i];
          const shown = prog.p * 1.3 > delay[i];
          if (heat[i] > 0.3 && (val > 0.05 || heat[i] > 0.6)) out += rnd();
          else if (val > 0.08 && shown) out += ramp[Math.min(ramp.length - 1, (val * ramp.length) | 0)];
          else out += " ";
          if (heat[i] > 0) heat[i] *= 0.9;
        }
        out += "\n";
      }
      ink.textContent = out;
      if (frame % 4 === 0 || reduce) {
        let n = "";
        for (let r = 0; r < rows; r++) { for (let c = 0; c < cols; c++) n += Math.random() < 0.16 ? rnd() : " "; n += "\n"; }
        nz.textContent = n;
      }
    };

    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const cx = ((e.clientX - b.left) / b.width) * cols;
      const cy = ((e.clientY - b.top) / b.height) * rows;
      const r2 = radius;
      for (let r = Math.max(0, (cy - r2) | 0); r < Math.min(rows, cy + r2); r++)
        for (let c = Math.max(0, (cx - r2 * 1.8) | 0); c < Math.min(cols, cx + r2 * 1.8); c++) {
          const dx = (c - cx) * ASPECT, dy = r - cy;
          const dist = Math.hypot(dx, dy) / (r2 * ASPECT * 1.4);
          if (dist < 1) heat[r * cols + c] = Math.max(heat[r * cols + c], 1 - dist);
        }
    };

    sample(); fit(); draw();
    const ro = new ResizeObserver(fit);
    ro.observe(el);

    let st: ScrollTrigger | undefined;
    const play = () => gsap.to(prog, { p: 1, duration: 2.2, ease: "power2.inOut" });
    if (!reduce) {
      if (onView) st = ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: play });
      else play();
      gsap.ticker.add(draw);
      el.addEventListener("pointermove", move);
    }
    return () => {
      ro.disconnect(); st?.kill(); gsap.killTweensOf(prog);
      gsap.ticker.remove(draw); el.removeEventListener("pointermove", move);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, cols, rows, ramp, noise, onView, radius]);

  return (
    <div ref={box} className={cn("relative w-full select-none overflow-hidden font-mono", className)} aria-label={lines.join(" ")} role="img">
      <pre ref={noiseRef} aria-hidden className="absolute inset-0 m-0 whitespace-pre text-accent/15" />
      <pre ref={inkRef} aria-hidden className="absolute inset-0 m-0 whitespace-pre font-bold text-accent" />
    </div>
  );
}
