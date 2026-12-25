"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useRef, useState } from "react";
import { PixelIcon } from "@/components/pixel";
import { RelicCard } from "@/components/relic-card";
import { Tag, Win } from "@/components/retro";
import { AppShell } from "@/components/app-shell";
import { AsciiReveal } from "@/components/ascii-reveal";
import { BriefingDrawer, type DrawerItem } from "@/components/briefing-drawer";
import { MissionRow } from "@/components/mission-row";
import { ProgressRing } from "@/components/progress-ring";
import { Button } from "@/components/ui/button";
import { P1_DAYS, P1_MILESTONES, P1_WEEKS } from "@/lib/data/path1";
import { P2_DAYS, P2_MILESTONES, P2_WEEKS } from "@/lib/data/path2";
import { lcUrl, lcSearchUrl } from "@/lib/data/leetcode";
import { arenaCleared, dayCleared, kChest, kJournal, kLc, kTask, lcFor, lcXp, taskCount, XP } from "@/lib/game";
import { P2_STEPS, p2Links, resolveResource } from "@/lib/resources";
import { relicById, RARITY_STYLE } from "@/lib/relics";
import { useStore } from "@/lib/store";
import { gsap, useGSAP } from "@/lib/gsap";
import type { PathId } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function DayPage() {
  const params = useParams<{ path: string; n: string }>();
  const path: PathId = params.path === "p2" ? "p2" : "p1";
  const n = Math.min(180, Math.max(1, parseInt(params.n) || 1));
  const { state, stats, toggle, visit, setJournal, ready } = useStore();
  const [drawer, setDrawer] = useState<DrawerItem | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const [jr, setJr] = useState<string | null>(null);

  const p1 = P1_DAYS[n - 1], p2 = P2_DAYS[n - 1];
  const week = (path === "p1" ? P1_WEEKS : P2_WEEKS)[(path === "p1" ? p1 : p2).week - 1];
  const lc = lcFor(n);
  const locked = ready && n > stats.day[path];
  const milestone = (path === "p1" ? P1_MILESTONES : P2_MILESTONES)[n];

  const missions: DrawerItem[] = path === "p1"
    ? p1.tasks.map((t, i) => ({ req: { kind: "p1", day: n, index: i }, title: t, kicker: `Path 1 · Day ${n} · task ${i + 1}`, key: kTask("p1", n, i), xp: XP.task, links: [resolveResource(p1.resource)], locked }))
    : (() => { const l = p2Links(p2); return P2_STEPS.map((s, i) => ({ req: { kind: "p2" as const, day: n, index: i }, title: `${s.key === "README" ? "README + GIF" : s.key}: ${s.title}`, kicker: `Path 2 · ${p2.repo} · step ${i + 1}`, key: kTask("p2", n, i), xp: XP.task, links: [l[i]], locked })); })();
  const arena: DrawerItem[] = lc.map((p) => ({ req: { kind: "lc", day: n, problemId: p.id }, title: `${p.id}. ${p.title}`, kicker: `LeetCode · ${p.diff === "E" ? "Easy" : p.diff === "M" ? "Medium" : "Hard"}${p.revisit ? " · revisit" : ""}`, key: kLc(n, p.id), xp: lcXp(p), links: [{ label: "Open on LeetCode", url: lcUrl(p) }, { label: "Link broken? Search by name", url: lcSearchUrl(p) }], locked }));

  const doneM = missions.filter((m) => state.done[m.key]).length;
  const doneA = arena.filter((m) => state.done[m.key]).length;
  const total = missions.length + arena.length;
  const pct = total ? (doneM + doneA) / total : 0;
  const cleared = ready && dayCleared(state, path, n);
  const claimed = state.claimed[kChest(path, n)];
  const jKey = kJournal(path, n);
  const jText = jr ?? state.journal[jKey] ?? "";

  useGSAP(() => {
    if (!ready) return;
    gsap.from(".mission", { opacity: 0, y: 18, stagger: 0.06, duration: 0.5, ease: "steps(7)" });
    gsap.from(".side-card", { opacity: 0, x: 18, stagger: 0.08, duration: 0.5, ease: "steps(7)", delay: 0.15 });
  }, { scope: root, dependencies: [ready, path, n] });

  const open = (it: DrawerItem) => setDrawer(it);
  const prevHref = n > 1 ? `/day/${path}/${n - 1}` : null;
  const nextHref = n < 180 ? `/day/${path}/${n + 1}` : null;

  return (
    <AppShell>
      <div ref={root}>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Link href="/app" className="press bevel flex h-9 items-center gap-1.5 px-3 font-pixel text-[15px] hover:brightness-110">◂ Base camp</Link>
          <div className="ml-auto flex gap-1.5">
            {(["p1", "p2"] as PathId[]).map((p) => (
              <Link key={p} href={`/day/${p}/${n}`} className={cn("press flex h-9 items-center px-3.5 font-pixel text-[15px]", path === p ? "bevel-in text-accent" : "bevel hover:brightness-110")}>{p === "p1" ? "Foundations" : "Builder"}</Link>
            ))}
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <div className="space-y-5">
            <Win title={`day_${String(n).padStart(3, "0")}.exe`} icon={path === "p1" ? "chip" : "robot"} scan bodyClassName="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Tag tone={path === "p1" ? "p1" : "p2"}>{path === "p1" ? "Path 1 · Foundations" : "Path 2 · Builder"}</Tag>
                <span className="mono-label text-muted-foreground">Week {week.n} · {week.title}</span>
              </div>
              <AsciiReveal key={`${path}${n}`} lines={[`DAY ${String(n).padStart(3, "0")}`]} cols={78} rows={11} onView={false} className="mt-3" />
              <h1 className="mt-2 text-3xl leading-tight sm:text-4xl">{path === "p1" ? p1.title : p2.repo}</h1>
              {path === "p1" ? (
                <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground"><PixelIcon name="book" size={18} play="off" className="mt-0.5" /><span><b className="text-foreground">Study:</b> {p1.resource}. <b className="text-foreground">Done when:</b> {p1.output}.</span></p>
              ) : (
                <div className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                  <div className="bevel-in p-3"><div className="mono-label text-muted-foreground">Build</div>{p2.what}</div>
                  <div className="bevel-in p-3"><div className="mono-label text-muted-foreground">Stack</div>{p2.stack}</div>
                  <div className="bevel-in !bg-accent/15 p-3"><div className="mono-label text-muted-foreground">Wow feature</div>{p2.wow}</div>
                </div>
              )}
              {path === "p2" && <p className="mt-3 text-xs text-muted-foreground">Genre: <b className="uppercase text-foreground">{p2.genre}</b> · This week&apos;s AI technique: <b className="text-foreground">{week.title}</b></p>}
            </Win>

            {locked && (
              <div className="bevel flex items-center gap-3 p-4 text-sm"><PixelIcon name="lock" size={28} play="off" />
                <span>Preview only. You are on <b>Day {stats.day[path]}</b>. Clear it first, then this opens. The plan works because you do not binge ahead.</span>
                <Link href={`/day/${path}/${stats.day[path]}`} className="ml-auto shrink-0"><Button size="sm" variant="accent">Go to Day {stats.day[path]}</Button></Link>
              </div>
            )}

            <section>
              <div className="mb-3 flex items-end justify-between"><h2 className="on-desk text-2xl">{path === "p1" ? "Missions" : "Build steps"}</h2><span className="mono-label on-desk opacity-70">{doneM}/{missions.length} done</span></div>
              <div className="space-y-2.5">
                {missions.map((m, i) => (
                  <MissionRow key={m.key} index={i} done={!!state.done[m.key]} title={m.title} xp={m.xp} locked={locked} visited={!!state.visited[m.key]}
                    onOpen={() => open(m)} onToggle={() => toggle(m.key)} />
                ))}
              </div>
            </section>

            <section>
              <div className="mb-3 flex items-end justify-between"><h2 className="on-desk text-2xl"><PixelIcon name="sword" size={26} className="mr-2 -mt-1" play="hover" />LeetCode arena</h2><span className="mono-label on-desk opacity-70">{doneA}/{arena.length} solved{arenaCleared(state, n) ? " · +40 XP" : ""}</span></div>
              <div className="space-y-2.5">
                {arena.map((m, i) => {
                  const p = lc[i];
                  return <MissionRow key={m.key} index={i} done={!!state.done[m.key]} title={m.title} xp={m.xp} locked={locked} visited={!!state.visited[m.key]}
                    tag={p.revisit ? "Revisit" : p.diff === "E" ? "Easy" : p.diff === "M" ? "Medium" : "Hard"} tagTone={p.revisit ? "R" : p.diff}
                    sub={p.revisit ? "Solve again from scratch" : undefined} onOpen={() => open(m)} onToggle={() => toggle(m.key)} />;
                })}
              </div>
            </section>

            {milestone && (
              <div className="bevel flex gap-3 p-4 text-sm leading-relaxed outline outline-2 outline-gold/60"><PixelIcon name="trophy" size={32} className="shrink-0" fx="float" /><div><b className="font-pixel text-base">{milestone.split(":")[0]}:</b>{milestone.split(":").slice(1).join(":")}</div></div>
            )}

            <section className="bevel p-4">
              <label className="flex items-center gap-2 text-sm font-medium" htmlFor="jr"><PixelIcon name="floppy" size={20} play="hover" />One-line log <span className="font-mono text-xs font-normal text-muted-foreground">+10 XP</span></label>
              <input id="jr" value={jText} onChange={(e) => setJr(e.target.value)} onBlur={() => { setJournal(jKey, jText); setJr(null); }} onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()} maxLength={180} disabled={locked}
                placeholder="What did you learn, or what broke today?" className="bevel-in mt-2 w-full px-3.5 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-accent" />
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <div className="side-card bevel flex items-center gap-5 p-5">
              <ProgressRing value={pct} size={112} stroke={11}><div><div className="font-pixel text-2xl font-bold">{Math.round(pct * 100)}%</div><div className="mono-label text-[9px] text-muted-foreground">of day</div></div></ProgressRing>
              <div className="text-sm"><div className="font-medium">{doneM + doneA}/{total} tasks</div><div className="mt-1 text-muted-foreground">{cleared ? "Mission cleared. Chest unlocked." : `${missions.length - doneM} mission${missions.length - doneM === 1 ? "" : "s"} to unlock the chest.`}</div></div>
            </div>

            <div className="side-card bevel p-5">
              <div className="flex items-center gap-2 font-pixel text-lg font-medium"><PixelIcon name="chest" size={24} play="hover" />Day reward</div>
              {claimed ? (
                <div className="mt-3 flex flex-col items-center"><RelicCard relic={relicById(claimed.sticker)} size="md" /><div className="mono-label mt-2" style={{ color: RARITY_STYLE[relicById(claimed.sticker).rarity].color }}>+{claimed.bonus} XP</div></div>
              ) : cleared ? (
                <Button variant="accent" className="glow-lime mt-3 w-full" onClick={() => window.dispatchEvent(new CustomEvent("forge:chest", { detail: { path, day: n } }))}>Open your chest</Button>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">Clear every {path === "p1" ? "mission" : "build step"} to open a chest. Relics are rare. Legendary ones exist.</p>
              )}
            </div>

            <div className="side-card bevel flex items-center justify-between p-2">
              {prevHref ? <Link href={prevHref} className="press bevel flex h-9 items-center gap-1 px-3 font-pixel text-[15px]">◂ Day {n - 1}</Link> : <span />}
              {nextHref && <Link href={nextHref} className="press bevel flex h-9 items-center gap-1 px-3 font-pixel text-[15px]">Day {n + 1} ▸</Link>}
            </div>
            <p className="px-1 text-xs on-desk opacity-70">Task limit for the day: 2 hours. {taskCount(path, n)} {path === "p1" ? "missions" : "steps"} + {lc.length} problems.</p>
          </aside>
        </div>
      </div>
      {drawer && <BriefingDrawer item={drawer} onClose={() => setDrawer(null)} />}
    </AppShell>
  );
}
