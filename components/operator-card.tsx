"use client";
import { useState } from "react";
import { AvatarFrame } from "@/components/pixel-avatar";
import { PixelIcon } from "@/components/pixel";
import { Win, Meter } from "@/components/retro";
import { Button } from "@/components/ui/button";
import { pngOf } from "@/lib/avatar";
import { renderCard } from "@/lib/card";
import { levelFloor } from "@/lib/game";
import { RARITY_STYLE } from "@/lib/relics";
import { rankOf, shareUrl, type Shared } from "@/lib/share";
import { titleById } from "@/lib/titles";

/** A read-only operator card: the 3D head, title, rank and stats, plus copy-link and download-PNG. */
export function OperatorCard({ data, children }: { data: Shared; children?: React.ReactNode }) {
  const [msg, setMsg] = useState("");
  const t = titleById(data.title), rs = RARITY_STYLE[t.rank];
  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(""), 2200); };
  const copy = async () => { try { await navigator.clipboard.writeText(shareUrl(location.origin, data)); flash("LINK COPIED"); } catch { flash("COPY FAILED"); } };
  const png = async () => {
    const face = pngOf(data.avatar, Math.max(4, Math.floor(360 / data.avatar.size)));
    const blob = await renderCard({ name: data.name, title: t.name, titleRank: t.rank, rank: rankOf(data.level), level: data.level, xp: data.xp, streak: data.streak, days: data.days, relics: data.relics, lc: data.lc }, face);
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `forge180-${data.name}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); flash("CARD SAVED");
  };
  const rows: [string, string | number][] = [["XP", data.xp], ["STREAK", `${data.streak} d`], ["DAYS CLEARED", `${data.days}/180`], ["RELICS", `${data.relics}/28`], ["LEETCODE", data.lc]];
  return (
    <Win title={`operator_${data.name}.card`} icon="pencil" className="mx-auto w-full max-w-3xl">
      <div className="grid gap-5 sm:grid-cols-[minmax(0,320px)_1fr]">
        <AvatarFrame avatar={data.avatar} className="aspect-[4/5] w-full" />
        <div className="flex flex-col">
          <div className="mono-label text-muted-foreground">&gt; operator</div>
          <h1 className="break-all font-pixel text-4xl font-bold uppercase leading-none sm:text-5xl">{data.name}</h1>
          <div className="mt-2 font-pixel text-xl font-semibold" style={{ color: rs.color }}>◆ {t.name}</div>
          <div className="mt-1 font-label text-[10px] tracking-widest text-muted-foreground">RANK {rankOf(data.level).toUpperCase()} · LEVEL {data.level}</div>
          <Meter value={(data.xp - levelFloor(data.level)) / Math.max(1, levelFloor(data.level + 1) - levelFloor(data.level))} className="mt-3 w-full max-w-xs" label="progress to next level" />
          <dl className="mt-5 grid grid-cols-2 gap-2">
            {rows.map(([k, v]) => <div key={k} className="bevel-in px-3 py-2"><dt className="font-label text-[8px] tracking-widest text-muted-foreground">{k}</dt><dd className="font-pixel text-2xl font-bold text-accent">{v}</dd></div>)}
          </dl>
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
            <Button variant="accent" onClick={copy}><PixelIcon name="key" size={18} play="hover" />Copy link</Button>
            <Button onClick={png}><PixelIcon name="floppy" size={18} play="hover" />Download card</Button>
            {children}
            <span aria-live="polite" className="font-label text-[9px] tracking-widest text-accent">{msg}</span>
          </div>
        </div>
      </div>
    </Win>
  );
}
