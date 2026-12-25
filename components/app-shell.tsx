"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { PixelIcon } from "@/components/pixel";
import { Portrait } from "@/components/portrait";
import { Meter } from "@/components/retro";
import { SITE } from "@/lib/config";
import type { SpriteName } from "@/lib/sprites";
import { titleById } from "@/lib/titles";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const NAV: { href: string; label: string; icon: SpriteName }[] = [
  { href: "/app", label: "Camp", icon: "crt" },
  { href: "/syllabus", label: "Syllabus", icon: "book" },
  { href: "/squad", label: "Squad", icon: "trophy" },
  { href: "/vault", label: "Vault", icon: "chest" },
  { href: "/studio", label: "Studio", icon: "pencil" },
];

export function XpBar({ className }: { className?: string }) {
  const { stats } = useStore();
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="font-label text-[10px] font-bold tracking-widest">LV{stats.level}</div>
      <Meter value={Math.max(0.03, stats.prog)} className="w-24" label="XP to next level" />
      <div className="hidden whitespace-nowrap font-label text-[10px] tracking-widest text-muted-foreground 2xl:block">{stats.xp} XP</div>
    </div>
  );
}

const Tray = ({ children, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) => <button {...p} className="press bevel grid h-9 w-9 place-items-center font-pixel text-base hover:brightness-110">{children}</button>;

export function AppShell({ children, wide }: { children: ReactNode; wide?: boolean }) {
  const pathname = usePathname();
  const { stats, state, setSettings, user, ready } = useStore();
  const title = titleById(state.profile?.title);
  const w = wide ? "max-w-[1400px]" : "max-w-6xl";
  return (
    <div className="relative min-h-screen pb-24 md:pb-10">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md">
        <div className={cn("bevel mx-auto flex h-[52px] items-center gap-3 px-3", w, "md:mt-2")}>
          <Link href="/" className="group flex items-center gap-2 font-pixel text-xl font-bold tracking-tight"><PixelIcon name="cube" size={28} play="hover" />FORGE180</Link>
          <nav className="ml-2 hidden gap-0.5 md:flex" aria-label="Main">
            {NAV.map((n) => {
              const on = pathname === n.href || (n.href !== "/app" && pathname.startsWith(n.href));
              return <Link key={n.href} href={n.href} className={cn("group flex h-9 items-center gap-2 whitespace-nowrap px-2.5 font-pixel text-[15px] font-medium", on ? "bevel-in text-accent" : "hover:bg-muted/60")}><PixelIcon name={n.icon} size={20} play={on ? "always" : "hover"} />{n.label}</Link>;
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2.5">
            <div className={cn("bevel-in flex h-9 items-center gap-1.5 px-2.5", ready && stats.atRisk && !stats.activeToday && "ring-1 ring-ember/70")} title={stats.activeToday ? "Streak safe for today" : stats.streak ? "Finish one task today to extend your streak" : "Start a streak today"}>
              <PixelIcon name="flame" size={22} play={ready && stats.streak > 0 ? "always" : "off"} fps={6} pal={ready && stats.streak > 0 ? undefined : { o: "#4a5a52", y: "#5f7268", w: "#8fa399" }} />
              <span className="font-pixel text-lg font-bold tabular-nums">{ready ? stats.streak : 0}</span>
            </div>
            <XpBar className="hidden lg:flex" />
            <Tray aria-label="Toggle sound" onClick={() => setSettings({ sound: !state.settings.sound })}>{state.settings.sound ? "♪" : "×"}</Tray>
            <Tray aria-label="Toggle theme" title={state.settings.theme === "dark" ? "Switch to Daylight" : "Switch to Night shift"} onClick={() => setSettings({ theme: state.settings.theme === "dark" ? "light" : "dark" })}>{state.settings.theme === "dark" ? "☀" : "☾"}</Tray>
            <Link href="/studio" className="group flex items-center gap-2" title={`${user?.username ?? state.profile?.name ?? "Operator"} · ${title.name}`}>
              <Portrait thumb={state.profile?.thumb} size={36} />
              <span className="hidden leading-tight 2xl:block"><span className="block font-pixel text-sm font-semibold">{state.profile?.name || user?.username || "Operator"}</span><span className="block max-w-[11rem] truncate font-label text-[8px] tracking-widest text-muted-foreground">{title.name}</span></span>
            </Link>
            {!user && <Link href="/login" className="press bevel hidden h-9 items-center gap-1.5 whitespace-nowrap px-3 font-pixel text-sm xl:flex">Sign in</Link>}
          </div>
        </div>
      </header>
      <main className={cn("mx-auto px-4 pt-6", w)}>{children}</main>
      <footer className={cn("mx-auto mt-14 px-4 pb-2 font-label text-[9px] tracking-widest on-desk opacity-60", w)}>
        FORGE180 · OPEN SOURCE · {SITE.license} · <a className="underline" href={SITE.repo} target="_blank" rel="noreferrer">SOURCE</a>
      </footer>
      {/* mobile hotbar */}
      <nav className="bevel fixed inset-x-2 bottom-2 z-40 flex justify-around p-1 md:hidden" aria-label="Main">
        {NAV.map((n) => {
          const on = pathname === n.href || (n.href !== "/app" && pathname.startsWith(n.href));
          return <Link key={n.href} href={n.href} className={cn("slot group flex h-14 w-14 flex-col items-center justify-center gap-0.5 font-label text-[7px] tracking-wider", on && "on text-accent")}><PixelIcon name={n.icon} size={26} play={on ? "always" : "hover"} />{n.label.split(" ")[0].toUpperCase()}</Link>;
        })}
      </nav>
    </div>
  );
}
