"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AsciiReveal } from "@/components/ascii-reveal";
import { PixelIcon } from "@/components/pixel";
import { Win } from "@/components/retro";
import { Button } from "@/components/ui/button";
import { downloadIcs } from "@/lib/ics";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";
import type { PathId } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Day 000. One choice and one click: pick a path, begin. The reminder time is optional. */
export function BeginCeremony() {
  const { begin, setSettings } = useStore();
  const router = useRouter();
  const [path, setPath] = useState<PathId>("p1");
  const [time, setTime] = useState("18:00");
  const [remind, setRemind] = useState(false);
  const [phase, setPhase] = useState<"setup" | "count">("setup");
  const [count, setCount] = useState<string>("3");
  const numRef = useRef<HTMLDivElement>(null);

  const go = () => {
    setPhase("count");
    setSettings({ path });
    begin(remind ? time : "");
    const tl = gsap.timeline({ delay: 0.15, onComplete: () => router.push(`/day/${path}/1`) });
    ["3", "2", "1", "GO"].forEach((s) => {
      tl.add(() => setCount(s));
      tl.fromTo(numRef.current, { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "steps(6)" });
      tl.to(numRef.current, { opacity: 0.2, duration: 0.3 }, "+=0.15");
    });
  };

  if (phase === "count")
    return (
      <div className="dark scanlines fixed inset-0 z-[75] grid place-items-center bg-background text-foreground">
        <div className="text-center"><div className="mono-label text-muted-foreground">Day 001 begins</div><div ref={numRef} className="font-pixel text-[22vw] font-bold leading-none text-accent text-glow sm:text-[14rem]">{count}</div></div>
      </div>
    );

  return (
    <div className="mx-auto max-w-3xl py-2">
      <Win title="day_000.exe" icon="term" bodyClassName="p-5 sm:p-8">
        <div className="mono-label text-muted-foreground">Day 000 · the commitment</div>
        <AsciiReveal lines={["BEGIN"]} cols={60} rows={11} onView={false} className="mt-2" />
        <h1 className="mt-4 text-3xl leading-tight sm:text-4xl">Everyone who is great at this started on a Day 1. This is yours.</h1>
        <p className="mt-3 text-muted-foreground">Two hours a day, 180 days. Pick a path to start. You can switch any day.</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Starting path">
          {([["p1", "Foundations", "No AI. C, algorithms, OS, networks, databases, ML from scratch.", "chip"], ["p2", "Builder", "Heavy AI. One new GitHub repo a day across 21 genres.", "robot"]] as const).map(([id, name, desc, icon]) => (
            <button key={id} role="radio" aria-checked={path === id} onClick={() => setPath(id)} className={cn("group press p-4 text-left", path === id ? "bevel-in glow-lime" : "bevel hover:brightness-110")}>
              <div className="flex items-center gap-3"><span className="slot grid h-14 w-14 place-items-center"><PixelIcon name={icon} size={40} play={path === id ? "always" : "hover"} /></span>
                <div><div className="font-label text-[9px] tracking-widest text-muted-foreground">PATH {id === "p1" ? 1 : 2}</div><div className="font-pixel text-2xl font-semibold">{name}</div></div></div>
              <div className="mt-2 text-sm text-muted-foreground">{desc}</div>
            </button>
          ))}
        </div>

        <div className="mt-5">
          <label className="flex cursor-pointer items-center gap-2 text-sm"><input type="checkbox" checked={remind} onChange={(e) => setRemind(e.target.checked)} className="h-4 w-4 accent-[hsl(var(--accent))]" />Remind me at the same time every day <span className="text-muted-foreground">(optional)</span></label>
          {remind && (
            <div className="mt-3 flex flex-wrap items-end gap-4">
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} aria-label="Daily start time" className="bevel-in h-11 px-4 font-mono text-lg outline-none focus:ring-2 focus:ring-accent" />
              <button onClick={() => downloadIcs(time)} className="pb-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">Add to my calendar (.ics)</button>
            </div>
          )}
        </div>

        <Button variant="accent" size="lg" className="glow-lime mt-7 w-full text-lg sm:w-auto" onClick={go}>Begin the 180 days ▸</Button>
        <p className="mt-3 text-xs text-muted-foreground">You start with +50 XP already in the bank. No account needed.</p>
      </Win>
    </div>
  );
}
