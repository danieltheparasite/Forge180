"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Heading, Win } from "@/components/retro";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/config";
import { cn } from "@/lib/utils";

type Level = "ok" | "warn" | "off";
interface Check { id: string; label: string; level: Level; detail: string }

/** A boot-time diagnostics screen. Nothing here is required: every optional feature degrades gracefully. */
export default function SetupPage() {
  const [checks, setChecks] = useState<Check[] | null>(null);
  useEffect(() => {
    (async () => {
      const out: Check[] = [];
      let h: { gemini: boolean; geminiModel: string; supabase: boolean; node: string } | null = null;
      try { h = await (await fetch("/api/health", { cache: "no-store" })).json(); } catch { /* static export */ }
      out.push({ id: "app", label: "App server", level: h ? "ok" : "warn", detail: h ? `Running on Node ${h.node}` : "Could not reach /api/health" });
      out.push({ id: "gemini", label: "AI briefings (Gemini)", level: h?.gemini ? "ok" : "off", detail: h?.gemini ? `Key found. Model: ${h.geminiModel}` : "Optional. Without a key, offline briefings are used. Add GEMINI_API_KEY to .env.local." });
      out.push({ id: "supabase", label: "Accounts, squads, public wall (Supabase)", level: h?.supabase ? "ok" : "off", detail: h?.supabase ? "URL and key found. Run supabase/schema.sql once in the SQL editor." : "Optional. Without it, progress saves in this browser and shared links still work." });
      let gl2 = false; try { gl2 = !!document.createElement("canvas").getContext("webgl2"); } catch { /* none */ }
      out.push({ id: "webgl", label: "WebGL 2 (3D hero, glass type, boot reveal)", level: gl2 ? "ok" : "warn", detail: gl2 ? "Available" : "Not available. The landing page falls back to plain text; the app itself does not need WebGL." });
      let ls = false; try { localStorage.setItem("forge180:probe", "1"); localStorage.removeItem("forge180:probe"); ls = true; } catch { /* blocked */ }
      out.push({ id: "storage", label: "Local save", level: ls ? "ok" : "warn", detail: ls ? "Progress will persist in this browser" : "Storage is blocked (private mode?). Progress will not persist." });
      out.push({ id: "motion", label: "Motion", level: "ok", detail: matchMedia("(prefers-reduced-motion: reduce)").matches ? "Reduced motion is on: animations are held still" : "Full animation" });
      setChecks(out);
    })();
  }, []);
  const mark = { ok: ["[ OK ]", "text-accent"], warn: ["[WARN]", "text-amber"], off: ["[ -- ]", "text-muted-foreground"] } as const;
  return (
    <AppShell>
      <div className="mx-auto max-w-3xl">
        <Heading kicker="diagnostics">Setup check</Heading>
        <Win title="boot.log" icon="term" scan className="mt-5" bodyClassName="screen p-5 font-mono text-[13px] leading-7">
          <div className="screen-glow relative z-[1]">
            <div className="opacity-70">FORGE180 BIOS v1 · {SITE.license}</div>
            {checks === null ? <div className="caret">probing</div> : checks.map((c) => (
              <div key={c.id} className="mt-3"><div><span className={cn("mr-2 font-bold", mark[c.level][1])}>{mark[c.level][0]}</span>{c.label}</div><div className="pl-[4.2rem] text-[12px] opacity-70">{c.detail}</div></div>
            ))}
          </div>
        </Win>
        <div className="bevel mt-5 p-5 text-sm">
          <div className="font-pixel text-xl font-semibold">The 60-second setup</div>
          <pre className="bevel-in mt-3 overflow-x-auto p-3 font-mono text-[12.5px] leading-6">{`git clone ${SITE.repo}.git
cd forge180
npm run setup     # installs, creates .env.local, checks your Node version
npm run dev       # http://localhost:3000`}</pre>
          <p className="mt-3 text-muted-foreground">Everything works with no keys. Add <code>GEMINI_API_KEY</code> for AI briefings, and the two <code>NEXT_PUBLIC_SUPABASE_*</code> values for accounts, squads and public profiles. Restart the dev server after editing <code>.env.local</code>.</p>
          <div className="mt-4 flex flex-wrap gap-2"><Link href="/app"><Button variant="accent">Go to base camp</Button></Link><a href={SITE.repo} target="_blank" rel="noreferrer"><Button>README</Button></a></div>
        </div>
      </div>
    </AppShell>
  );
}
