"use client";
import { useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { PixelIcon } from "@/components/pixel";
import { RelicCard } from "@/components/relic-card";
import { Heading, Meter, Tag, Win } from "@/components/retro";
import { DEX, DEX_TOTAL, dexNextIn, dexUnlocked } from "@/lib/dex";
import { BADGES } from "@/lib/game";
import { gsap, useGSAP } from "@/lib/gsap";
import { RARITY_STYLE, RELICS, SETS, type Rarity, type SetId } from "@/lib/relics";
import { TITLES, earnedTitles, titleById, titleCtx } from "@/lib/titles";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

type Tab = "relics" | "dex" | "titles" | "badges";
type Filter = "all" | "mine" | Rarity;

export default function VaultPage() {
  const { state, stats, setProfile } = useStore();
  const [tab, setTab] = useState<Tab>("relics");
  const [filter, setFilter] = useState<Filter>("all");
  const [set, setSet] = useState<SetId | "all">("all");
  const grid = useRef<HTMLDivElement>(null);
  const counts = useMemo(() => { const m: Record<string, number> = {}; Object.values(state.claimed).forEach((c) => { m[c.sticker] = (m[c.sticker] ?? 0) + 1; }); return m; }, [state.claimed]);
  const owned = new Set(Object.keys(counts));
  const earnedBadges = BADGES.filter((b) => b.value(stats) >= b.target).length;
  const ctx = useMemo(() => titleCtx(state, stats), [state, stats]);
  const earned = useMemo(() => new Set(earnedTitles(ctx).map((t) => t.id)), [ctx]);
  const wearing = titleById(state.profile?.title);

  useGSAP(() => { gsap.from(".vitem", { opacity: 0, y: 16, stagger: 0.02, duration: 0.4, ease: "steps(6)" }); }, { scope: grid, dependencies: [tab, filter, set] });

  const relics = RELICS.filter((r) => (set === "all" || r.set === set) && (filter === "all" ? true : filter === "mine" ? owned.has(r.id) : r.rarity === filter));

  return (
    <AppShell>
      <Heading kicker="the vault">Relics, titles &amp; badges</Heading>
      <div role="tablist" className="mt-5 flex flex-wrap gap-1.5">
        {([["relics", "chest", `${owned.size}/${RELICS.length}`], ["dex", "cube", `${dexUnlocked(stats.tasksDone)}/${DEX_TOTAL}`], ["titles", "trophy", `${earned.size}/${TITLES.length}`], ["badges", "gem", `${earnedBadges}/${BADGES.length}`]] as const).map(([t, icon, n]) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn("press group flex h-10 items-center gap-2 px-4 font-pixel text-[16px] capitalize", tab === t ? "bevel-in text-accent" : "bevel hover:brightness-110")}>
            <PixelIcon name={icon} size={22} play={tab === t ? "always" : "hover"} />{t}<span className="font-label text-[9px] opacity-70">{n}</span>
          </button>
        ))}
      </div>

      <div ref={grid} className="mt-5">
        {tab === "relics" && (
          <>
            <div className="mb-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {(Object.keys(SETS) as SetId[]).map((id) => {
                const all = RELICS.filter((r) => r.set === id), have = all.filter((r) => owned.has(r.id)).length, S = SETS[id];
                return (
                  <button key={id} onClick={() => setSet(set === id ? "all" : id)} className={cn("press group p-3 text-left", set === id ? "bevel-in glow-lime" : "bevel hover:brightness-110")}>
                    <div className="flex items-center gap-2"><PixelIcon name={S.icon} size={24} play="hover" /><span className="font-pixel text-base font-semibold leading-none">{S.name}</span></div>
                    <Meter value={have / all.length} className="mt-2" label={S.name} />
                    <div className="mt-1 font-label text-[8px] tracking-widest text-muted-foreground">{have}/{all.length} {have === all.length ? "· COMPLETE" : ""}</div>
                  </button>
                );
              })}
            </div>
            <div className="mb-5 flex flex-wrap gap-1.5">
              {(["all", "mine", "common", "rare", "epic", "legendary"] as Filter[]).map((f) => <button key={f} onClick={() => setFilter(f)} className={cn("press h-8 px-3 font-pixel text-[14px] capitalize", filter === f ? "bevel-in text-accent" : "bevel hover:brightness-110")}>{f}</button>)}
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] justify-items-center gap-5">
              {relics.map((r) => <div key={r.id} className="vitem"><RelicCard relic={r} owned={owned.has(r.id)} size="sm" count={counts[r.id]} /></div>)}
            </div>
            <p className="mt-6 text-sm on-desk opacity-80">Clear a full day to open a chest. Rarer relics drop less often and pay more XP. Finish a set to earn a title.</p>
          </>
        )}

        {tab === "dex" && (
          <>
            <div className="bevel mb-5 flex flex-wrap items-center gap-4 p-4">
              <PixelIcon name="cube" size={40} fx="float" />
              <div className="min-w-0 flex-1"><div className="font-pixel text-xl font-semibold">Pixel Dex <span className="font-label text-[10px] tracking-widest text-muted-foreground">{dexUnlocked(stats.tasksDone)}/{DEX_TOTAL}</span></div>
                <Meter value={dexUnlocked(stats.tasksDone) / DEX_TOTAL} className="mt-2" label="Pixel dex progress" /></div>
              <div className="text-xs text-muted-foreground">{dexNextIn(stats.tasksDone) ? `${dexNextIn(stats.tasksDone)} more finished task${dexNextIn(stats.tasksDone) > 1 ? "s" : ""} unlocks the next sprite.` : "Complete. Every sprite is yours."} Three are free; then one for every two tasks you finish.</div>
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-2.5">
              {DEX.map((d) => { const ok = d.i < dexUnlocked(stats.tasksDone); return (
                <div key={d.i} className="vitem slot group flex flex-col items-center gap-1 px-1 py-2.5 text-center" title={ok ? d.name : `Locked: sprite ${d.i + 1}`}>
                  {ok ? <PixelIcon name={d.sprite} size={48} pal={d.pal} play="hover" fx="hop" /> : <span className="grid h-12 w-12 place-items-center font-pixel text-2xl text-muted-foreground/50">?</span>}
                  <span className={cn("w-full truncate font-label text-[8px] tracking-widest", ok ? "text-foreground" : "text-muted-foreground/50")}>{ok ? d.name.toUpperCase() : `#${String(d.i + 1).padStart(2, "0")}`}</span>
                </div>); })}
            </div>
          </>
        )}

        {tab === "titles" && (
          <div className="grid gap-3 md:grid-cols-2">
            {TITLES.map((t) => {
              const ok = earned.has(t.id), on = wearing.id === t.id, rs = RARITY_STYLE[t.rank];
              return (
                <div key={t.id} className={cn("vitem bevel flex items-center gap-3 p-3", !ok && "opacity-60")}>
                  <span className="slot grid h-12 w-12 shrink-0 place-items-center"><span className="block h-4 w-4" style={{ background: ok ? rs.color : "hsl(var(--border))", boxShadow: ok ? `0 0 14px ${rs.color}` : undefined }} /></span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-pixel text-xl font-semibold" style={{ color: ok ? rs.color : undefined }}>{ok ? t.name : "??? ??? ???"}</div>
                    <div className="text-xs text-muted-foreground">{t.hint}</div>
                    <div className="mt-1 font-label text-[8px] tracking-widest" style={{ color: rs.color }}>{rs.label.toUpperCase()}</div>
                  </div>
                  {ok && <button onClick={() => setProfile({ title: t.id })} aria-pressed={on} className={cn("press h-8 px-3 font-pixel text-sm", on ? "bevel-in text-accent" : "bevel hover:brightness-110")}>{on ? "Worn" : "Wear"}</button>}
                </div>
              );
            })}
          </div>
        )}

        {tab === "badges" && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BADGES.map((b) => {
              const v = b.value(stats), ok = v >= b.target;
              return (
                <div key={b.id} className={cn("vitem bevel flex items-center gap-4 p-4", ok && "glow-lime")}>
                  <div className={cn("grid h-14 w-14 shrink-0 place-items-center font-pixel text-base font-bold", ok ? "bevel !bg-accent text-accent-foreground" : "slot text-muted-foreground")}>{b.glyph}</div>
                  <div className="min-w-0 flex-1"><div className={cn("font-medium", !ok && "text-muted-foreground")}>{b.name} {ok && <Tag tone="acc">earned</Tag>}</div><div className="text-xs text-muted-foreground">{b.desc}</div>
                    <Meter value={Math.min(1, v / b.target)} className="mt-2 h-3" label={b.name} /></div>
                  <div className="font-label text-[9px] text-muted-foreground">{Math.min(v, b.target)}/{b.target}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
