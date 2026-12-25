"use client";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { PixelIcon } from "@/components/pixel";
import type { SpriteName } from "@/lib/sprites";
import { cn } from "@/lib/utils";

/** A bevelled window with a title bar. The base unit of the whole interface. */
export function Win({ title, icon, children, className, bodyClassName, right, scan }: { title: string; icon?: SpriteName; children: ReactNode; className?: string; bodyClassName?: string; right?: ReactNode; scan?: boolean }) {
  return (
    <section className={cn("bevel p-[3px]", className)}>
      <div className="titlebar">
        {icon && <PixelIcon name={icon} size={16} play="hover" />}
        <span className="min-w-0 flex-1 truncate">{title}</span>
        {right}
        <span className="tb" aria-hidden>_</span><span className="tb" aria-hidden>□</span><span className="tb" aria-hidden>×</span>
      </div>
      <div className={cn("relative", scan && "scanlines", bodyClassName ?? "p-4")}>{children}</div>
    </section>
  );
}

/** Segmented block meter, like a hunger bar. value is 0..1. */
export function Meter({ value, color, className, label }: { value: number; color?: string; className?: string; label?: string }) {
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className={cn("meter bevel-in", className)} role="progressbar" aria-label={label} aria-valuenow={Math.round(v * 100)} aria-valuemin={0} aria-valuemax={100}>
      <i style={{ width: `calc((100% - 4px) * ${v})`, ...(color ? ({ "--c": color } as CSSProperties) : {}) }} />
    </div>
  );
}

/** Minecraft-style inventory slot. */
export function Slot({ children, count, className, on, title }: { children?: ReactNode; count?: number | string; className?: string; on?: boolean; title?: string }) {
  return (
    <div className={cn("slot grid place-items-center", on && "on", className)} title={title}>
      {children}
      {count !== undefined && <span className="absolute bottom-0 right-1 font-pixel text-[13px] font-bold text-white [text-shadow:1px_1px_0_#000,-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000]">{count}</span>}
    </div>
  );
}

/** Blinking REC dot with a ticking timecode. */
export function Rec({ label = "REC", className }: { label?: string; className?: string }) {
  const [t, setT] = useState("00:00:00");
  useEffect(() => {
    const t0 = Date.now() - 14 * 60000 - 22000;
    const f = () => { const s = Math.floor((Date.now() - t0) / 1000); setT([Math.floor(s / 3600) % 100, Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(":")); };
    f(); const i = setInterval(f, 1000); return () => clearInterval(i);
  }, []);
  return <span className={cn("inline-flex items-center gap-1.5 font-label text-[10px] tracking-widest", className)}><i className="rec-dot" />{label} <span className="tabular-nums opacity-80">{t}</span></span>;
}

export function Tag({ children, tone = "n", className }: { children: ReactNode; tone?: "n" | "E" | "M" | "H" | "R" | "acc" | "p1" | "p2"; className?: string }) {
  const T = { n: "bg-muted text-muted-foreground", E: "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300", M: "bg-amber/20 text-amber", H: "bg-rec/20 text-rec", R: "bg-violet-500/20 text-violet-700 dark:text-violet-300", acc: "bg-accent text-accent-foreground", p1: "bg-p1 text-white", p2: "bg-p2 text-black" };
  return <span className={cn("inline-block px-1.5 py-0.5 font-label text-[9px] font-bold uppercase tracking-widest", T[tone], className)}>{children}</span>;
}

/** Section heading that sits directly on the desktop wallpaper. */
export function Heading({ kicker, children, className }: { kicker?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {kicker && <div className="mono-label on-desk opacity-70">&gt; {kicker}</div>}
      <h1 className="on-desk mt-1 text-4xl sm:text-5xl dark:text-glow">{children}</h1>
    </div>
  );
}
