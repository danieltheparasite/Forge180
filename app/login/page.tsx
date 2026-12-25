"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { AsciiReveal } from "@/components/ascii-reveal";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const field = "bevel-in w-full px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-accent";

export default function LoginPage() {
  const { user, cloud, signIn, signUp, signOut, setSquad, syncing, stats } = useStore();
  const router = useRouter();
  const [mode, setMode] = useState<"in" | "up">("up");
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [username, setUsername] = useState(""); const [squad, setSquadCode] = useState("");
  const [msg, setMsg] = useState<{ t: "err" | "ok"; s: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [newSquad, setNewSquad] = useState("");

  useEffect(() => { const q = new URLSearchParams(window.location.search).get("squad"); if (q) setSquadCode(q); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg(null);
    if (mode === "up") {
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) { setMsg({ t: "err", s: "Username: 3-20 letters, numbers or underscores." }); setBusy(false); return; }
      const r = await signUp(email, password, username, squad);
      if (r.error) setMsg({ t: "err", s: r.error });
      else if (r.needsConfirm) setMsg({ t: "ok", s: "Check your inbox and confirm your email, then sign in. Your guest progress will move into the account." });
      else router.push("/app");
    } else {
      const r = await signIn(email, password);
      if (r.error) setMsg({ t: "err", s: r.error }); else router.push("/app");
    }
    setBusy(false);
  };

  if (user)
    return (
      <AppShell>
        <div className="mx-auto max-w-lg space-y-4 py-6">
          <div className="card-surface p-6">
            <div className="mono-label text-muted-foreground">Signed in</div>
            <h1 className="mt-1 text-4xl">{user.username}</h1>
            <p className="text-sm text-muted-foreground">{user.email} · {syncing ? "syncing…" : "progress synced to the cloud"}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[["Level", stats.level], ["Streak", stats.streak], ["XP", stats.xp]].map(([l, v]) => <div key={l as string} className="bevel-in p-3"><div className="font-mono text-2xl font-bold">{v}</div><div className="mono-label text-[9px] text-muted-foreground">{l}</div></div>)}
            </div>
          </div>
          <div className="card-surface p-6">
            <div className="font-medium">Squad code: <span className="font-mono">{user.squad}</span></div>
            <p className="mt-1 text-sm text-muted-foreground">Friends who use the same code appear on your leaderboard. Share a code only you and your friends know.</p>
            <div className="mt-3 flex gap-2"><input value={newSquad} onChange={(e) => setNewSquad(e.target.value)} placeholder="new squad code" className={field} /><Button onClick={() => { setSquad(newSquad); setNewSquad(""); }}>Save</Button></div>
          </div>
          <div className="flex gap-2"><Link href="/app" className="flex-1"><Button variant="accent" className="w-full">Back to base camp</Button></Link><Button variant="outline" onClick={async () => { await signOut(); router.push("/"); }}>Sign out</Button></div>
        </div>
      </AppShell>
    );

  return (
    <AppShell>
      <div className="mx-auto grid max-w-4xl gap-6 py-4 md:grid-cols-2">
        <div className="card-surface scanlines relative hidden overflow-hidden p-6 md:block">
          <AsciiReveal lines={["JOIN", "THE", "SQUAD"]} cols={44} rows={30} onView={false} />
          <p className="mt-3 text-sm text-muted-foreground">Accounts save your streak, XP and progress across devices, and put you on a leaderboard with your friends.</p>
        </div>
        <div className="card-surface p-6">
          <div className="bevel-in mb-5 flex gap-1 p-1 text-sm">
            {(["up", "in"] as const).map((m) => <button key={m} onClick={() => { setMode(m); setMsg(null); }} className={cn("flex-1 py-2 font-pixel text-[15px]", mode === m ? "bevel text-accent" : "text-muted-foreground")}>{m === "up" ? "Create account" : "Sign in"}</button>)}
          </div>
          {!cloud ? (
            <div className="bevel-in p-4 text-sm leading-relaxed">Cloud accounts are not set up on this deployment yet (the owner needs to add Supabase keys; see the README). You can still play right now: progress is saved on this device.</div>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              {mode === "up" && <input className={field} placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />}
              <input className={field} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
              <input className={field} type="password" placeholder="Password (min 6)" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "up" ? "new-password" : "current-password"} required />
              {mode === "up" && <input className={field} placeholder="Squad code from a friend (optional)" value={squad} onChange={(e) => setSquadCode(e.target.value)} />}
              {msg && <div className={cn("rounded-xl p-3 text-sm", msg.t === "err" ? "bg-rose-500/10 text-rose-600 dark:text-rose-300" : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300")}>{msg.s}</div>}
              <Button type="submit" variant="accent" size="lg" className="w-full" disabled={busy}>{busy ? "…" : mode === "up" ? "Create account" : "Sign in"}</Button>
            </form>
          )}
          <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
          <Link href="/app"><Button variant="outline" className="w-full">Continue as guest</Button></Link>
        </div>
      </div>
    </AppShell>
  );
}
