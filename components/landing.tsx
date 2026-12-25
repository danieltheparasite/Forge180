"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AsciiReveal } from "@/components/ascii-reveal";
import { PixelAvatar } from "@/components/pixel-avatar";
import { PixelIcon } from "@/components/pixel";
import { RelicCard } from "@/components/relic-card";
import { Win } from "@/components/retro";
import { Button } from "@/components/ui/button";
import { ForgeWord } from "@/components/ui/forge-word";
import { ScrollGradientReveal } from "@/components/ui/scroll-gradient-reveal";
import { MacOrbit } from "@/components/forge-scene/mac-orbit";
import { DEFAULT_LABELS, ringCards } from "@/components/forge-scene/deck";
import { blankAvatar } from "@/lib/avatar";
import { SITE } from "@/lib/config";
import { RARITY_STYLE, relicById } from "@/lib/relics";
import type { SpriteName } from "@/lib/sprites";
import { TITLES } from "@/lib/titles";

/** Fades and lifts its children in when they scroll into view. */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current!; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 }); io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className} style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(22px)", transition: `opacity .7s steps(7) ${delay}s, transform .7s cubic-bezier(.2,.8,.2,1) ${delay}s` }}>{children}</div>;
}

const NAVL = [["Syllabus", "/syllabus"], ["Loop", "#loop"], ["Rewards", "#rewards"], ["Studio", "/studio"]] as const;

export function FloatingNav() {
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 720); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <div className={`dark fixed left-1/2 top-3 z-50 -translate-x-1/2 transition-all duration-300 ${show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-6 opacity-0"}`}>
      <nav className="bevel flex items-center gap-1 p-1" aria-label="Quick">
        <Link href="/" className="flex items-center gap-2 px-2 font-pixel text-lg font-bold"><PixelIcon name="cube" size={22} play="hover" />FORGE180</Link>
        {NAVL.map(([l, h]) => <Link key={l} href={h} className="hidden h-8 items-center px-3 font-pixel text-[15px] text-muted-foreground hover:text-accent sm:flex">{l}</Link>)}
        <Link href="/app"><Button variant="accent" size="sm">Begin Day 1</Button></Link>
      </nav>
    </div>
  );
}

/** Phones have room for the six course cards. */
const MOBILE_CARDS = ringCards(DEFAULT_LABELS).filter((c) => c.kind === "win");

export function MobileHero() {
  return (
    <section className="dark relative overflow-hidden bg-background px-5 pb-10 pt-6 lg:hidden">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-pixel text-xl font-bold"><PixelIcon name="cube" size={28} />FORGE180</Link>
        <Link href="/login" className="press bevel flex h-9 items-center px-3 font-pixel text-sm">Sign in</Link>
      </div>
      <h1 className="mt-8 text-center font-pixel text-[44px] font-bold leading-[1.02]">A better engineer<br /><span className="text-accent text-glow caret">in 180 days.</span></h1>
      <p className="mx-auto mt-4 max-w-sm text-center text-sm text-muted-foreground">An open-source engineering course played like a game. Daily missions, exact LeetCode problems, AI briefings, relics, titles and a squad.</p>
      <MacOrbit compact cards={MOBILE_CARDS} className="relative -mx-5 h-[440px]" />
      <div className="flex flex-col gap-3">
        <Link href="/app"><Button variant="accent" size="lg" className="w-full">Begin Day 1 ▸</Button></Link>
        <Link href="/syllabus"><Button size="lg" className="w-full">Browse the syllabus</Button></Link>
      </div>
    </section>
  );
}

export function Marquee() {
  const words = ["BUILD", "SOLVE", "SHIP", "LOG", "REPEAT", "180 DAYS", "OPEN SOURCE", "NO SHORTCUTS"];
  const row = words.map((w, i) => <span key={w} className="mx-6 inline-flex items-center gap-6">{w}<span className="text-accent">{["▓▒░", "◆", "░▒▓", "■"][i % 4]}</span></span>);
  return (
    <div className="dark overflow-hidden border-y border-border bg-muted py-3 font-pixel text-xl font-semibold tracking-wide">
      <div className="animate-marquee flex w-max whitespace-nowrap">{row}{row}</div>
    </div>
  );
}

/** The scroll-gradient reveal, as a power-on sequence between the hero and the course. */
export function BootSequence() {
  return (
    <div className="dark">
      <ScrollGradientReveal
        beforeColor="#080c09" gradient={["#0c2217", "#146a3a", "#3dff7a", "#d8ffe0"]} afterColor="#030a06"
        scrollLength={2.4} waveHeight={0.55} waveWidth={0.3} softness={0.42} grain={5}
        beforeText="INSERT COIN" beforeText2="scroll to boot the forge" beforeTextColor="#3dff7a" beforeTextColor2="rgba(61,255,122,.45)"
        afterText="SYSTEM ONLINE" afterText2="180 days. Two paths. One log." afterTextColor="#e8fbe9" afterTextColor2="rgba(232,251,233,.55)"
        fontFamily="'Pixelify Sans Variable', monospace" fontWeight={700} letterSpacing="0em" fontSize={72} tabletFontSize={56} phoneFontSize={34} lineHeight={1.1}
        label="Boot sequence"
      />
    </div>
  );
}

export function GlassWord() {
  return (
    <section className="dark relative bg-background" aria-label="Build, break, ship">
      <div className="relative h-[78vh] min-h-[480px] w-full"><ForgeWord /></div>
      <p className="pointer-events-none absolute inset-x-0 bottom-8 text-center font-label text-[10px] tracking-[.3em] text-muted-foreground">MOVE THROUGH THE LETTERS</p>
      <div className="mx-auto max-w-3xl px-5 pb-20 pt-6 text-center">
        <h2 className="font-pixel text-3xl font-semibold sm:text-4xl">AI can write the code. <span className="text-accent text-glow">You still have to be the engineer.</span></h2>
        <p className="mt-4 text-muted-foreground">Foundations teaches you to think without the autocomplete. Builder teaches you to direct agents without losing the plot. Both end the same way: a repo you can explain line by line.</p>
      </div>
    </section>
  );
}

function PathCard({ icon, name, tag, blurb, points, accent }: { icon: SpriteName; name: string; tag: string; blurb: string; points: string[]; accent: string }) {
  return (
    <Win title={`${name.toLowerCase()}.path`} icon={icon} className="h-full" bodyClassName="p-5">
      <div className="flex items-start gap-4">
        <div className="slot grid h-20 w-20 shrink-0 place-items-center"><PixelIcon name={icon} size={56} fx="float" /></div>
        <div><div className="font-label text-[9px] font-bold tracking-widest" style={{ color: accent }}>{tag}</div><h3 className="font-pixel text-3xl font-bold">{name}</h3></div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{blurb}</p>
      <ul className="mt-4 space-y-1.5 text-sm">{points.map((p) => <li key={p} className="flex gap-2"><span style={{ color: accent }}>▸</span>{p}</li>)}</ul>
    </Win>
  );
}

export function TwoPaths() {
  return (
    <section className="dark bg-background px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal><div className="mono-label text-accent">&gt; choose your path</div><h2 className="mt-2 max-w-2xl font-pixel text-4xl font-bold sm:text-5xl">Two paths. Same 180 days.</h2></Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal><PathCard icon="chip" name="Foundations" tag="NO AI ALLOWED" accent="#3a8dff" blurb="The slow, durable way. Build the mental models that make everything else easy." points={["C, data structures, algorithms, OS, networking, SQL", "One exact LeetCode problem a day, in order", "Write the log in your own words before you move on", "Boss-fight milestones at the end of each week"]} /></Reveal>
          <Reveal delay={0.1}><PathCard icon="robot" name="Builder" tag="SHIP WITH AGENTS" accent="#19c7a0" blurb="Direct AI like an engineer: spec it, review it, test it, and own the result." points={["A repo a day: APIs, agents, pipelines, deployments", "Prompting, evals and code review as real skills", "Every project ends with a README you can defend", "Same streaks, relics and squad as Foundations"]} /></Reveal>
        </div>
        <Reveal className="mt-8 text-center"><Link href="/syllabus"><Button size="lg"><PixelIcon name="book" size={22} play="hover" />Read the full syllabus</Button></Link></Reveal>
      </div>
    </section>
  );
}

export function Loop() {
  const steps: [SpriteName, string, string][] = [
    ["scroll", "Brief", "An AI briefing: what, why, and the traps."],
    ["pick", "Build", "Do the day's mission with your own hands."],
    ["sword", "Solve", "One exact LeetCode problem, in order."],
    ["floppy", "Log", "A line in the journal. Future you says thanks."],
    ["chest", "Reward", "XP, streak, and a chest with a relic inside."],
  ];
  return (
    <section id="loop" className="dark bg-background px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal><div className="mono-label text-accent">&gt; the daily loop</div><h2 className="mt-2 font-pixel text-4xl font-bold sm:text-5xl">Ninety minutes. Five steps.</h2></Reveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.07}>
              <div className="bevel group h-full p-4">
                <div className="flex items-center justify-between"><span className="font-label text-[10px] tracking-widest text-muted-foreground">0{i + 1}</span><span className="slot grid h-16 w-16 place-items-center"><PixelIcon name={icon} size={44} play="hover" fx="hop" /></span></div>
                <h3 className="mt-3 font-pixel text-2xl font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The scripted drawing the teaser plays: [x, y, palette index] in painting order. */
function scene(): [number, number, number][] {
  const cells: [number, number, number][] = [];
  const ell = (cx: number, cy: number, rx: number, ry: number, c: number, keep = (_x: number, _y: number) => true) => { for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry; if (dx * dx + dy * dy <= 1 && keep(x, y)) cells.push([x, y, c]); } };
  const rect = (x0: number, y0: number, w: number, h: number, c: number) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) cells.push([x, y, c]); };
  ell(12, 11, 9, 9, 10, (_x, y) => y < 17); ell(12, 13.5, 6.5, 7.5, 14); ell(12, 11, 9, 9, 10, (_x, y) => y <= 8);
  rect(7, 11, 10, 3, 8); cells.push([9, 12, 1], [14, 12, 1], [10, 12, 2], [15, 12, 2], [12, 15, 15]);
  cells.push([10, 18, 7], [11, 19, 7], [12, 19, 7], [13, 19, 7], [14, 18, 7], [5, 15, 6], [5, 16, 6]);
  rect(10, 20, 4, 2, 14); rect(5, 22, 14, 2, 3);
  return cells;
}

export function DrawDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const cells = useMemo(scene, []);
  const [n, setN] = useState(0);
  const [inView, setInView] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 }); io.observe(ref.current!); return () => io.disconnect(); }, []);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(cells.length); return; }
    const t = setInterval(() => setN((v) => (v > cells.length + 70 ? 0 : v + 4)), 34); return () => clearInterval(t);
  }, [inView, cells.length]);
  const av = useMemo(() => { const a = blankAvatar(24); for (const [x, y, c] of cells.slice(0, n)) a.px[y * 24 + x] = c; return a; }, [n, cells]);
  const last = cells[Math.min(n, cells.length) - 1];
  return (
    <div ref={ref} className="bevel p-[3px]">
      <div className="titlebar"><PixelIcon name="pencil" size={16} />canvas.exe<span className="ml-auto text-[9px] opacity-70">24×24 · LIVE DEMO</span></div>
      <div className="relative aspect-square w-full" style={{ background: "repeating-conic-gradient(#18211c 0 25%, #121a16 0 50%) 0 0 / calc(100% / 12) calc(100% / 12)" }}>
        <PixelAvatar avatar={av} size={0} className="!h-full !w-full" />
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(61,255,122,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(61,255,122,.13) 1px,transparent 1px)", backgroundSize: "calc(100% / 24) calc(100% / 24)" }} />
        {last && n < cells.length && <div aria-hidden className="pointer-events-none absolute border-2 border-accent" style={{ left: `${(last[0] / 24) * 100}%`, top: `${(last[1] / 24) * 100}%`, width: `${100 / 24}%`, height: `${100 / 24}%`, boxShadow: "0 0 12px hsl(var(--accent))" }} />}
      </div>
    </div>
  );
}

export function OperatorTeaser() {
  const tools = ["Pencil, eraser, fill", "Line and box", "Mirror mode for faces", "Recolour any swatch", "16, 24 or 32 grid", "Undo and redo"];
  return (
    <section className="dark bg-background px-5 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="mono-label text-accent">&gt; pixel studio</div>
          <h2 className="mt-2 font-pixel text-4xl font-bold sm:text-5xl">Draw your face. <span className="text-accent text-glow">Don&apos;t pick one.</span></h2>
          <p className="mt-4 max-w-md text-muted-foreground">No presets, no generators, no sliders. A blank grid and fifteen colours. Whatever you draw becomes your operator: on your card, on the leaderboard, in your share link.</p>
          <ul className="mt-5 grid max-w-md grid-cols-2 gap-x-4 gap-y-1.5 text-sm">{tools.map((p) => <li key={p} className="flex gap-2"><span className="text-accent">▸</span>{p}</li>)}</ul>
          <div className="mt-7 flex flex-wrap gap-3"><Link href="/studio"><Button variant="accent" size="lg"><PixelIcon name="pencil" size={22} play="hover" />Open the Studio</Button></Link></div>
        </Reveal>
        <Reveal delay={0.1}><div className="mx-auto w-full max-w-md"><DrawDemo /></div></Reveal>
      </div>
    </section>
  );
}

export function Rewards() {
  const feat = ["cam", "phoenix", "floppy"].map(relicById);
  const show = ["nightwatch", "unbroken", "archmage", "grandmaster"].map((id) => TITLES.find((t) => t.id === id)!);
  return (
    <section id="rewards" className="dark bg-background px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal><div className="mono-label text-accent">&gt; rewards that mean something</div><h2 className="mt-2 max-w-3xl font-pixel text-4xl font-bold sm:text-5xl">Streaks, relics and titles you actually earn.</h2></Reveal>
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="flex flex-wrap justify-center gap-6 lg:justify-start">
            {feat.map((r, i) => <div key={r.id} style={{ transform: `rotate(${(i - 1) * 3}deg) translateY(${i === 1 ? -14 : 0}px)` }}><RelicCard relic={r} /></div>)}
          </Reveal>
          <Reveal delay={0.1}>
            <div className="bevel p-5">
              <div className="flex items-center gap-2 font-label text-[10px] tracking-widest text-muted-foreground"><PixelIcon name="trophy" size={20} />FANTASY TITLES · {TITLES.length} TO EARN</div>
              <ul className="mt-4 space-y-2.5">{show.map((t) => <li key={t.id} className="slot flex items-center gap-3 px-3 py-2"><span className="h-3 w-3 shrink-0" style={{ background: RARITY_STYLE[t.rank].color, boxShadow: `0 0 10px ${RARITY_STYLE[t.rank].color}` }} /><div className="min-w-0"><div className="truncate font-pixel text-lg font-semibold" style={{ color: RARITY_STYLE[t.rank].color }}>{t.name}</div><div className="text-[11px] text-muted-foreground">{t.hint}</div></div></li>)}</ul>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">{([["flame", "Streaks"], ["gem", "XP & levels"], ["radar", "Squad board"]] as [SpriteName, string][]).map(([i, l]) => <div key={l} className="bevel-in group py-3"><PixelIcon name={i} size={32} play="hover" fx="hop" /><div className="mt-1 font-label text-[8px] tracking-widest">{l.toUpperCase()}</div></div>)}</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function OpenSource() {
  const [copied, setCopied] = useState(false);
  const cmd = `git clone ${SITE.repo}.git\ncd forge180\nnpm run setup\nnpm run dev`;
  return (
    <section className="dark bg-background px-5 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="mono-label text-accent">&gt; open source</div>
          <h2 className="mt-2 font-pixel text-4xl font-bold sm:text-5xl">Yours to run, fork and improve.</h2>
          <ul className="mt-5 space-y-2 text-muted-foreground">
            <li className="flex gap-2"><span className="text-accent">▸</span>Works with zero configuration. Progress saves in your browser.</li>
            <li className="flex gap-2"><span className="text-accent">▸</span>Add a Gemini key for AI briefings and Supabase for squads and public profiles. Both optional.</li>
            <li className="flex gap-2"><span className="text-accent">▸</span>The curriculum is plain TypeScript in <code className="text-foreground">lib/data</code>. Edit a day with a pull request.</li>
            <li className="flex gap-2"><span className="text-accent">▸</span>{SITE.license} licensed. Every sprite, sound and shader is drawn in code.</li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-3"><a href={SITE.repo} target="_blank" rel="noreferrer"><Button variant="accent" size="lg"><PixelIcon name="cube" size={22} play="hover" />View source</Button></a><Link href="/setup"><Button size="lg">Check setup</Button></Link></div>
        </Reveal>
        <Reveal delay={0.1}>
          <Win title="terminal" icon="term" scan bodyClassName="screen p-0 relative">
            <pre className="screen-glow overflow-x-auto p-5 font-mono text-[13px] leading-7">{cmd.split("\n").map((l, i) => <div key={i}><span className="opacity-60">$ </span>{l}</div>)}<div className="caret opacity-70">$ open http://localhost:3000</div></pre>
            <button onClick={() => { navigator.clipboard?.writeText(cmd); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="press bevel absolute right-3 top-3 z-10 h-7 px-2.5 font-label text-[9px] tracking-widest">{copied ? "COPIED" : "COPY"}</button>
          </Win>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="dark relative overflow-hidden bg-background px-5 py-24 text-center">
      <div className="mx-auto max-w-4xl">
        <AsciiReveal lines={["DAY 001"]} cols={80} rows={14} />
        <p className="mx-auto mt-6 max-w-md text-muted-foreground">The first day is the only one that needs courage. The other 179 only need a streak.</p>
        <Link href="/app" className="mt-8 inline-block"><Button variant="accent" size="lg">Begin Day 1 ▸</Button></Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="dark border-t border-border bg-background px-5 py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 font-label text-[10px] tracking-widest text-muted-foreground">
        <span className="flex items-center gap-2"><PixelIcon name="cube" size={20} />FORGE180 · {SITE.license} · OPEN SOURCE</span>
        <span className="flex gap-5"><Link href="/syllabus" className="hover:text-accent">SYLLABUS</Link><Link href="/studio" className="hover:text-accent">STUDIO</Link><Link href="/setup" className="hover:text-accent">SETUP</Link><a href={SITE.repo} target="_blank" rel="noreferrer" className="hover:text-accent">SOURCE</a></span>
      </div>
    </footer>
  );
}
