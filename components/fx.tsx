"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { kChest } from "@/lib/game";
import { useFx, useStore } from "@/lib/store";
import { RARITY_STYLE, relicById, type Relic } from "@/lib/relics";
import { RelicCard } from "@/components/relic-card";
import { PixelIcon } from "@/components/pixel";
import type { PathId } from "@/lib/types";
import { Scramble } from "@/components/scramble";
import { Button } from "@/components/ui/button";

interface P { x: number; y: number; vx: number; vy: number; r: number; vr: number; c: string; s: number; life: number }
const COLORS = ["#3dff7a", "#ffb02e", "#38e1ff", "#ff4d4d", "#ffe45e", "#ffffff", "#a77bff"];

interface Banner { kind: "level" | "streak" | "dayclear"; title: string; sub: string; path?: PathId; day?: number }
interface ChestState { path: PathId; day: number; phase: "closed" | "open"; sticker?: Relic; bonus?: number }

export function FxLayer() {
  const { claim, state } = useStore();
  const cvs = useRef<HTMLCanvasElement>(null);
  const parts = useRef<P[]>([]);
  const raf = useRef(0);
  const [banner, setBanner] = useState<Banner | null>(null);
  const [chest, setChest] = useState<ChestState | null>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const chestArt = useRef<HTMLDivElement>(null);
  const stickerRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loop = useCallback(() => {
    const c = cvs.current; if (!c) return;
    const ctx = c.getContext("2d")!;
    ctx.clearRect(0, 0, c.width, c.height);
    parts.current = parts.current.filter((p) => p.life > 0 && p.y < c.height + 40);
    for (const p of parts.current) {
      p.vy += 0.13; p.vx *= 0.995; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life--;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.globalAlpha = Math.min(1, p.life / 40);
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
    }
    if (parts.current.length) raf.current = requestAnimationFrame(loop);
  }, []);

  const burst = useCallback((n = 150) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = cvs.current; if (!c) return;
    c.width = window.innerWidth; c.height = window.innerHeight;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 5 + Math.random() * 10;
      parts.current.push({ x: c.width / 2, y: c.height * 0.4, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: COLORS[(Math.random() * COLORS.length) | 0], s: 6 + Math.random() * 8, life: 110 + Math.random() * 60 });
    }
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(loop);
  }, [loop]);

  const showBanner = useCallback((b: Banner, ms = 6000) => {
    setBanner(b);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setBanner(null), ms);
  }, []);

  useFx((e) => {
    if (e.type === "xp") {
      const el = document.createElement("div");
      el.textContent = `+${e.amount} XP`;
      el.style.cssText = "position:fixed;left:50%;top:40%;z-index:90;pointer-events:none;font:700 30px 'Pixelify Sans Variable',monospace;color:#04110a;background:#3dff7a;padding:4px 14px;box-shadow:0 0 0 2px #04110a,0 0 30px rgba(61,255,122,.7)";
      document.body.appendChild(el);
      gsap.fromTo(el, { y: 20, opacity: 0, scale: 0.6, xPercent: -50 }, { y: -50, opacity: 1, scale: 1.1, duration: 0.45, ease: "back.out(2.4)" });
      gsap.to(el, { y: -130, opacity: 0, delay: 0.85, duration: 0.6, onComplete: () => el.remove() });
    } else if (e.type === "dayclear") {
      burst(180);
      showBanner({ kind: "dayclear", title: `DAY ${String(e.day).padStart(3, "0")} CLEARED`, sub: "A reward chest is waiting.", path: e.path, day: e.day }, 14000);
    } else if (e.type === "level") {
      burst(120);
      showBanner({ kind: "level", title: `LEVEL ${e.level}`, sub: e.name });
    } else if (e.type === "streak") {
      burst(120);
      showBanner({ kind: "streak", title: `${e.days}-DAY STREAK`, sub: "The flame is burning." });
    }
  });

  useEffect(() => {
    const h = (ev: Event) => {
      const { path, day } = (ev as CustomEvent<{ path: PathId; day: number }>).detail;
      const got = state.claimed[kChest(path, day)];
      setChest(got ? { path, day, phase: "open", sticker: relicById(got.sticker), bonus: got.bonus } : { path, day, phase: "closed" });
    };
    window.addEventListener("forge:chest", h);
    return () => window.removeEventListener("forge:chest", h);
  }, [state.claimed]);

  useEffect(() => {
    if (bannerRef.current && banner) gsap.fromTo(bannerRef.current, { y: -80, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.6)" });
  }, [banner]);

  const openChest = () => {
    if (!chest || chest.phase !== "closed") return;
    const el = chestArt.current;
    const roll = claim(chest.path, chest.day);
    const tl = gsap.timeline();
    if (el) tl.to(el, { x: 8, duration: 0.06, repeat: 9, yoyo: true, ease: "none" }).to(el, { x: 0, duration: 0.05 });
    tl.add(() => {
      if (!roll) return;
      setChest({ ...chest, phase: "open", sticker: roll.sticker, bonus: roll.bonus });
      burst(roll.sticker.rarity === "legendary" ? 320 : roll.sticker.rarity === "epic" ? 220 : 140);
    });
    tl.add(() => { if (stickerRef.current) gsap.fromTo(stickerRef.current, { scale: 0.2, rotate: -25, opacity: 0, y: 40 }, { scale: 1, rotate: 0, opacity: 1, y: 0, duration: 0.9, ease: "elastic.out(1,.55)" }); }, "+=0.05");
  };

  const rs = chest?.sticker ? RARITY_STYLE[chest.sticker.rarity] : null;

  return (
    <>
      <canvas ref={cvs} className="pointer-events-none fixed inset-0 z-[80]" aria-hidden />
      {banner && (
        <div className="pointer-events-none fixed inset-x-0 top-4 z-[85] flex justify-center px-4">
          <div ref={bannerRef} className="bevel dark pointer-events-auto flex max-w-md items-center gap-4 px-5 py-4 glow-lime">
            <div className="min-w-0 flex-1">
              <Scramble as="div" text={banner.title} className="font-pixel text-2xl font-bold tracking-tight text-accent text-glow" />
              <div className="text-sm text-muted-foreground">{banner.sub}</div>
            </div>
            {banner.kind === "dayclear" && banner.path && banner.day && (
              <Button variant="accent" size="sm" onClick={() => { setChest({ path: banner.path!, day: banner.day!, phase: "closed" }); setBanner(null); }}>Open chest</Button>
            )}
            <button aria-label="Dismiss" onClick={() => setBanner(null)} className="text-xl opacity-60 hover:opacity-100">×</button>
          </div>
        </div>
      )}
      {chest && (
        <div className="dark fixed inset-0 z-[88] grid place-items-center overflow-y-auto bg-black/75 p-4" onClick={(e) => { if (e.target === e.currentTarget) setChest(null); }}>
          <div className="bevel relative w-full max-w-sm p-[3px] text-center">
            <div className="titlebar"><PixelIcon name="chest" size={16} play="always" /><span className="flex-1">reward_chest.exe</span><span className="tb">×</span></div>
            <div className="p-6">
              <div className="mono-label text-muted-foreground">Day {chest.day} reward</div>
              {chest.phase === "closed" && <div ref={chestArt} className="my-5 flex justify-center"><PixelIcon name="chest" size={128} play="off" fx="wiggle" /></div>}
              {chest.phase === "closed" ? (
                <Button variant="accent" size="lg" className="w-full" onClick={openChest}>Open chest</Button>
              ) : chest.sticker && rs ? (
                <div ref={stickerRef} className="mt-3">
                  <div className="mono-label mb-2" style={{ color: rs.color }}>New {rs.label} relic · +{chest.bonus} XP</div>
                  <RelicCard relic={chest.sticker} size="lg" />
                  <div className="mt-5 flex gap-2">
                    <Link href="/vault" className="flex-1"><Button variant="outline" className="w-full" onClick={() => setChest(null)}>Vault</Button></Link>
                    <Button className="flex-1" onClick={() => setChest(null)}>Keep going</Button>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
