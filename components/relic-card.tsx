"use client";
import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import { PixelIcon } from "@/components/pixel";
import { RARITY_STYLE, SETS, serial, type Relic } from "@/lib/relics";
import { cn } from "@/lib/utils";

// one shared ticker so dozens of cards animate without dozens of timers
let tickN = 0, timer: ReturnType<typeof setInterval> | null = null;
const subs = new Set<(n: number) => void>();
function useTick() {
  const [n, setN] = useState(tickN);
  useEffect(() => {
    subs.add(setN);
    if (!timer) timer = setInterval(() => { tickN++; subs.forEach((s) => s(tickN)); }, 700);
    return () => { subs.delete(setN); if (!subs.size && timer) { clearInterval(timer); timer = null; } };
  }, []);
  return n;
}

const bars = (id: string) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return Array.from({ length: 28 }, (_, i) => ((h >> (i % 24)) & 1) + 1 + (i % 3 === 0 ? 1 : 0)); };

/** An exhibit card: ASCII art on a CRT, rarity frame, set badge, lore, and a barcode. Locked ones are redacted. */
export function RelicCard({ relic, owned = true, size = "md", className, count }: { relic: Relic; owned?: boolean; size?: "sm" | "md" | "lg"; className?: string; count?: number }) {
  const t = useTick();
  const R = RARITY_STYLE[relic.rarity], S = SETS[relic.set];
  const art = relic.art2 && t % 2 ? relic.art2 : relic.art;
  const high = relic.rarity === "epic" || relic.rarity === "legendary";
  const W = { sm: 150, md: 200, lg: 250 }[size];
  const fs = { sm: 8, md: 10.5, lg: 13 }[size];
  const [tilt, setTilt] = useState({ x: 0, y: 0, mx: 50, my: 50, on: false });
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect(), px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
    setTilt({ x: (0.5 - py) * 10, y: (px - 0.5) * 12, mx: px * 100, my: py * 100, on: true });
  };
  const shown = owned ? art : art.replace(/[^\s]/g, "█");
  return (
    <div className={cn("group inline-block", className)} style={{ width: W, perspective: 700 }} onPointerMove={move} onPointerLeave={() => setTilt((s) => ({ ...s, x: 0, y: 0, on: false }))}>
      <div className="tilt relative transition-transform duration-150 ease-out" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
        <div className="notch p-[3px]" style={{ background: owned ? `linear-gradient(135deg, ${R.color}, hsl(var(--deep)) 55%, ${R.color})` : "hsl(var(--border))" }}>
          <div className="notch relative flex flex-col gap-2 bg-card p-2.5 text-card-foreground">
            <div className="flex items-center justify-between font-label text-[8px] tracking-widest text-muted-foreground">
              <span>EXHIBIT {owned ? serial(relic.id) : "0x??????"}</span>
              <span className="flex items-center gap-1"><PixelIcon name={S.icon} size={14} play="hover" />{S.name.split(" ")[0]}</span>
            </div>
            <div className="screen relative grid place-items-center" style={{ height: W * 0.62, boxShadow: `inset 0 0 0 2px hsl(var(--deep)), inset 0 0 30px rgba(0,0,0,.55)${high && owned ? `, 0 0 24px -6px ${R.color}` : ""}` }}>
              <pre className={cn("screen-glow relative z-[1] m-0 whitespace-pre font-mono font-bold leading-[1.12]", !owned && "opacity-35 blur-[0.5px]")} style={{ fontSize: fs, color: owned ? undefined : "hsl(var(--muted-foreground))", textShadow: owned && high ? `0 0 8px ${R.color}` : undefined }}>{shown}</pre>
              {!owned && <div className="absolute inset-x-0 top-1/2 z-[3] -translate-y-1/2 bg-rec py-0.5 text-center font-label text-[9px] font-bold tracking-[.3em] text-white">REDACTED</div>}
              {count && count > 1 && <span className="absolute bottom-1 right-1.5 z-[3] font-pixel text-sm font-bold text-white [text-shadow:1px_1px_0_#000]">×{count}</span>}
            </div>
            <div>
              {owned ? <div className="font-pixel text-[19px] font-semibold leading-none">{relic.name}</div> : <div className="font-pixel text-[19px] leading-none"><span className="redact">██████████</span></div>}
              <div className="mt-1 flex items-center justify-between font-label text-[8px] font-bold tracking-widest"><span style={{ color: R.color }}>{R.label.toUpperCase()}</span><span className="text-muted-foreground">+{R.xp} XP</span></div>
            </div>
            <p className="min-h-[2.6em] text-[10.5px] italic leading-snug text-muted-foreground">{owned ? `“${relic.lore}”` : <><span className="redact">████████ ████ ██████</span><br /><span className="redact">██████ ███████</span></>}</p>
            <div className="flex h-5 items-end gap-[2px] opacity-70">{bars(relic.id).map((w, i) => <i key={i} className="block bg-foreground" style={{ width: w, height: "100%" }} />)}</div>
            {high && owned && (
              <div aria-hidden className="pointer-events-none absolute inset-0 z-[4] transition-opacity duration-200" style={{ opacity: tilt.on ? 0.5 : 0.18, mixBlendMode: "color-dodge", background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,.9), transparent 40%), linear-gradient(${105 + tilt.y * 6}deg, transparent 20%, ${R.color}66 45%, #38e1ff66 55%, #ff7ad966 65%, transparent 80%)` } as CSSProperties} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
