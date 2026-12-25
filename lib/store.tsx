"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { computeStats, dayCleared, emptyState, kChest, levelName, type Stats } from "@/lib/game";
import { rollChest, type Relic } from "@/lib/relics";
import { titleById } from "@/lib/titles";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { sfx, setSfx } from "@/lib/sfx";
import type { PathId, UserState } from "@/lib/types";

export type Fx =
  | { type: "xp"; amount: number }
  | { type: "dayclear"; path: PathId; day: number }
  | { type: "level"; level: number; name: string }
  | { type: "streak"; days: number }
  | { type: "toast"; text: string };

const listeners = new Set<(e: Fx) => void>();
export const emitFx = (e: Fx) => listeners.forEach((l) => l(e));
export function useFx(cb: (e: Fx) => void) {
  const ref = useRef(cb);
  ref.current = cb;
  useEffect(() => {
    const l = (e: Fx) => ref.current(e);
    listeners.add(l);
    return () => { listeners.delete(l); };
  }, []);
}

export interface AppUser { id: string; email: string; username: string; squad: string }
interface Ctx {
  state: UserState; stats: Stats; ready: boolean; user: AppUser | null; cloud: boolean; syncing: boolean;
  toggle: (key: string) => boolean;
  visit: (key: string) => void;
  setJournal: (key: string, text: string) => void;
  claim: (path: PathId, day: number) => { sticker: Relic; bonus: number } | null;
  setProfile: (p: Partial<NonNullable<UserState["profile"]>>) => void;
  begin: (time: string) => void;
  setSettings: (p: Partial<UserState["settings"]>) => void;
  signUp: (email: string, password: string, username: string, squad: string) => Promise<{ error?: string; needsConfirm?: boolean }>;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  setSquad: (squad: string) => Promise<void>;
  resetLocal: () => void;
}

const StoreCtx = createContext<Ctx | null>(null);
export const useStore = () => {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore outside provider");
  return c;
};

const lsKey = (uid?: string) => `forge180:v1:${uid ?? "guest"}`;
const MILESTONES = [3, 7, 14, 21, 30, 45, 60, 90, 100, 150, 180];

function load(key: string): UserState | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const p = JSON.parse(raw) as UserState;
    return { ...emptyState(), ...p, settings: { ...emptyState().settings, ...p.settings }, profile: { ...p.profile } };
  } catch { return null; }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const sb = useMemo(() => getSupabase(), []);
  const [state, setState] = useState<UserState>(emptyState);
  const stateRef = useRef(state);
  const [ready, setReady] = useState(false);
  const [authReady, setAuthReady] = useState(!supabaseConfigured);
  const [user, setUser] = useState<AppUser | null>(null);
  const [syncing, setSyncing] = useState(false);
  const pushTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const apply = useCallback((next: UserState) => { stateRef.current = next; setState(next); }, []);
  const stats = useMemo(() => computeStats(state), [state]);

  // ---- auth session
  useEffect(() => {
    if (!sb) return;
    const toUser = (u: { id: string; email?: string | null; user_metadata?: Record<string, string> } | null | undefined): AppUser | null =>
      u ? { id: u.id, email: u.email ?? "", username: u.user_metadata?.username || (u.email ?? "player").split("@")[0], squad: u.user_metadata?.squad || "public" } : null;
    sb.auth.getSession().then(({ data }) => { setUser(toUser(data.session?.user)); setAuthReady(true); });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setUser(toUser(s?.user)));
    return () => sub.subscription.unsubscribe();
  }, [sb]);

  // ---- load local, then reconcile with cloud
  useEffect(() => {
    if (!authReady) return;
    let local = load(lsKey(user?.id));
    if (!local && user) {
      const guest = load(lsKey());
      if (guest && (Object.keys(guest.done).length || guest.startedAt)) local = { ...guest, updatedAt: new Date().toISOString() };
    }
    if (!local) {
      local = emptyState();
          }
    apply(local);
    setReady(true);
    if (!user || !sb) return;
    (async () => {
      setSyncing(true);
      try {
        const { data } = await sb.from("user_state").select("state, updated_at").eq("user_id", user.id).maybeSingle();
        const remote = data?.state as UserState | undefined;
        if (remote && remote.updatedAt && remote.updatedAt > stateRef.current.updatedAt) {
          apply({ ...emptyState(), ...remote, settings: { ...emptyState().settings, ...remote.settings }, profile: { ...remote.profile } });
        } else {
          await pushNow(user, stateRef.current);
        }
      } finally { setSyncing(false); }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, user?.id]);

  async function pushNow(u: AppUser, s: UserState) {
    if (!sb) return;
    const st = computeStats(s);
    await sb.from("user_state").upsert({ user_id: u.id, state: s, updated_at: new Date().toISOString() });
    const row = { id: u.id, username: u.username, squad: u.squad, xp: st.xp, level: st.level, streak: st.streak, best_streak: st.best, days_cleared: Math.max(st.cleared.p1, st.cleared.p2), lc_solved: st.lcSolved, updated_at: new Date().toISOString() };
    const pr = s.profile ?? {};
    const extra = { avatar: pr.avatar ?? null, thumb: pr.thumb ?? null, title: titleById(pr.title).name, bio: pr.bio ?? null, is_public: pr.public !== false, relics: new Set(Object.values(s.claimed).map((c) => c.sticker)).size };
    const { error } = await sb.from("profiles").upsert({ ...row, ...extra });
    if (error?.code === "23505") {
      const alt = `${u.username}${Math.floor(100 + Math.random() * 900)}`;
      await sb.auth.updateUser({ data: { username: alt } });
      await sb.from("profiles").upsert({ ...row, ...extra, username: alt });
    }
  }

  // ---- persist + debounced cloud push
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(lsKey(user?.id), JSON.stringify(state)); } catch { /* quota */ }
    document.documentElement.classList.toggle("dark", state.settings.theme === "dark");
    try { localStorage.setItem("forge180:theme", state.settings.theme); } catch { /* noop */ }
    setSfx(state.settings.sound);
    if (user && sb) {
      if (pushTimer.current) clearTimeout(pushTimer.current);
      pushTimer.current = setTimeout(() => { void pushNow(user, stateRef.current); }, 1500);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, ready]);

  const commit = useCallback((fn: (s: UserState) => UserState) => {
    const next = fn(stateRef.current);
    next.updatedAt = new Date().toISOString();
    apply(next);
  }, [apply]);

  const toggle = useCallback((key: string) => {
    const prev = stateRef.current;
    const was = !!prev.done[key];
    const done = { ...prev.done };
    if (was) delete done[key]; else done[key] = new Date().toISOString();
    const next = { ...prev, done, updatedAt: new Date().toISOString() };
    const a = computeStats(prev), b = computeStats(next);
    apply(next);
    if (was) { sfx("uncheck"); return false; }
    sfx("check");
    if (b.xp > a.xp) emitFx({ type: "xp", amount: b.xp - a.xp });
    const [path, day] = key.split(":");
    if ((path === "p1" || path === "p2") && dayCleared(next, path, +day) && !dayCleared(prev, path, +day)) { sfx("clear"); emitFx({ type: "dayclear", path, day: +day }); }
    if (b.level > a.level) { setTimeout(() => sfx("level"), 500); emitFx({ type: "level", level: b.level, name: levelName(b.level) }); }
    if (b.streak > a.streak && MILESTONES.includes(b.streak)) emitFx({ type: "streak", days: b.streak });
    return true;
  }, [apply]);

  const visit = useCallback((key: string) => commit((s) => ({ ...s, visited: { ...s.visited, [key]: new Date().toISOString() } })), [commit]);
  const setJournal = useCallback((key: string, text: string) => {
    const prev = stateRef.current;
    const t = text.trim();
    const journal = { ...prev.journal };
    const done = { ...prev.done };
    if (t) { journal[key] = t; if (!done[key]) { done[key] = new Date().toISOString(); emitFx({ type: "xp", amount: 10 }); sfx("check"); } }
    else { delete journal[key]; delete done[key]; }
    commit((s) => ({ ...s, journal, done }));
  }, [commit]);

  const claim = useCallback((path: PathId, day: number) => {
    const s = stateRef.current;
    const key = kChest(path, day);
    if (s.claimed[key] || !dayCleared(s, path, day)) return null;
    const roll = rollChest(`${user?.id ?? "guest"}:${key}`);
    commit((st) => ({ ...st, claimed: { ...st.claimed, [key]: { sticker: roll.sticker.id, bonus: roll.bonus } } }));
    sfx("chest");
    emitFx({ type: "xp", amount: roll.bonus });
    return roll;
  }, [commit, user?.id]);

  const setProfile = useCallback((p: Partial<NonNullable<UserState["profile"]>>) => commit((s) => ({ ...s, profile: { ...s.profile, ...p } })), [commit]);

  const begin = useCallback((time: string) => {
    commit((s) => ({ ...s, startedAt: s.startedAt ?? new Date().toISOString(), dailyTime: time }));
    emitFx({ type: "xp", amount: 50 });
    sfx("level");
  }, [commit]);

  const setSettings = useCallback((p: Partial<UserState["settings"]>) => commit((s) => ({ ...s, settings: { ...s.settings, ...p } })), [commit]);

  const signUp: Ctx["signUp"] = async (email, password, username, squad) => {
    if (!sb) return { error: "Cloud accounts are not configured on this deployment." };
    const { data, error } = await sb.auth.signUp({
      email, password,
      options: { data: { username: username.trim(), squad: (squad.trim() || "public").toLowerCase() }, emailRedirectTo: `${window.location.origin}/app` },
    });
    if (error) return { error: error.message };
    return { needsConfirm: !data.session };
  };
  const signIn: Ctx["signIn"] = async (email, password) => {
    if (!sb) return { error: "Cloud accounts are not configured on this deployment." };
    const { error } = await sb.auth.signInWithPassword({ email, password });
    return error ? { error: error.message } : {};
  };
  const signOut = async () => { await sb?.auth.signOut(); setUser(null); };
  const setSquad = async (squad: string) => {
    if (!sb || !user) return;
    const s = (squad.trim() || "public").toLowerCase();
    await sb.auth.updateUser({ data: { squad: s } });
    setUser({ ...user, squad: s });
    await sb.from("profiles").update({ squad: s }).eq("id", user.id);
  };
  const resetLocal = () => { apply({ ...emptyState(), settings: stateRef.current.settings, updatedAt: new Date().toISOString() }); };

  const value: Ctx = { state, stats, ready, user, cloud: supabaseConfigured, syncing, toggle, visit, setJournal, claim, setProfile, begin, setSettings, signUp, signIn, signOut, setSquad, resetLocal };
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}
