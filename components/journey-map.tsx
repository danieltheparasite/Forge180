"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { PixelIcon } from "@/components/pixel";
import { Portrait } from "@/components/portrait";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { dayCleared } from "@/lib/game";
import { P1_DAYS, P1_WEEKS } from "@/lib/data/path1";
import { P2_DAYS, P2_WEEKS } from "@/lib/data/path2";
import { useStore } from "@/lib/store";
import type { PathId } from "@/lib/types";
import { cn } from "@/lib/utils";

const STEP = 66, WEEK_GAP = 78, TOP = 70, NODE = 46;

export function JourneyMap({ path }: { path: PathId }) {
  const { state, stats } = useStore();
  const wrap = useRef<HTMLDivElement>(null);
  const avatar = useRef<HTMLDivElement>(null);
  const progPath = useRef<SVGPathElement>(null);
  const [w, setW] = useState(360);
  const days = path === "p1" ? P1_DAYS : P2_DAYS;
  const weeks = path === "p1" ? P1_WEEKS : P2_WEEKS;
  const cur = stats.day[path]; // 1..181

  useLayoutEffect(() => {
    const el = wrap.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el); setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const pts = useMemo(() => {
    const out: { x: number; y: number }[] = [];
    let y = TOP;
    for (let i = 0; i < 180; i++) {
      if (days[i].week !== (days[i - 1]?.week ?? 0)) y += i === 0 ? 0 : WEEK_GAP;
      out.push({ x: w / 2 + Math.sin(i * 0.62) * Math.min(w * 0.32, 230), y });
      y += STEP;
    }
    return out;
  }, [w, days]);
  const height = pts[179].y + 120;

  const d = (upto: number) => {
    let s = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i <= upto; i++) { const a = pts[i - 1], b = pts[i], m = (a.y + b.y) / 2; s += ` C ${a.x} ${m}, ${b.x} ${m}, ${b.x} ${b.y}`; }
    return s;
  };
  const curIdx = Math.min(179, Math.max(0, cur - 1));

  useGSAP(() => {
    gsap.set(".jnode", { opacity: 0, scale: 0.5 });
    ScrollTrigger.batch(".jnode", { start: "top 94%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.05, ease: "steps(5)", overwrite: true }) });
    gsap.set(".jweek", { opacity: 0, x: (i: number) => (i % 2 ? 30 : -30) });
    ScrollTrigger.batch(".jweek", { start: "top 92%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: "steps(8)" }) });
    if (progPath.current && curIdx > 0) gsap.fromTo(progPath.current, { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.2, ease: "power2.inOut", scrollTrigger: { trigger: wrap.current, start: "top 85%", once: true } });
  }, { scope: wrap, dependencies: [path, w > 0] });

  // the avatar walks from Day 1 to the current day
  useEffect(() => {
    const el = avatar.current; if (!el) return;
    const proxy = { i: 0 };
    const place = (f: number) => {
      const a = Math.floor(f), b = Math.min(179, a + 1), t = f - a;
      const x = pts[a].x + (pts[b].x - pts[a].x) * t, y = pts[a].y + (pts[b].y - pts[a].y) * t;
      el.style.transform = `translate(${x - 20}px, ${y - NODE - 30}px)`;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || curIdx === 0) { place(curIdx); return; }
    const tw = gsap.to(proxy, { i: curIdx, duration: Math.min(2.8, 0.8 + curIdx * 0.03), ease: "power2.inOut", delay: 0.4, onUpdate: () => place(proxy.i) });
    place(0);
    return () => { tw.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, curIdx, w]);

  const jump = () => { const p = pts[curIdx]; window.scrollTo({ top: (wrap.current?.getBoundingClientRect().top ?? 0) + window.scrollY + p.y - window.innerHeight / 2, behavior: "smooth" }); };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="on-desk text-3xl dark:text-glow">The road: 180 days</h2>
        <button onClick={jump} className="press bevel h-9 px-3.5 font-pixel text-[15px] hover:brightness-110">Jump to Day {Math.min(180, cur)}</button>
      </div>
      <div ref={wrap} className="bevel relative overflow-hidden" style={{ height }}>
        <div className="grain absolute inset-0" />
        <svg className="absolute inset-0" width={w} height={height} aria-hidden>
          <path d={d(179)} fill="none" stroke="hsl(var(--border))" strokeWidth="6" strokeDasharray="6 8" />
          {curIdx > 0 && <path ref={progPath} d={d(curIdx)} fill="none" stroke="hsl(var(--accent))" strokeWidth="6" style={{ filter: "drop-shadow(0 0 6px hsl(var(--accent)/.8))" }} />}
        </svg>

        {weeks.map((wk, wi) => {
          const p = pts[wk.start - 1];
          const side = wi % 2 === 0;
          return (
            <div key={wk.n} className="jweek absolute w-[44%] max-w-[250px] bevel p-3" style={{ top: p.y - 52, ...(p.x > w / 2 ? { left: 12 } : { right: 12 }), transform: side ? undefined : undefined }}>
              <div className="font-label text-[9px] tracking-widest text-accent">WEEK {wk.n} · D{wk.start}–{wk.end}</div>
              <div className="mt-0.5 text-sm font-semibold leading-snug">{wk.title}</div>
            </div>
          );
        })}

        {days.map((dd, i) => {
          const n = i + 1, p = pts[i];
          const done = dayCleared(state, path, n), isCur = n === cur, mile = n % 30 === 0;
          const label = path === "p1" ? (dd as typeof P1_DAYS[number]).title : (dd as typeof P2_DAYS[number]).repo;
          return (
            <Link key={n} href={`/day/${path}/${n}`} title={`Day ${n}: ${label}`} aria-label={`Day ${n}: ${label}`}
              className={cn("jnode group absolute grid place-items-center font-pixel text-base font-bold transition-transform hover:z-10 hover:scale-110",
                done ? "bevel !bg-accent text-accent-foreground" : isCur ? "bevel glow-lime !bg-foreground text-background" : "slot text-muted-foreground",
                mile && !done && "outline outline-2 outline-gold/70")}
              style={{ left: p.x - NODE / 2, top: p.y - NODE / 2, width: NODE, height: NODE }}>
              {done ? "✓" : mile ? <PixelIcon name="trophy" size={28} play="hover" /> : n > cur ? <span className="group-hover:hidden">{n}</span> : n}
              {!done && n > cur && <PixelIcon name="lock" size={22} play="off" className="absolute hidden group-hover:block" />}
              {isCur && <span className="absolute -inset-1.5 animate-ping border-2 border-accent opacity-60" />}
              <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-1.5 hidden w-40 -translate-x-1/2 bg-foreground px-2 py-1 text-center font-mono text-[11px] font-medium leading-tight text-background group-hover:block">{label}</span>
            </Link>
          );
        })}

        <div ref={avatar} className="pointer-events-none absolute left-0 top-0 z-10 will-change-transform" aria-hidden>
          <div className="animate-floaty relative"><Portrait thumb={state.profile?.thumb} size={40} ring /><span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-accent" /></div>
        </div>
      </div>
    </div>
  );
}
