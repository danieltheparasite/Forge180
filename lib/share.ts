import { cleanName, parse, serialize, type Avatar } from "@/lib/avatar";
import { levelName } from "@/lib/game";
import { titleById } from "@/lib/titles";

/** Everything a shared operator card shows. It travels in the URL, so sharing needs no account and no backend. */
export interface Shared { name: string; avatar: Avatar; title: string; level: number; xp: number; streak: number; days: number; relics: number; lc: number }

const int = (v: string | null, max: number) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));

export function shareUrl(origin: string, d: Shared): string {
  const q = new URLSearchParams({ n: cleanName(d.name) || "operator", a: serialize(d.avatar), t: d.title, l: String(d.level), x: String(d.xp), s: String(d.streak), d: String(d.days), r: String(d.relics), c: String(d.lc) });
  return `${origin}/p?${q.toString()}`;
}

export function parseShare(q: URLSearchParams): Shared | null {
  const avatar = parse(q.get("a"));
  if (!avatar) return null;
  return { name: cleanName(q.get("n") ?? "") || "operator", avatar, title: titleById(q.get("t") ?? undefined).id, level: int(q.get("l"), 99) || 1, xp: int(q.get("x"), 999999), streak: int(q.get("s"), 999), days: int(q.get("d"), 180), relics: int(q.get("r"), 99), lc: int(q.get("c"), 342) };
}

export const rankOf = (level: number) => levelName(level);
