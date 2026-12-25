/*
 * Titles: fantasy epithets you earn and choose to wear. Rank is separate (see levelName in game.ts).
 * A title is shown on your operator card, the squad board and your public profile.
 */
import { RELICS, SETS, type Rarity, type SetId } from "@/lib/relics";
import type { Stats } from "@/lib/game";
import type { UserState } from "@/lib/types";

export interface TitleCtx { stats: Stats; owned: number; setsComplete: number; hasAvatar: boolean }
export interface Title { id: string; name: string; rank: Rarity; hint: string; test: (c: TitleCtx) => boolean }

const cl = (s: Stats) => Math.max(s.cleared.p1, s.cleared.p2);

export const TITLES: Title[] = [
  { id: "apprentice", name: "Apprentice of the Terminal", rank: "common", hint: "Awarded on arrival", test: () => true },
  { id: "loop", name: "Apprentice of the Loop", rank: "common", hint: "Finish 5 tasks", test: (c) => c.stats.tasksDone >= 5 },
  { id: "tests", name: "Keeper of Tests", rank: "common", hint: "Finish 20 tasks", test: (c) => c.stats.tasksDone >= 20 },
  { id: "firstcommit", name: "Keeper of the First Commit", rank: "common", hint: "Complete one task", test: (c) => c.stats.tasksDone >= 1 },
  { id: "crafter", name: "Operator Artist", rank: "common", hint: "Draw your operator in the Studio", test: (c) => c.hasAvatar },
  { id: "ember", name: "Ember Bearer", rank: "common", hint: "3-day streak", test: (c) => c.stats.best >= 3 },
  { id: "warden", name: "Warden of the Week", rank: "common", hint: "7-day streak", test: (c) => c.stats.best >= 7 },
  { id: "delver", name: "Dungeon Delver", rank: "common", hint: "Clear 7 days", test: (c) => cl(c.stats) >= 7 },
  { id: "runereader", name: "Rune Reader", rank: "common", hint: "Solve 10 LeetCode problems", test: (c) => c.stats.lcSolved >= 10 },
  { id: "chronicler", name: "Chronicler of Bugs", rank: "common", hint: "Write 7 journal lines", test: (c) => c.stats.journalCount >= 7 },
  { id: "relichunter", name: "Relic Hunter", rank: "common", hint: "Open 8 chests", test: (c) => c.stats.claimedCount >= 8 },
  { id: "fortnight", name: "Fortnight Knight", rank: "rare", hint: "14-day streak", test: (c) => c.stats.best >= 14 },
  { id: "flamewalker", name: "Flamewalker", rank: "rare", hint: "30-day streak", test: (c) => c.stats.best >= 30 },
  { id: "pathfinder", name: "Pathfinder of Pointers", rank: "rare", hint: "Clear 30 days of Foundations", test: (c) => c.stats.cleared.p1 >= 30 },
  { id: "repowright", name: "Repo Wright", rank: "rare", hint: "Ship 10 Builder repos", test: (c) => c.stats.cleared.p2 >= 10 },
  { id: "sorting", name: "Spellcaster of Sorting", rank: "rare", hint: "Solve 50 LeetCode problems", test: (c) => c.stats.lcSolved >= 50 },
  { id: "dragonslayer", name: "Dragonslayer", rank: "rare", hint: "Solve a Hard problem", test: (c) => c.stats.hasHard },
  { id: "nightwatch", name: "Night Watchman", rank: "rare", hint: "Finish a task after 11 pm", test: (c) => c.stats.night },
  { id: "dawn", name: "Dawn Sentinel", rank: "rare", hint: "Finish a task between 5 and 7 am", test: (c) => c.stats.early },
  { id: "legendseeker", name: "Legend Seeker", rank: "rare", hint: "Find a legendary relic", test: (c) => c.stats.hasLegendary },
  { id: "lvl10", name: "Veteran of Ten Levels", rank: "rare", hint: "Reach level 10", test: (c) => c.stats.level >= 10 },
  { id: "bugslayer", name: "Bug Slayer", rank: "rare", hint: "Finish 50 tasks", test: (c) => c.stats.tasksDone >= 50 },
  { id: "wardensys", name: "Warden of Systems", rank: "epic", hint: "Finish 100 tasks", test: (c) => c.stats.tasksDone >= 100 },
  { id: "unbroken", name: "The Unbroken", rank: "epic", hint: "60-day streak", test: (c) => c.stats.best >= 60 },
  { id: "forgemaster", name: "Forgemaster", rank: "epic", hint: "Ship 50 Builder repos", test: (c) => c.stats.cleared.p2 >= 50 },
  { id: "halfway", name: "Warden of the Halfway Keep", rank: "epic", hint: "Clear 90 days", test: (c) => cl(c.stats) >= 90 },
  { id: "archmage", name: "Archmage of Algorithms", rank: "epic", hint: "Solve 150 LeetCode problems", test: (c) => c.stats.lcSolved >= 150 },
  { id: "curator", name: "Curator of the Vault", rank: "epic", hint: "Own 20 different relics", test: (c) => c.owned >= 20 },
  { id: "setkeeper", name: "Keeper of a Complete Set", rank: "epic", hint: "Finish any relic set", test: (c) => c.setsComplete >= 1 },
  { id: "archstack", name: "Archmage of the Stack", rank: "legendary", hint: "Finish 180 tasks", test: (c) => c.stats.tasksDone >= 180 },
  { id: "centurion", name: "Centurion of Habit", rank: "legendary", hint: "100-day streak", test: (c) => c.stats.best >= 100 },
  { id: "arena", name: "Arena Sovereign", rank: "legendary", hint: "Solve all 342 LeetCode problems", test: (c) => c.stats.lcSolved >= 342 },
  { id: "grandmaster", name: "Grandmaster of the Forge", rank: "legendary", hint: "Finish a whole 180-day path", test: (c) => cl(c.stats) >= 180 },
];

export const titleById = (id?: string) => TITLES.find((t) => t.id === id) ?? TITLES[0];

export function titleCtx(state: UserState, stats: Stats): TitleCtx {
  const owned = new Set(Object.values(state.claimed).map((c) => c.sticker));
  let setsComplete = 0;
  for (const id of Object.keys(SETS) as SetId[]) {
    const all = RELICS.filter((r) => r.set === id);
    if (all.length && all.every((r) => owned.has(r.id))) setsComplete++;
  }
  return { stats, owned: owned.size, setsComplete, hasAvatar: !!state.profile?.avatar };
}

export const earnedTitles = (c: TitleCtx) => TITLES.filter((t) => t.test(c));
