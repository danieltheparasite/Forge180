"use client";

import { useEffect, useRef, useState } from "react";
import { VoxelCore } from "@/components/voxel-core";
import type { CardSpec } from "./canvases";

/**
 * The hero centrepiece. three.js is loaded only once this element actually has a size,
 * so the hidden desktop or mobile copy costs nothing. Without WebGL 2 the voxel CRT stands in.
 */
export function MacOrbit({ cards, ringSeconds = 46, compact = false, className }: { cards: CardSpec[]; ringSeconds?: number; compact?: boolean; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const key = JSON.stringify(cards);

  useEffect(() => {
    const el = host.current!;
    let scene: Awaited<ReturnType<typeof import("./engine").createScene>> | null = null;
    let dead = false, loading = false;
    const still = navigator.webdriver || /[?&]still/.test(location.search) || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const boot = async () => {
      if (scene) return scene.redraw();
      if (loading || !el.offsetWidth) return;
      loading = true;
      try {
        if (!document.createElement("canvas").getContext("webgl2")) throw new Error("no webgl2");
        const { createScene } = await import("./engine");
        const made = await createScene(el, { cards: JSON.parse(key), ringSeconds, compact, still });
        if (dead) return made.dispose();
        scene = made;
        if (/[?&]orbitdebug/.test(location.search)) (el as HTMLDivElement & { orbit?: typeof made }).orbit = made;
      } catch (e) {
        console.warn("3D hero unavailable:", e);
        if (!dead) setFailed(true);
      }
    };
    const ro = new ResizeObserver(() => void boot());
    ro.observe(el);
    // the stage is scaled with a CSS transform, which ResizeObserver does not report
    // next frame, after the hero has updated the stage scale
    const onResize = () => requestAnimationFrame(() => { if (!dead) void boot(); });
    window.addEventListener("resize", onResize);
    return () => { dead = true; ro.disconnect(); window.removeEventListener("resize", onResize); scene?.dispose(); };
  }, [key, ringSeconds, compact]);

  return (
    <div className={className}>
      <div ref={host} aria-hidden style={{ position: "absolute", inset: 0 }} />
      {failed && <div aria-hidden style={{ position: "absolute", left: "50%", top: "58%", transformStyle: "preserve-3d", transform: `scale(${compact ? 0.7 : 1})` }}><VoxelCore /></div>}
      <ul className="sr-only">
        {cards.map((c, i) => <li key={i}>{c.kind === "win" ? `${c.title}: ${c.sub}` : c.kind === "slot" ? `${c.big} ${c.small}` : c.kind === "cam" ? c.label : c.lines.join(" ")}</li>)}
      </ul>
    </div>
  );
}
