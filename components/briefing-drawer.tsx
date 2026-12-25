"use client";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { PixelIcon } from "@/components/pixel";
import { gsap } from "@/lib/gsap";
import type { Link as ResLink } from "@/lib/resources";
import { fallbackBrief, type BriefReq } from "@/lib/briefing";
import { useStore } from "@/lib/store";
import { Scramble } from "@/components/scramble";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface DrawerItem { req: BriefReq; title: string; kicker: string; key: string; xp: number; links: ResLink[]; locked?: boolean }

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((t, i) =>
    t.startsWith("**") ? <strong key={i}>{t.slice(2, -2)}</strong>
    : t.startsWith("`") ? <code key={i} className="bevel-in px-1 py-0.5 font-mono text-[12.5px]">{t.slice(1, -1)}</code>
    : <Fragment key={i}>{t}</Fragment>);
}

function Spoiler({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(false);
  return (
    <button onClick={() => setShown(true)} className={cn("blk w-full border border-dashed border-border px-3 py-2 text-left text-sm transition", !shown && "cursor-pointer select-none blur-[5px] hover:blur-[3px]")}>
      {children}{!shown && <span className="sr-only"> (click to reveal)</span>}
    </button>
  );
}

function Rendered({ text, hints }: { text: string; hints: boolean }) {
  const out: ReactNode[] = [];
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l.trim()) continue;
    if (l.startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      const body = code.join("\n");
      out.push(
        <div key={i} className="blk relative">
          <pre className="overflow-x-auto whitespace-pre-wrap screen p-3 pr-16 font-mono text-[12.5px] leading-relaxed">{body}</pre>
          <button onClick={() => navigator.clipboard?.writeText(body)} className="press bevel absolute right-2 top-2 z-10 px-2 py-1 font-label text-[9px] uppercase tracking-widest">Copy</button>
        </div>,
      );
    } else if (l.startsWith("## ")) out.push(<h4 key={i} className="blk mono-label mt-5 text-muted-foreground">{l.slice(3)}</h4>);
    else if (/^[-*] /.test(l)) out.push(<div key={i} className="blk flex gap-2 text-[15px] leading-relaxed"><span className="mt-[9px] h-2 w-2 shrink-0 bg-accent" /><span>{inline(l.slice(2))}</span></div>);
    else if (hints && /^Hint [123]:/.test(l)) {
      const n = +l[5];
      out.push(n === 1 ? <div key={i} className="blk bevel-in px-3 py-2 text-sm">{inline(l)}</div> : <Spoiler key={i}>{inline(l)}</Spoiler>);
    } else out.push(<p key={i} className="blk text-[15px] leading-relaxed">{inline(l)}</p>);
  }
  return <div className="space-y-2">{out}</div>;
}

export function BriefingDrawer({ item, onClose }: { item: DrawerItem; onClose: () => void }) {
  const { state, stats, toggle, visit } = useStore();
  const [text, setText] = useState<string | null>(null);
  const [source, setSource] = useState<string>("");
  const panel = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const done = !!state.done[item.key];
  const visited = !!state.visited[item.key];
  const cacheKey = `forge180:brief:${item.req.kind}:${item.req.day}:${item.req.index ?? item.req.problemId}`;

  useEffect(() => {
    gsap.fromTo(panel.current, { xPercent: 100 }, { xPercent: 0, duration: 0.5, ease: "power3.out" });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [onClose]);

  useEffect(() => {
    let alive = true;
    const cached = (() => { try { return localStorage.getItem(cacheKey); } catch { return null; } })();
    if (cached) { setText(cached); setSource("cached"); return; }
    (async () => {
      try {
        const r = await fetch("/api/brief", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...item.req, streak: stats.streak, level: stats.level }) });
        const d = await r.json();
        if (!alive) return;
        setText(d.text); setSource(d.source);
        if (d.source === "gemini") try { localStorage.setItem(cacheKey, d.text); } catch { /* quota */ }
      } catch {
        if (alive) { setText(fallbackBrief(item.req)); setSource("fallback"); }
      }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey]);

  useEffect(() => {
    if (text && body.current) gsap.fromTo(body.current.querySelectorAll(".blk"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.07, ease: "steps(6)" });
  }, [text]);

  const close = () => gsap.to(panel.current, { xPercent: 100, duration: 0.3, ease: "power2.in", onComplete: onClose });
  const primary = item.links[0];

  return (
    <div className="fixed inset-0 z-[70] bg-black/60" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={panel} className="bevel absolute inset-y-0 right-0 flex w-full max-w-xl flex-col !bg-background">
        <div className="titlebar !h-auto items-start !gap-3 !p-4 !normal-case !tracking-normal"><div className="hidden"></div>
          <div className="min-w-0 flex-1">
            <div className="mono-label flex items-center gap-1.5 opacity-80"><PixelIcon name="scroll" size={16} play="always" />{item.kicker}</div>
            <Scramble as="h3" text={item.title} className="mt-1 block font-pixel text-2xl leading-tight text-foreground" />
          </div>
          <button aria-label="Close" onClick={close} className="press bevel grid h-8 w-8 place-items-center font-pixel text-lg text-foreground">×</button>
        </div>

        <div ref={body} className="flex-1 overflow-y-auto p-5">
          {text === null ? (
            <div className="space-y-3">
              <div className="mono-label caret text-muted-foreground">Decrypting briefing</div>
              {[80, 100, 64, 90, 55].map((w, i) => <div key={i} className="bevel-in h-3 animate-pulse" style={{ width: `${w}%`, animationDelay: `${i * 120}ms` }} />)}
            </div>
          ) : (
            <>
              <Rendered text={text} hints={item.req.kind === "lc"} />
              <div className="mono-label mt-6 text-muted-foreground/70">{source === "gemini" ? "Generated by Gemini" : source === "cached" ? "Saved briefing" : "Offline briefing"}</div>
            </>
          )}
        </div>

        <div className="space-y-2.5 border-t border-border p-4">
          {item.locked ? (
            <div className="bevel-in p-3 text-center text-sm text-muted-foreground">Locked preview. Finish the earlier days first.</div>
          ) : (
            <>
              <a href={primary.url} target="_blank" rel="noopener noreferrer" onClick={() => visit(item.key)}>
                <Button variant="accent" size="lg" className="w-full"><PixelIcon name="key" size={20} play="hover" />{visited ? "Open again: " : "Go: "}{primary.label.length > 38 ? primary.label.slice(0, 36) + "…" : primary.label}</Button>
              </a>
              {item.links.length > 1 && (
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {item.links.slice(1).map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground">{l.label}</a>)}
                </div>
              )}
              <Button variant={done ? "outline" : "default"} size="lg" className="w-full" onClick={() => toggle(item.key)}>
                {done ? <><PixelIcon name="gem" size={20} />Completed. Tap to undo</> : <>Mark complete (+{item.xp} XP)</>}
              </Button>
              {visited && !done && <p className="text-center text-xs text-muted-foreground">Finished the work? Come back and check it off.</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
