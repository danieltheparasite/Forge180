"use client";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Studio UI kit: hairline panels, compact controls, one consistent line-icon set. Scoped to the Studio. */

const P = {
  pencil: "M4 20l1.2-4.8L16 4.4 19.6 8 8.8 18.8zM13.5 6.9l3.6 3.6",
  eraser: "M4.5 14.5L12 6l7 6-6 7H8.5zM9 19h11M7.5 11.5l6 6",
  fill: "M5.5 11l6-6 7 7-6 6zM3 21h7M19.5 14.5c0 1.8 1.7 2.6 1.7 4a1.7 1.7 0 01-3.4 0c0-1.4 1.7-2.2 1.7-4z",
  pick: "M14 4.5l5.5 5.5-2.6 1-7.4 7.4H5.4v-4.1l7.4-7.4zM12.6 5.9l5.5 5.5",
  line: "M4 20L20 4",
  rect: "M4.5 6.5h15v11h-15z",
  ellipse: "M12 5.5c4.7 0 8.5 2.9 8.5 6.5s-3.8 6.5-8.5 6.5S3.5 15.6 3.5 12 7.3 5.5 12 5.5z",
  mirrorX: "M12 3.5v17M8.2 7L4 12l4.2 5M15.8 7l4.2 5-4.2 5",
  mirrorY: "M3.5 12h17M7 8.2L12 4l5 4.2M7 15.8L12 20l5-4.2",
  grid: "M4.5 4.5h15v15h-15zM4.5 9.5h15M4.5 14.5h15M9.5 4.5v15M14.5 4.5v15",
  dither: "M4.5 4.5h5v5h-5zM14.5 4.5h5v5h-5zM9.5 9.5h5v5h-5zM4.5 14.5h5v5h-5zM14.5 14.5h5v5h-5z",
  undo: "M9 7L4.5 11.5 9 16M5 11.5h9a5 5 0 010 10h-2",
  redo: "M15 7l4.5 4.5L15 16M19 11.5h-9a5 5 0 000 10h2",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  fit: "M4.5 9V4.5H9M15 4.5h4.5V9M19.5 15v4.5H15M9 19.5H4.5V15",
  flipH: "M12 3.5v17M8.5 7.5L3.5 12l5 4.5zM15.5 7.5l5 4.5-5 4.5z",
  flipV: "M3.5 12h17M7.5 8.5L12 3.5l4.5 5zM7.5 15.5l4.5 5 4.5-5z",
  outline: "M7 7h10v10H7zM3.5 3.5h17v17h-17z",
  trash: "M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7M10.5 10.5v6M13.5 10.5v6",
  down: "M12 4v11M7 11l5 5 5-5M5 20h14",
  link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1",
  card: "M3.5 6.5h17v11h-17zM7 10.5h4M7 14h6M15.5 10h2.5v4h-2.5z",
  keys: "M3.5 7.5h17v9h-17zM7 11h.01M10 11h.01M13 11h.01M17 11h.01M8 14h8",
  check: "M5 12.5l4.5 4.5L19 7.5",
  close: "M6 6l12 12M18 6L6 18",
  left: "M14.5 6L8.5 12l6 6", right: "M9.5 6l6 6-6 6", upA: "M6 14.5l6-6 6 6", downA: "M6 9.5l6 6 6-6",
} as const;
export type IconName = keyof typeof P;

export function Icon({ name, size = 18, className }: { name: IconName; size?: number; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="square" strokeLinejoin="miter" aria-hidden className={cn("shrink-0", className)}><path d={P[name]} /></svg>;
}

export const Kbd = ({ children }: { children: ReactNode }) => <kbd className="inline-block min-w-[16px] border border-border bg-muted px-1 text-center font-mono text-[9.5px] leading-[15px] text-muted-foreground">{children}</kbd>;

/** A hairline panel with a quiet header. */
export function Panel({ title, right, children, className, bodyClassName }: { title: string; right?: ReactNode; children: ReactNode; className?: string; bodyClassName?: string }) {
  return (
    <section className={cn("border border-border bg-card", className)}>
      <header className="flex h-8 items-center justify-between border-b border-border px-3"><h2 className="font-label text-[9px] font-normal uppercase tracking-[.16em] text-muted-foreground" style={{ fontFamily: "Silkscreen, monospace", letterSpacing: ".16em", lineHeight: 1 }}>{title}</h2>{right}</header>
      <div className={cn("p-3", bodyClassName)}>{children}</div>
    </section>
  );
}

/** Icon button for toolbars. `active` marks the selected tool. */
export function RailBtn({ icon, label, keys, active, onClick, disabled, size = 36 }: { icon: IconName; label: string; keys?: string; active?: boolean; onClick: () => void; disabled?: boolean; size?: number }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-label={label} aria-pressed={active} title={keys ? `${label} (${keys})` : label}
      className={cn("group relative grid shrink-0 place-items-center border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-35", active && "!border-accent/60 !bg-accent/10 !text-accent")} style={{ width: size, height: size }}>
      {active && <span className="absolute inset-y-1.5 left-0 w-[2px] bg-accent" />}
      <Icon name={icon} size={18} />
      <span className="pointer-events-none absolute left-full top-1/2 z-30 ml-2 hidden -translate-y-1/2 items-center gap-1.5 whitespace-nowrap border border-border bg-card px-2 py-1 font-mono text-[10.5px] text-foreground shadow-lg group-hover:flex group-focus-visible:flex max-lg:!hidden">{label}{keys && <Kbd>{keys}</Kbd>}</span>
    </button>
  );
}

/** Small text button with an optional icon. */
export function Btn({ children, icon, onClick, disabled, active, variant = "default", className, title }: { children?: ReactNode; icon?: IconName; onClick?: () => void; disabled?: boolean; active?: boolean; variant?: "default" | "primary" | "danger"; className?: string; title?: string }) {
  return (
    <button onClick={onClick} disabled={disabled} title={title} aria-pressed={active}
      className={cn("inline-flex h-8 items-center justify-center gap-1.5 border px-2.5 font-mono text-[11.5px] tracking-tight transition-colors disabled:pointer-events-none disabled:opacity-35",
        variant === "primary" ? "border-accent bg-accent font-semibold text-accent-foreground hover:brightness-110" : variant === "danger" ? "border-border text-muted-foreground hover:border-rec hover:text-rec" : "border-border bg-transparent text-foreground hover:bg-muted",
        active && "!border-accent/60 !bg-accent/10 !text-accent", className)}>
      {icon && <Icon name={icon} size={15} />}{children}
    </button>
  );
}

/** Segmented control. */
export function Seg<T extends string | number>({ value, onChange, options, label, className }: { value: T; onChange: (v: T) => void; options: { v: T; l: ReactNode; t?: string }[]; label: string; className?: string }) {
  return (
    <div role="radiogroup" aria-label={label} className={cn("inline-flex border border-border", className)}>
      {options.map((o, i) => <button key={String(o.v)} role="radio" aria-checked={value === o.v} title={o.t} onClick={() => onChange(o.v)} className={cn("h-7 min-w-[30px] px-2 font-mono text-[11px] transition-colors", i > 0 && "border-l border-border", value === o.v ? "bg-accent/12 text-accent" : "text-muted-foreground hover:bg-muted hover:text-foreground")} style={value === o.v ? { background: "hsl(var(--accent) / .13)" } : undefined}>{o.l}</button>)}
    </div>
  );
}

export const Label = ({ children, right }: { children: ReactNode; right?: ReactNode }) => <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-[.14em] text-muted-foreground" style={{ fontFamily: "Silkscreen, monospace" }}><span>{children}</span>{right}</div>;
