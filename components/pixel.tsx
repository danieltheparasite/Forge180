"use client";
import type { CSSProperties } from "react";
import { sheet, type Pal, type SpriteName } from "@/lib/sprites";
import { cn } from "@/lib/utils";

export type PixelFx = "bob" | "wiggle" | "pulse" | "float" | "hop" | "none";

interface Props {
  name: SpriteName;
  /** rendered width and height in px; multiples of 16 stay sharpest */
  size?: number;
  /** frame animation: always, only while the icon (or a .group parent) is hovered, or never */
  play?: "always" | "hover" | "off";
  /** extra motion on the whole icon */
  fx?: PixelFx;
  /** frames per second for the sprite sheet */
  fps?: number;
  pal?: Pal;
  className?: string;
  title?: string;
}

/** A 16x16 pixel sprite with frame animation, drawn from lib/sprites.ts. Decorative unless `title` is set. */
export function PixelIcon({ name, size = 32, play = "always", fx = "none", fps = 4, pal, className, title }: Props) {
  const s = sheet(name, pal);
  const animated = play !== "off" && s.n > 1;
  const style = { width: size, height: size, "--uri": s.uri, "--n": s.n, "--fw": `${size}px`, "--dur": `${s.n / fps}s` } as CSSProperties;
  return (
    <span
      className={cn("px", fx !== "none" && fx !== "hop" && `px-${fx}`, fx === "hop" && "px-hop", className)}
      data-play={animated ? play : "off"}
      style={style}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <span className="px-s" />
    </span>
  );
}
