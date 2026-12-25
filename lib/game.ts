import { P1_DAYS } from "@/lib/data/path1";
import { P2_DAYS } from "@/lib/data/path2";
import { LC_DAYS } from "@/lib/data/leetcode";
import { relicById } from "@/lib/relics";
import type { LcProblem, PathId, UserState } from "@/lib/types";

export const TOTAL_DAYS = 180;
export const XP = { task: 20, lcE: 15, lcM: 30, lcH: 60, revisit: 10, journal: 10, dayClear: 50, arenaClear: 40, begin: 50 };

export const kTask = (path: PathId, day: number, i: number) => `${path}:${day}:${i}`;
export const kLc = (day: number, id: number) => `lc:${day}:${id}`;
export const kJournal = (path: PathId, day: number) => `jr:${path}:${day}`;
export const kChest = (path: PathId, day: number) => `${path}:${day}`;

export const taskCount = (path: PathId, day: number) => (path === "p1" ? P1_DAYS[day - 1]?.tasks.length ?? 0 : 6);
export const lcFor = (day: number): LcProblem[] => LC_DAYS[day - 1] ?? [];
export const lcXp = (p: LcProblem) => (p.revisit ? XP.revisit : p.diff === "E" ? XP.lcE : p.diff === "M" ? XP.lcM : XP.lcH);

export function emptyState(): UserState {
  return { done: {}, journal: {}, claimed: {}, visited: {}, settings: { theme: "dark", path: "p1", sound: true }, profile: {}, updatedAt: new Date(0).toISOString() };
}

export function dayCleared(s: UserState, path: PathId, day: number) {
  const n = taskCount(path, day);
  if (!n) return false;
  for (let i = 0; i < n; i++) if (!s.done[kTask(path, day, i)]) return false;
  return true;
}
export function arenaCleared(s: UserState, day: number) {
  const l = lcFor(day);
  return l.length > 0 && l.every((p) => s.done[kLc(day, p.id)]);
}
export function currentDay(s: UserState, path: PathId) {
  for (let d = 1; d <= TOTAL_DAYS; d++) if (!dayCleared(s, path, d)) return d;
  return TOTAL_DAYS + 1;
}

export const localDate = (d: Date | string) => {
  const x = typeof d === "string" ? new Date(d) : d;
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
};
const dayNum = (s: string) => { const [y, m, d] = s.split("-").map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 86400000); };

export function streakInfo(dates: string[], today: string) {
  let streak = 0, best = 0, bank = 0, prev: number | null = null;
  for (const d of dates) {
    const n = dayNum(d);
    let grew = false;
    if (prev === null) { streak = 1; }
    else {
      const gap = n - prev;
      if (gap === 1) { streak++; grew = true; }
      else if (gap === 2 && bank > 0) { bank--; streak++; grew = true; }
      else streak = 1;
    }
    if (grew && streak % 7 === 0) bank = Math.min(bank + 1, 2);
    best = Math.max(best, streak);
    prev = n;
  }
  let current = 0, atRisk = false;
  if (prev !== null) {
    const gap = dayNum(today) - prev;
    if (gap <= 1) { current = streak; atRisk = gap === 1; }
    else if (gap === 2 && bank > 0) { current = streak; atRisk = true; }
  }
  return { current, best, freezes: bank, atRisk };
}

export const LEVEL_NAMES = ["Rookie", "Script Kiddie", "Debugger", "Pointer Wrangler", "Stack Walker", "Heap Whisperer", "Kernel Hacker",
  "Compiler Smith", "Systems Sage", "Network Ninja", "Query Wizard", "Gradient Monk", "Distributed Duelist", "Architect", "Grandmaster"];
export const levelFor = (xp: number) => Math.floor(Math.sqrt(xp / 120)) + 1;
export const levelFloor = (lvl: number) => 120 * (lvl - 1) ** 2;
export const levelName = (lvl: number) => LEVEL_NAMES[Math.min(lvl - 1, LEVEL_NAMES.length - 1)];

export interface Stats {
  xp: number; level: number; levelName: string; levelXp: number; nextXp: number; prog: number;
  streak: number; best: number; freezes: number; atRisk: boolean; activeToday: boolean;
  cleared: Record<PathId, number>; day: Record<PathId, number>;
  lcSolved: number; tasksDone: number; journalCount: number; claimedCount: number;
  hasLegendary: boolean; hasHard: boolean; night: boolean; early: boolean;
  activeDates: string[]; heat: Record<string, number>; todayCount: number;
}

export function computeStats(s: UserState, now = new Date()): Stats {
  let xp = 0, lcSolved = 0, tasksDone = 0, journalCount = 0, hasHard = false, night = false, early = false;
  const heat: Record<string, number> = {};
  for (const [key, ts] of Object.entries(s.done)) {
    const parts = key.split(":");
    const dt = new Date(ts);
    const ld = localDate(dt);
    heat[ld] = (heat[ld] ?? 0) + 1;
    const h = dt.getHours();
    if (h >= 23 || h < 4) night = true;
    if (h >= 5 && h < 7) early = true;
    if (parts[0] === "p1" || parts[0] === "p2") { xp += XP.task; tasksDone++; }
    else if (parts[0] === "lc") {
      const p = lcFor(+parts[1]).find((x) => x.id === +parts[2]);
      if (p) { xp += lcXp(p); if (!p.revisit) lcSolved++; if (p.diff === "H" && !p.revisit) hasHard = true; }
    } else if (parts[0] === "jr") { xp += XP.journal; journalCount++; }
  }
  const cleared: Record<PathId, number> = { p1: 0, p2: 0 };
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    if (dayCleared(s, "p1", d)) { cleared.p1++; xp += XP.dayClear; }
    if (dayCleared(s, "p2", d)) { cleared.p2++; xp += XP.dayClear; }
    if (arenaCleared(s, d)) xp += XP.arenaClear;
  }
  let hasLegendary = false;
  const claims = Object.values(s.claimed);
  for (const c of claims) { xp += c.bonus; if (relicById(c.sticker).rarity === "legendary") hasLegendary = true; }
  if (s.startedAt) xp += XP.begin;
  const level = levelFor(xp);
  const levelXp = levelFloor(level), nextXp = levelFloor(level + 1);
  const activeDates = Object.keys(heat).sort();
  const today = localDate(now);
  const st = streakInfo(activeDates, today);
  return {
    xp, level, levelName: levelName(level), levelXp, nextXp, prog: (xp - levelXp) / (nextXp - levelXp),
    streak: st.current, best: st.best, freezes: st.freezes, atRisk: st.atRisk, activeToday: !!heat[today],
    cleared, day: { p1: currentDay(s, "p1"), p2: currentDay(s, "p2") },
    lcSolved, tasksDone, journalCount, claimedCount: claims.length, hasLegendary, hasHard, night, early,
    activeDates, heat, todayCount: heat[today] ?? 0,
  };
}

export interface Badge { id: string; name: string; desc: string; glyph: string; target: number; value: (s: Stats) => number }
export const BADGES: Badge[] = [
  { id: "first", name: "First Blood", desc: "Complete your first task", glyph: ">_", target: 1, value: (s) => s.tasksDone },
  { id: "s3", name: "Warming Up", desc: "3-day streak", glyph: "~", target: 3, value: (s) => s.best },
  { id: "s7", name: "Week Warrior", desc: "7-day streak", glyph: "7", target: 7, value: (s) => s.best },
  { id: "s14", name: "Fortnight Force", desc: "14-day streak", glyph: "14", target: 14, value: (s) => s.best },
  { id: "s30", name: "Month of Fire", desc: "30-day streak", glyph: "30", target: 30, value: (s) => s.best },
  { id: "s60", name: "Unbreakable", desc: "60-day streak", glyph: "60", target: 60, value: (s) => s.best },
  { id: "s100", name: "Centurion", desc: "100-day streak", glyph: "100", target: 100, value: (s) => s.best },
  { id: "d7", name: "Zone Cleared", desc: "Clear 7 days on any path", glyph: "[7]", target: 7, value: (s) => Math.max(s.cleared.p1, s.cleared.p2) },
  { id: "d30", name: "Month One", desc: "Clear 30 days on any path", glyph: "[30]", target: 30, value: (s) => Math.max(s.cleared.p1, s.cleared.p2) },
  { id: "d90", name: "Halfway Hero", desc: "Clear 90 days on any path", glyph: "[90]", target: 90, value: (s) => Math.max(s.cleared.p1, s.cleared.p2) },
  { id: "d180", name: "Day 180", desc: "Finish a whole path", glyph: "[180]", target: 180, value: (s) => Math.max(s.cleared.p1, s.cleared.p2) },
  { id: "lc10", name: "Warm-up Coder", desc: "Solve 10 LeetCode problems", glyph: "LC", target: 10, value: (s) => s.lcSolved },
  { id: "lc50", name: "Problem Solver", desc: "Solve 50 LeetCode problems", glyph: "LC50", target: 50, value: (s) => s.lcSolved },
  { id: "lc150", name: "Pattern Master", desc: "Solve 150 LeetCode problems", glyph: "LC150", target: 150, value: (s) => s.lcSolved },
  { id: "lc342", name: "Arena Legend", desc: "Solve all 342 LeetCode problems", glyph: "LC*", target: 342, value: (s) => s.lcSolved },
  { id: "hard", name: "Hard Hitter", desc: "Solve a Hard problem", glyph: "H", target: 1, value: (s) => (s.hasHard ? 1 : 0) },
  { id: "builder", name: "Repo Machine", desc: "Ship 10 Path 2 repos", glyph: "git", target: 10, value: (s) => s.cleared.p2 },
  { id: "journal", name: "Chronicler", desc: "Write 7 journal lines", glyph: "jr", target: 7, value: (s) => s.journalCount },
  { id: "collector", name: "Collector", desc: "Open 8 chests", glyph: "box", target: 8, value: (s) => s.claimedCount },
  { id: "legend", name: "Legendary Pull", desc: "Find a legendary relic", glyph: "*", target: 1, value: (s) => (s.hasLegendary ? 1 : 0) },
  { id: "owl", name: "Night Owl", desc: "Finish a task after 11 pm", glyph: "zZ", target: 1, value: (s) => (s.night ? 1 : 0) },
  { id: "lark", name: "Early Bird", desc: "Finish a task between 5 and 7 am", glyph: "am", target: 1, value: (s) => (s.early ? 1 : 0) },
  { id: "l5", name: "Level 5", desc: "Reach level 5", glyph: "L5", target: 5, value: (s) => s.level },
  { id: "l10", name: "Level 10", desc: "Reach level 10", glyph: "L10", target: 10, value: (s) => s.level },
];
