"use client";
import Link from "next/link";
import { useRef } from "react";
import { AppShell } from "@/components/app-shell";
import { AsciiReveal } from "@/components/ascii-reveal";
import { BeginCeremony } from "@/components/begin-ceremony";
import { Flame } from "@/components/flame";
import { Heatmap } from "@/components/heatmap";
import { JourneyMap } from "@/components/journey-map";
import { PixelIcon } from "@/components/pixel";
import { Portrait } from "@/components/portrait";
import { ProgressRing } from "@/components/progress-ring";
import { Meter, Tag, Win } from "@/components/retro";
import { Button } from "@/components/ui/button";
import { P1_DAYS } from "@/lib/data/path1";
import { P2_DAYS } from "@/lib/data/path2";
import { BADGES, dayCleared, localDate, taskCount } from "@/lib/game";
import { downloadIcs } from "@/lib/ics";
import { useStore } from "@/lib/store";
import { gsap, useGSAP } from "@/lib/gsap";
import { titleById } from "@/lib/titles";
import type { PathId } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const { state, stats, ready, setSettings, user } = useStore();
  const root = useRef<HTMLDivElement>(null);
  const path: PathId = state.settings.path;

  useGSAP(() => {
    if (!ready || !state.startedAt) return;
    gsap.from(".reveal", { opacity: 0, y: 20, stagger: 0.06, duration: 0.5, ease: "steps(8)" });
    gsap.utils.toArray<HTMLElement>(".count").forEach((el) => {
      const to = +(el.dataset.v ?? 0);
      const o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.1, ease: "power2.out", onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
    });
  }, { scope: root, dependencies: [ready, state.startedAt, path] });

  if (!ready) return <AppShell><div className="bevel h-[60vh] animate-pulse" /></AppShell>;
  if (!state.startedAt) return <AppShell><BeginCeremony /></AppShell>;

  const day = Math.min(180, stats.day[path]);
  const finished = stats.day[path] > 180;
  const info = path === "p1" ? P1_DAYS[day - 1] : P2_DAYS[day - 1];
  const title = path === "p1" ? (info as (typeof P1_DAYS)[number]).title : (info as (typeof P2_DAYS)[number]).repo;
  const total = taskCount(path, day);
  let doneN = 0;
  for (let i = 0; i < total; i++) if (state.done[`${path}:${day}:${i}`]) doneN++;
  void dayCleared;

  const today = localDate(new Date());
  const doneToday = (pre: string) => Object.entries(state.done).some(([k, t]) => k.startsWith(pre) && localDate(t) === today);
  const quests = [
    { label: "Complete a mission", ok: doneToday("p1:") || doneToday("p2:") },
    { label: "Solve a LeetCode problem", ok: doneToday("lc:") },
    { label: "Write your one-line log", ok: doneToday("jr:") },
  ];
  const last7 = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return { ds: localDate(d), label: "SMTWTFS"[d.getDay()] }; });
  const nextBadges = BADGES.map((b) => ({ b, v: b.value(stats) })).filter((x) => x.v < x.b.target).sort((a, c) => c.v / c.b.target - a.v / a.b.target).slice(0, 3);
  const hr = new Date().getHours();
  const greet = hr < 5 ? "Burning the midnight oil" : hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
  const wearing = titleById(state.profile?.title);

  return (
    <AppShell>
      <div ref={root} className="space-y-5">
        <div className="reveal flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="mono-label on-desk opacity-70">&gt; {greet}{user ? `, ${user.username}` : ""}</div>
            <h1 className="on-desk mt-1 text-4xl sm:text-5xl dark:text-glow">{finished ? "You finished the path." : <>Day {day} is waiting.</>}</h1>
          </div>
          <div role="radiogroup" aria-label="Path" className="flex gap-1.5">
            {(["p1", "p2"] as PathId[]).map((p) => (
              <button key={p} role="radio" aria-checked={path === p} onClick={() => setSettings({ path: p })} className={cn("press group flex h-10 items-center gap-2 px-3.5 font-pixel text-[15px]", path === p ? "bevel-in text-accent" : "bevel hover:brightness-110")}>
                <PixelIcon name={p === "p1" ? "chip" : "robot"} size={22} play={path === p ? "always" : "hover"} />
                {p === "p1" ? "Foundations" : "Builder"} <span className="font-label text-[9px] opacity-70">D{Math.min(180, stats.day[p])}</span>
              </button>
            ))}
          </div>
        </div>

        <Win title="mission_briefing.exe" icon="scroll" className="reveal" scan bodyClassName="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_auto]">
          <div>
            <Tag tone={path === "p1" ? "p1" : "p2"}>Today&apos;s mission</Tag>
            <AsciiReveal key={`${path}${day}`} lines={[`DAY ${String(day).padStart(3, "0")}`]} cols={70} rows={10} onView={false} className="mt-3 max-w-xl" />
            <h2 className="mt-2 text-3xl leading-tight">{title}</h2>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">{path === "p1" ? (info as (typeof P1_DAYS)[number]).output : (info as (typeof P2_DAYS)[number]).what}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href={`/day/${path}/${day}`}><Button variant="accent" size="lg" className="glow-lime">{doneN ? "Continue" : "Start"} Day {day} ▸</Button></Link>
              {state.dailyTime && <button onClick={() => downloadIcs(state.dailyTime!)} className="flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 hover:underline">Daily at {state.dailyTime} · add to calendar</button>}
            </div>
          </div>
          <div className="flex items-center justify-center">
            <ProgressRing value={total ? doneN / total : 0} size={160} stroke={14}>
              <div><div className="font-pixel text-4xl font-bold">{doneN}/{total}</div><div className="mono-label text-[9px] text-muted-foreground">{path === "p1" ? "missions" : "steps"}</div></div>
            </ProgressRing>
          </div>
        </Win>

        {!state.profile?.avatar && (
          <Link href="/studio" className="reveal group bevel flex items-center gap-4 p-3 hover:brightness-110">
            <Portrait size={52} /><div className="min-w-0 flex-1"><div className="font-pixel text-xl font-semibold">Draw your operator</div><div className="text-sm text-muted-foreground">Pixel by pixel, in your own hand. Wear your titles, share your card. Takes five minutes.</div></div>
            <span className="font-pixel text-lg text-accent transition-transform group-hover:translate-x-1">▸</span>
          </Link>
        )}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Win title="streak.log" icon="flame" className="reveal" bodyClassName="p-4">
            <div className="flex items-center justify-between"><div className="mono-label text-muted-foreground">Streak</div>
              {stats.freezes > 0 && <Tag tone="p1" className="flex items-center gap-1" >❄ {stats.freezes} freeze</Tag>}</div>
            <div className="mt-2 flex items-center gap-2"><Flame size={52} lit={stats.streak > 0} /><div><span className="count font-pixel text-5xl font-bold tabular-nums" data-v={stats.streak}>0</span><span className="ml-1 text-sm text-muted-foreground">days</span></div></div>
            <div className="mt-3 flex justify-between">
              {last7.map((d) => <div key={d.ds} className="text-center"><div className={cn("h-6 w-6", stats.heat[d.ds] ? "bg-ember" : d.ds === today ? "bevel-in outline-dashed outline-1 outline-foreground/50" : "bevel-in")} style={stats.heat[d.ds] ? { boxShadow: "inset 1px 1px 0 rgba(255,255,255,.4), inset -2px -2px 0 rgba(0,0,0,.35)" } : undefined} /><div className="mt-1 font-label text-[8px] text-muted-foreground">{d.label}</div></div>)}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">{stats.activeToday ? "Streak extended today." : stats.streak ? "One finished task keeps it alive today." : "Finish one task to light the flame."} Best: {stats.best}. A freeze is earned every 7 days.</p>
          </Win>

          <Win title="rank.sys" icon="trophy" className="reveal" bodyClassName="p-4">
            <div className="mono-label text-muted-foreground">Level</div>
            <div className="mt-2 flex items-baseline gap-2"><span className="font-pixel text-5xl font-bold">{stats.level}</span><span className="font-pixel text-xl">{stats.levelName}</span></div>
            <div className="mt-1 font-pixel text-sm text-accent">◆ {wearing.name}</div>
            <Meter value={Math.max(0.03, stats.prog)} className="mt-3" label="XP to next level" />
            <div className="mt-2 flex justify-between font-label text-[9px] tracking-widest text-muted-foreground"><span>{stats.xp} XP</span><span>{stats.nextXp - stats.xp} TO LV{stats.level + 1}</span></div>
          </Win>

          <Win title="progress.dat" icon="floppy" className="reveal" bodyClassName="space-y-3 p-4 text-sm">
            {([["Foundations days", stats.cleared.p1, 180, "#3a8dff"], ["Builder repos", stats.cleared.p2, 180, "#19c7a0"], ["LeetCode solved", stats.lcSolved, 342, "#ffcf3f"]] as const).map(([l, v, m, c]) => (
              <div key={l}><div className="flex justify-between"><span>{l}</span><b className="font-pixel text-base">{v}/{m}</b></div><Meter value={v / m} color={c} className="mt-1" label={l} /></div>
            ))}
          </Win>

          <Win title="daily_quests.txt" icon="term" className="reveal" bodyClassName="p-4">
            <ul className="space-y-2.5">
              {quests.map((q) => (
                <li key={q.label} className="flex items-center gap-2.5 text-sm"><span className={cn("slot grid h-6 w-6 place-items-center font-pixel text-sm", q.ok && "on text-accent")}>{q.ok ? "✓" : ""}</span><span className={q.ok ? "text-muted-foreground line-through" : ""}>{q.label}</span></li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">{quests.every((q) => q.ok) ? "Perfect day. Nice." : "Quests reset at midnight."}</p>
          </Win>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Win title="activity.map" icon="radar" className="reveal" bodyClassName="p-4">
            <div className="mb-3 flex items-center justify-between"><div className="mono-label text-muted-foreground">Last 26 weeks</div><div className="font-label text-[9px] tracking-widest text-muted-foreground">{stats.activeDates.length} ACTIVE DAYS</div></div>
            <Heatmap heat={stats.heat} />
          </Win>
          <Win title="closest_badges" icon="gem" className="reveal" bodyClassName="p-4" right={<Link href="/vault" className="mr-1 text-[9px] underline">VAULT</Link>}>
            <div className="space-y-3">
              {nextBadges.map(({ b, v }) => (
                <div key={b.id} className="flex items-center gap-3">
                  <div className="slot grid h-10 w-10 shrink-0 place-items-center font-pixel text-sm font-bold">{b.glyph}</div>
                  <div className="min-w-0 flex-1"><div className="text-sm font-medium">{b.name}</div><Meter value={v / b.target} className="mt-1 h-3" label={b.name} /></div>
                  <div className="font-label text-[9px] text-muted-foreground">{Math.min(v, b.target)}/{b.target}</div>
                </div>
              ))}
            </div>
          </Win>
        </div>

        <div className="reveal"><JourneyMap path={path} /></div>
      </div>
    </AppShell>
  );
}
