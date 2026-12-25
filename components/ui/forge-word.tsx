"use client";
import { useEffect, useState } from "react";
import { FluidType } from "@/components/ui/fluid-type";

/** A pixel cube drawn as three faces with hairline gaps, in FluidType's mark format (100x100 box centred on 0). */
const CUBE = { paths: ["M0 -46L40 -23L0 0L-40 -23Z", "M-40 -17L-4 4V46L-40 25Z", "M40 -17L4 4V46L40 25Z"] };

/**
 * FluidType, themed: phosphor and amber glass over the pixel face, with a plain outlined fallback
 * for browsers without WebGL2 so the words never disappear.
 */
export function ForgeWord({ lines = ["BUILD", "BREAK", "SHIP"], className = "" }: { lines?: string[]; className?: string }) {
  const [mode, setMode] = useState<"wait" | "gl" | "plain">("wait");
  useEffect(() => {
    let alive = true;
    let gl2 = false;
    try { gl2 = !!document.createElement("canvas").getContext("webgl2"); } catch { /* no webgl */ }
    if (!gl2) { setMode("plain"); return; }
    document.fonts.load("700 100px 'Pixelify Sans Variable'").catch(() => {}).finally(() => alive && setMode("gl"));
    return () => { alive = false; };
  }, []);
  if (mode === "plain") {
    return <div className={`grid h-full place-items-center font-pixel font-bold leading-[.9] ${className}`}>{lines.map((l) => <div key={l} className="text-[clamp(64px,16vw,200px)]" style={{ WebkitTextStroke: "2px hsl(var(--accent) / .55)", color: "transparent" }}>{l}</div>)}</div>;
  }
  if (mode === "wait") return <div className="h-full w-full" aria-hidden />;
  return (
    <FluidType
      lines={lines}
      mark={CUBE}
      colors={["#0a5c36", "#3dffb0", "#b3261e", "#ffb347"]}
      outline="rgba(120,255,170,0.3)"
      spill={0.2}
      aberration={55}
      className={`font-pixel font-bold ${className}`}
    />
  );
}
