"use client";
import { useEffect, useRef } from "react";
import { PixelIcon } from "@/components/pixel";
import { Rec } from "@/components/retro";
import { paint, type Avatar } from "@/lib/avatar";
import { cn } from "@/lib/utils";

/** A hand-drawn avatar, drawn 1px per square and scaled up with hard pixels. */
export function PixelAvatar({ avatar, size = 96, className }: { avatar: Avatar; size?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; c.width = c.height = avatar.size;
    const g = c.getContext("2d")!; g.clearRect(0, 0, avatar.size, avatar.size); paint(g, avatar, 1);
  }, [avatar]);
  return <canvas ref={ref} role="img" aria-label="Operator avatar" className={cn("block", className)} style={{ width: size, height: size, imageRendering: "pixelated" }} />;
}

/** The avatar in a surveillance-feed frame: REC light, corner brackets, scanlines. */
export function AvatarFrame({ avatar, className, label = "CAM 01 · OPERATOR" }: { avatar: Avatar | null; className?: string; label?: string }) {
  return (
    <div className={cn("screen cam-frame relative grid place-items-center", className)} style={{ background: "radial-gradient(ellipse at 50% 42%, hsl(150 40% 14%), hsl(150 50% 4%) 78%)" }}>
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(hsl(var(--screen-ink)/.14) 1px,transparent 1px),linear-gradient(90deg,hsl(var(--screen-ink)/.14) 1px,transparent 1px)", backgroundSize: "32px 32px", maskImage: "linear-gradient(transparent 10%, #000 90%)", WebkitMaskImage: "linear-gradient(transparent 10%, #000 90%)" }} />
      {avatar ? <PixelAvatar avatar={avatar} size={0} className="relative z-[1] aspect-square !h-auto !w-[72%]" /> : (
        <div className="relative z-[1] text-center text-[hsl(var(--screen-ink))]"><PixelIcon name="eye" size={48} fps={3} /><div className="mt-2 font-label text-[10px] tracking-widest screen-glow">NO SIGNAL</div></div>
      )}
      <div className="cam-corner-tr" /><div className="cam-corner-bl" />
      <div className="pointer-events-none absolute left-3 top-3 z-[3] text-[hsl(var(--screen-ink))] screen-glow"><Rec /></div>
      <div className="pointer-events-none absolute right-3 top-3 z-[3] font-label text-[9px] tracking-widest text-[hsl(var(--screen-ink))] screen-glow">{label}</div>
    </div>
  );
}
