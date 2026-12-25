/* What is on the orbiting cards, in the order they travel round the ring. */
import type { SpriteName } from "@/lib/sprites";
import type { CardSpec } from "./canvases";

export type Label = [SpriteName, string, string]; // [sprite, title, subtitle]

export const DEFAULT_LABELS: Label[] = [
  ["chip", "Foundations", "C, algos, OS. No AI."], ["robot", "Builder", "One repo a day."], ["sword", "Algos", "Patterns, not luck."],
  ["floppy", "SQL", "Model your data."], ["cube", "Agents", "Ship with AI."], ["cd", "Systems", "OS to networks."],
];

export function ringCards(labels: Label[]): CardSpec[] {
  const win = (i: number): CardSpec => { const [sprite, title, sub] = labels[i % labels.length]; return { kind: "win", sprite, title, sub }; };
  return [
    win(0),
    win(1),
    { kind: "slot", sprite: "gem", big: "×342", small: "LeetCode" },
    win(2),
    { kind: "term", title: "git.term", lines: ["$ git commit -m 'day 042'", "[main 9f3c2a1] ship it", "+120 XP  streak 21", "$ "] },
    win(4),
    win(5),
    { kind: "cam", sprite: "radar", id: "CAM 04", label: "SQUAD LIVE" },
    { kind: "slot", sprite: "pick", big: "dig", small: "deeper" },
    { kind: "term", title: "forge.bin", lines: ["░▒▓ BUILD ▓▒░", "01101001 01101110", "▒▒▒ FORGE ▒▒▒", "▓▒░ SHIP ░▒▓"] },
    { kind: "slot", sprite: "trophy", big: "×24", small: "Titles" },
    { kind: "slot", sprite: "chest", big: "×28", small: "Relics" },
    win(3),
    { kind: "cam", sprite: "flame", id: "CAM 02", label: "21 DAY STREAK" },
  ];
}
