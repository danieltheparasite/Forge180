"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Flame } from "@/components/flame";
import { PixelIcon } from "@/components/pixel";
import { Portrait } from "@/components/portrait";
import { Heading, Tag, Win } from "@/components/retro";
import { Button } from "@/components/ui/button";
import { localDate } from "@/lib/game";
import { getSupabase } from "@/lib/supabase";
import { useStore } from "@/lib/store";
import { gsap, useGSAP } from "@/lib/gsap";
import { titleById } from "@/lib/titles";
import { cn } from "@/lib/utils";

interface Row { username: string; xp: number; level: number; streak: number; days: number; lc: number; today: boolean; thumb?: string | null; title?: string | null; me?: boolean }
interface Op { username: string; thumb: string | null; title: string | null; level: number }
// clearly-labelled sample players, shown only when no cloud squad is connected
const BOTS: Row[] = [
  { username: "ada_bot", xp: 3120, level: 6, streak: 21, days: 24, lc: 61, today: true }, { username: "linus_clone", xp: 2210, level: 5, streak: 9, days: 17, lc: 40, today: true },
  { username: "grace_h", xp: 1480, level: 4, streak: 5, days: 12, lc: 28, today: false }, { username: "null_pointer", xp: 640, level: 3, streak: 2, days: 6, lc: 11, today: false },
];

export default function SquadPage() {
  const { user, stats, state, cloud, ready } = useStore();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [wall, setWall] = useState<Op[]>([]);
  const [copied, setCopied] = useState(false);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    const me: Row = { username: user?.username ?? "you", xp: stats.xp, level: stats.level, streak: stats.streak, days: Math.max(stats.cleared.p1, stats.cleared.p2), lc: stats.lcSolved, today: stats.activeToday, thumb: state.profile?.thumb, title: titleById(state.profile?.title).name, me: true };
    const sb = getSupabase();
    if (!cloud || !user || !sb) { setRows([...BOTS, me].sort((a, b) => b.xp - a.xp)); return; }
    sb.from("profiles").select("username,xp,level,streak,days_cleared,lc_solved,updated_at,thumb,title").eq("squad", user.squad).order("xp", { ascending: false }).limit(50)
      .then(({ data }) => {
        const r: Row[] = (data ?? []).map((p) => ({ username: p.username, xp: p.xp, level: p.level, streak: p.streak, days: p.days_cleared, lc: p.lc_solved, today: localDate(p.updated_at) === localDate(new Date()), thumb: p.thumb, title: p.title, me: p.username === user.username }));
        if (!r.some((x) => x.me)) r.push(me);
        setRows(r.sort((a, b) => b.xp - a.xp));
      });
    sb.from("profiles").select("username,thumb,title,level").eq("is_public", true).not("thumb", "is", null).order("updated_at", { ascending: false }).limit(18).then(({ data }) => setWall((data ?? []) as Op[]));
  }, [ready, user, cloud, state.profile?.thumb, state.profile?.title, stats.xp, stats.streak, stats.level, stats.lcSolved, stats.cleared.p1, stats.cleared.p2, stats.activeToday]);

  useGSAP(() => { if (rows) gsap.from(".lrow", { opacity: 0, x: -24, stagger: 0.05, duration: 0.4, ease: "steps(6)" }); }, { scope: list, dependencies: [rows?.length] });

  const invite = user ? `${typeof window !== "undefined" ? window.location.origin : ""}/login?squad=${encodeURIComponent(user.squad)}` : "";
  const demo = !cloud || !user;
  const medal = ["#ffcf3f", "#cfd6d2", "#c9803a"];

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl">
        <Heading kicker={demo ? "demo squad" : `squad · ${user!.squad}`}>Leaderboard</Heading>
        {demo && <div className="bevel mt-3 p-4 text-sm">You are seeing <b>sample players</b>. {cloud ? <><Link href="/login" className="font-medium underline underline-offset-4">Create an account</Link> and share your squad code to compete with real friends.</> : "Squads need a Supabase project; see the README. Everything else works without one."}</div>}
        {!demo && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={() => { navigator.clipboard?.writeText(invite); setCopied(true); setTimeout(() => setCopied(false), 1500); }}><PixelIcon name="key" size={16} play="hover" />{copied ? "Copied" : "Copy invite link"}</Button>
            <span className="text-xs on-desk opacity-70">Friends who join with this link land on your board.</span>
          </div>
        )}
        <div ref={list} className="mt-5 space-y-2">
          {rows === null ? [0, 1, 2, 3].map((i) => <div key={i} className="bevel h-16 animate-pulse" />) : rows.map((r, i) => (
            <div key={r.username} className={cn("lrow bevel flex items-center gap-3 p-2.5", r.me && "glow-lime")}>
              <div className="grid h-9 w-9 shrink-0 place-items-center font-pixel text-lg font-bold text-black" style={{ background: medal[i] ?? "hsl(var(--muted))", color: i < 3 ? "#000" : undefined, boxShadow: "inset 1px 1px 0 rgba(255,255,255,.5), inset -2px -2px 0 rgba(0,0,0,.3)" }}>{i + 1}</div>
              <Portrait thumb={r.thumb} size={44} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 font-pixel text-lg font-semibold leading-none"><Link href={r.thumb && !BOTS.some((b) => b.username === r.username) ? `/u/${r.username}` : "#"} className="truncate hover:text-accent">{r.username}</Link>{r.me && <Tag tone="acc">YOU</Tag>}{r.today && <i className="rec-dot" style={{ background: "hsl(var(--live))", boxShadow: "0 0 8px hsl(var(--live))" }} title="Active today" />}</div>
                <div className="mt-1 truncate font-label text-[8px] tracking-widest text-muted-foreground">{r.title ? `◆ ${r.title.toUpperCase()} · ` : ""}LV{r.level} · {r.days}D · {r.lc} LC</div>
              </div>
              <div className="flex items-center gap-1 font-pixel text-lg font-bold"><Flame size={22} lit={r.streak > 0} />{r.streak}</div>
              <div className="w-20 text-right font-pixel text-lg font-bold tabular-nums">{r.xp}<span className="ml-0.5 font-label text-[8px] font-normal text-muted-foreground">XP</span></div>
            </div>
          ))}
        </div>

        {wall.length > 0 && (
          <Win title="the_wall.log" icon="cam" className="mt-8" bodyClassName="p-4">
            <div className="mono-label mb-3 text-muted-foreground">Latest public operators</div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(84px,1fr))] gap-3">
              {wall.map((o) => <Link key={o.username} href={`/u/${o.username}`} className="group text-center"><Portrait thumb={o.thumb} size={84} className="group-hover:on" /><div className="mt-1 truncate font-pixel text-sm">{o.username}</div></Link>)}
            </div>
          </Win>
        )}
      </div>
    </AppShell>
  );
}
