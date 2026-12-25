"use client";
import { useRef } from "react";
import { PixelIcon } from "@/components/pixel";
import { Tag } from "@/components/retro";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props {
  done: boolean; title: string; sub?: string; xp: number; tag?: string; tagTone?: "E" | "M" | "H" | "R" | "n";
  visited?: boolean; locked?: boolean; index: number; onOpen: () => void; onToggle: () => void;
}

export function MissionRow({ done, title, sub, xp, tag, tagTone = "n", visited, locked, index, onOpen, onToggle }: Props) {
  const box = useRef<HTMLButtonElement>(null);
  const click = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (locked) return;
    if (!done && box.current) gsap.fromTo(box.current, { scale: 0.7 }, { scale: 1, duration: 0.45, ease: "steps(5)" });
    onToggle();
  };
  return (
    <div role="button" tabIndex={0} onClick={onOpen} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen())}
      className={cn("mission group bevel flex cursor-pointer items-center gap-3.5 p-3 pr-4 transition-[filter] hover:brightness-110", done && "!bg-accent/10", locked && "opacity-70")}>
      <button ref={box} onClick={click} aria-label={done ? "Mark incomplete" : "Mark complete"} aria-pressed={done}
        className={cn("slot grid h-10 w-10 shrink-0 place-items-center", done && "on", locked && "cursor-not-allowed")}>
        {locked ? <PixelIcon name="lock" size={22} play="off" /> : done ? <PixelIcon name="gem" size={26} play="always" fps={3} /> : <span className="font-pixel text-base text-muted-foreground">{index + 1}</span>}
      </button>
      <div className="min-w-0 flex-1">
        <div className={cn("text-[14.5px] font-medium leading-snug", done && "text-muted-foreground line-through decoration-foreground/30")}>{title}</div>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {tag && <Tag tone={tagTone}>{tag}</Tag>}
          <Tag>+{xp} XP</Tag>
          {visited && !done && <Tag tone="p2">resource opened</Tag>}
          {sub && <span className="truncate text-xs text-muted-foreground">{sub}</span>}
        </div>
      </div>
      <div className="hidden items-center gap-1 font-pixel text-sm text-muted-foreground transition-colors group-hover:text-accent sm:flex">Brief me<span className="transition-transform group-hover:translate-x-1">▸</span></div>
    </div>
  );
}
