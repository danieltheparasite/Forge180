"use client";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { OperatorCard } from "@/components/operator-card";
import { Button } from "@/components/ui/button";
import { fromJSON } from "@/lib/avatar";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import type { Shared } from "@/lib/share";
import { TITLES } from "@/lib/titles";

type Row = { username: string; avatar: unknown; title: string | null; bio: string | null; xp: number; level: number; streak: number; days_cleared: number; lc_solved: number; relics: number | null };

export default function PublicProfile({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params);
  const [d, setD] = useState<(Shared & { bio?: string }) | null | "none">(null);
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) { setD("none"); return; }
    sb.from("profiles").select("username, avatar, title, bio, xp, level, streak, days_cleared, lc_solved, relics").ilike("username", decodeURIComponent(username)).maybeSingle().then(({ data }) => {
      const r = data as Row | null;
      const avatar = r ? fromJSON(r.avatar) : null;
      if (!r || !avatar) { setD("none"); return; }
      setD({ name: r.username, avatar, title: TITLES.find((t) => t.name === r.title)?.id ?? "apprentice", level: r.level, xp: r.xp, streak: r.streak, days: r.days_cleared, relics: r.relics ?? 0, lc: r.lc_solved, bio: r.bio ?? undefined });
    });
  }, [username]);
  return (
    <AppShell>
      {d === null ? <div className="bevel mx-auto h-72 max-w-3xl animate-pulse" /> : d === "none" ? (
        <div className="bevel mx-auto max-w-md p-6 text-center">
          <h1 className="font-pixel text-2xl">No operator here</h1>
          <p className="mt-2 text-sm text-muted-foreground">{supabaseConfigured ? "That callsign has no public profile (yet)." : "Public profiles need cloud accounts, which are off on this deployment. Shared links from the Lab still work."}</p>
          <Link href="/studio"><Button className="mt-4" variant="accent">Open the Studio</Button></Link>
        </div>
      ) : (
        <OperatorCard data={d}>{d.bio && <p className="basis-full pt-3 text-sm text-muted-foreground">“{d.bio}”</p>}</OperatorCard>
      )}
    </AppShell>
  );
}
