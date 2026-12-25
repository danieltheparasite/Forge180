"use client";
import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { PixelIcon } from "@/components/pixel";
import { Heading, Win } from "@/components/retro";
import { P1_DAYS, P1_WEEKS } from "@/lib/data/path1";
import { P2_DAYS, P2_WEEKS } from "@/lib/data/path2";
import { useStore } from "@/lib/store";
import type { PathId } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The whole course, readable without starting it. */
export default function Syllabus() {
  const { stats, ready } = useStore();
  const [path, setPath] = useState<PathId>("p1");
  const [open, setOpen] = useState<number | null>(1);
  const weeks = path === "p1" ? P1_WEEKS : P2_WEEKS;
  const cur = ready ? stats.day[path] : 0;
  return (
    <AppShell>
      <Heading kicker="the syllabus">180 days, laid out.</Heading>
      <p className="on-desk mt-2 max-w-2xl opacity-80">{path === "p1" ? "Foundations: no AI, all fundamentals. One exact LeetCode problem a day alongside." : "Builder: one repo a day, directed with AI and defended by you."} Open any day to preview it. Days unlock in order when you play.</p>
      <div role="radiogroup" aria-label="Path" className="mt-4 flex gap-1.5">
        {(["p1", "p2"] as PathId[]).map((p) => (
          <button key={p} role="radio" aria-checked={path === p} onClick={() => { setPath(p); setOpen(1); }} className={cn("press group flex h-10 items-center gap-2 px-3.5 font-pixel text-[15px]", path === p ? "bevel-in text-accent" : "bevel hover:brightness-110")}>
            <PixelIcon name={p === "p1" ? "chip" : "robot"} size={22} play={path === p ? "always" : "hover"} />{p === "p1" ? "Foundations" : "Builder"}
          </button>
        ))}
      </div>
      <Win title="how_it_works.txt" icon="scroll" className="mt-5" bodyClassName="p-4">
        <ul className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
          <li><b className="font-pixel text-base">Days unlock in order.</b> Your current day is the first one you have not cleared, not the calendar. Missing a day never breaks the plan; later days are preview-only so you cannot binge ahead.</li>
          <li><b className="font-pixel text-base">Streaks.</b> Any finished task counts for that day. Every 7 days of streak earns a freeze (max 2) that covers one missed day automatically.</li>
          <li><b className="font-pixel text-base">XP.</b> Task 20 · LeetCode 15 / 30 / 60 (easy / medium / hard) · log line 10 · day clear 50 · chest 25 to 300.</li>
          <li><b className="font-pixel text-base">Chests.</b> Clear a whole day to open one. The roll is seeded by you and the day, so it cannot be re-rolled.</li>
          <li><b className="font-pixel text-base">Pixel Dex.</b> Three sprites are free, then one more for every two tasks you finish. {96} to collect.</li>
          <li><b className="font-pixel text-base">LeetCode.</b> 342 problems in a fixed order with scheduled revisits, so the hard ones come back.</li>
        </ul>
      </Win>
      <div className="mt-5 space-y-2">
        {weeks.map((w) => {
          const on = open === w.n;
          const days = (path === "p1" ? P1_DAYS : P2_DAYS).filter((d) => d.week === w.n);
          return (
            <Win key={w.n} title={`week_${String(w.n).padStart(2, "0")}.dir`} icon={on ? "folder" : "folder"} bodyClassName="p-0">
              <button onClick={() => setOpen(on ? null : w.n)} aria-expanded={on} className="flex w-full items-center gap-3 p-3 text-left hover:bg-muted/40">
                <span className="slot grid h-10 w-10 shrink-0 place-items-center font-pixel text-lg font-bold">{w.n}</span>
                <span className="min-w-0 flex-1"><span className="block font-pixel text-xl font-semibold leading-tight">{w.title}</span><span className="block text-xs text-muted-foreground">Days {w.start}–{w.end} · {w.goal}</span></span>
                <span className="font-pixel text-lg text-accent">{on ? "▾" : "▸"}</span>
              </button>
              {on && (
                <ul className="border-t border-border">
                  {days.map((d) => {
                    const title = path === "p1" ? (d as (typeof P1_DAYS)[number]).title : (d as (typeof P2_DAYS)[number]).repo;
                    const sub = path === "p1" ? (d as (typeof P1_DAYS)[number]).output : (d as (typeof P2_DAYS)[number]).what;
                    return (
                      <li key={d.day}><Link href={`/day/${path}/${d.day}`} className="group flex items-center gap-3 px-3 py-2 hover:bg-muted/50">
                        <span className={cn("w-12 shrink-0 font-label text-[10px] tracking-widest", d.day < cur ? "text-accent" : "text-muted-foreground")}>{d.day < cur ? "✓ " : ""}D{String(d.day).padStart(3, "0")}</span>
                        <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{title}</span><span className="block truncate text-xs text-muted-foreground">{sub}</span></span>
                        <span className="text-accent opacity-0 transition-opacity group-hover:opacity-100">▸</span>
                      </Link></li>
                    );
                  })}
                </ul>
              )}
            </Win>
          );
        })}
      </div>
    </AppShell>
  );
}
