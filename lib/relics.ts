/*
 * Relics: the collectibles. Each is an ASCII exhibit with lore, a set, and a rarity.
 * Ids of the original sixteen stickers are kept, so saved progress still resolves.
 * `art2` is an optional second animation frame.
 */
import type { SpriteName } from "@/lib/sprites";

export type Rarity = "common" | "rare" | "epic" | "legendary";
export type SetId = "hardware" | "creatures" | "blocks" | "watch" | "arcana";
export interface Relic { id: string; name: string; rarity: Rarity; set: SetId; lore: string; art: string; art2?: string }
/** @deprecated kept so older imports keep working */
export type Sticker = Relic;

export const RARITY_STYLE: Record<Rarity, { label: string; color: string; weight: number; xp: number }> = {
  common: { label: "Common", color: "#9aa8a0", weight: 58, xp: 25 },
  rare: { label: "Rare", color: "#3a8dff", weight: 28, xp: 60 },
  epic: { label: "Epic", color: "#b57bff", weight: 11, xp: 120 },
  legendary: { label: "Legendary", color: "#ffcf3f", weight: 3, xp: 300 },
};

export const SETS: Record<SetId, { name: string; icon: SpriteName; blurb: string }> = {
  hardware: { name: "Retro Hardware", icon: "floppy", blurb: "Beige boxes and spinning disks." },
  creatures: { name: "Bestiary", icon: "bug", blurb: "Things that live in your terminal." },
  blocks: { name: "Block Yard", icon: "cube", blurb: "Raw voxel material." },
  watch: { name: "Surveillance", icon: "eye", blurb: "Someone is reading your logs." },
  arcana: { name: "Arcana", icon: "potion", blurb: "Spells, brews and shipping rituals." },
};

export const RELICS: Relic[] = [
  // ---- retro hardware
  { id: "floppy", name: "Floppy Disk", rarity: "common", set: "hardware", lore: "1.44 MB of pure commitment. Save early.", art: String.raw` .----.
 |[__]|
 |    |
 '----'`, art2: String.raw` .----.
 |[__]|
 |  * |
 '----'` },
  { id: "cursor", name: "Blinking Cursor", rarity: "common", set: "hardware", lore: "Waits patiently. Judges silently.", art: String.raw` |\
 | \
 |__\
 \  |
  \_|`, art2: String.raw` |\
 | \
 |__\
 \  |
  \_|  _` },
  { id: "cartridge", name: "Cartridge 180", rarity: "common", set: "hardware", lore: "Blow on it. It still works.", art: String.raw` .-------.
 |=======|
 | GAME  |
 |  180  |
 '-|||||-'` },
  { id: "modem", name: "Dial-up Modem", rarity: "common", set: "hardware", lore: "Screams to reach the internet. Relatable.", art: String.raw` .------------.
 |o o o o  :::|
 '------------'
   ~ bzzzt ~`, art2: String.raw` .------------.
 |o o o o  ...|
 '------------'
   ~ kshhh ~` },
  { id: "crt", name: "Phosphor Monitor", rarity: "rare", set: "hardware", lore: "Burned the same prompt into the glass.", art: String.raw` .---------.
 | > _     |
 |  .-.    |
 '--|_|----'
    /_\ `, art2: String.raw` .---------.
 | >       |
 |  .-.    |
 '--|_|----'
    /_\ ` },
  { id: "cdrom", name: "Mirror Disc", rarity: "rare", set: "hardware", lore: "Reads back everything you ever burned.", art: String.raw`   .--.
 .'  _ '.
 | ( O ) |
 '. '-' .'
   '--'`, art2: String.raw`   .--.
 .' _  '.
 | ( O ) |
 '. '-' .'
   '--'` },
  // ---- bestiary
  { id: "bug", name: "Heisenbug", rarity: "common", set: "creatures", lore: "Vanishes the moment you attach a debugger.", art: String.raw` \_/ \_/
  (o_o)
 /|   |\
  '   '`, art2: String.raw` \_/ \_/
  (-_-)
  /|   |\
   ' '` },
  { id: "duck", name: "Rubber Duck", rarity: "common", set: "creatures", lore: "Solves 80% of bugs by listening.", art: String.raw`   __
 <(o )___
  ( ._> /
   '---'`, art2: String.raw`   __
 <(- )___
  ( ._> /
   '---'` },
  { id: "penguin", name: "Tux", rarity: "common", set: "creatures", lore: "Compiled the kernel before breakfast.", art: String.raw`  .--.
 |o_o |
 |:_/ |
//   \ \ ` },
  { id: "cat", name: "Kernel Cat", rarity: "rare", set: "creatures", lore: "Sits on the keyboard. Commits anyway.", art: String.raw` /\_/\
( o.o )
 > ^ <`, art2: String.raw` /\_/\
( -.- )
 > ^ <` },
  { id: "ghost", name: "Zombie Process", rarity: "rare", set: "creatures", lore: "Exited long ago. Still in the table.", art: String.raw`  .-.
 (o o)
 | O \
  \   \
   '~~~'`, art2: String.raw`  .-.
 (o o)
 | O \
  \   \
  '~~~~'` },
  { id: "dragon", name: "Stack Dragon", rarity: "epic", set: "creatures", lore: "Breathes recursion. Fear the base case.", art: String.raw`      /\___/\
  ___/  o o  \___
 /___   >v<   ___\
     \_/   \_/`, art2: String.raw`      /\___/\
  ___/  - -  \___
 /___   >v<   ___\
     \_/   \_/ ~~` },
  { id: "phoenix", name: "Phoenix Build", rarity: "legendary", set: "creatures", lore: "Fails at 3 a.m. Ships at dawn.", art: String.raw`  \\  //
   \\//
  ,-\/-.
 ( (  ) )
  '-\/-'
   //\\ `, art2: String.raw`  \\\//
   \\/
  ,-\/-.
 ( (  ) )
  '-\/-'
   \\//` },
  // ---- block yard
  { id: "pointer", name: "Dangling Pointer", rarity: "common", set: "blocks", lore: "Points at a house that was demolished.", art: String.raw` int *p
  |
  v
 [ 42 ]`, art2: String.raw` int *p
  |
  v
 [ ?? ]` },
  { id: "semicolon", name: "The Missing ;", rarity: "common", set: "blocks", lore: "Cost a whole afternoon. Worth it.", art: String.raw`  ##
  ##

  ##
 ##` },
  { id: "torch", name: "Debug Torch", rarity: "common", set: "blocks", lore: "Lights up exactly one stack frame.", art: String.raw`   )
  (.)
  |#|
  |#|
  '-'`, art2: String.raw`   (
  (.)
  |#|
  |#|
  '-'` },
  { id: "nullore", name: "Null Ore", rarity: "rare", set: "blocks", lore: "Dig deep and find nothing. Valuable nothing.", art: String.raw`  .-"""-.
 / NULL  \
 | ::::: |
  \  0  /
   '---'` },
  { id: "gem", name: "Cache Gem", rarity: "epic", set: "blocks", lore: "Every lookup after the first is free.", art: String.raw`  ____
 /\  /\
/__\/__\
\  /\  /
 \/__\/`, art2: String.raw`  ____
 /\* /\
/__\/__\
\  /\  /
 \/__\/` },
  { id: "forgecore", name: "Forge Core", rarity: "legendary", set: "blocks", lore: "The block every other block was made from.", art: String.raw`   _____
  /\    \
 /  \____\
 \  /    /
  \/____/`, art2: String.raw`   _____
  /\ ** \
 /  \____\
 \  /    /
  \/____/` },
  // ---- surveillance
  { id: "wiretap", name: "Wiretap", rarity: "rare", set: "watch", lore: "Listens to your localhost. Hears only love.", art: String.raw`  ((o))
   /|\
  / | \
 [__|__]`, art2: String.raw`  (( o ))
   /|\
  / | \
 [__|__]` },
  { id: "key", name: "Root Key", rarity: "rare", set: "watch", lore: "sudo, but physical.", art: String.raw`  .--.
 (    )------+
  '--'  |  | |` },
  { id: "cam", name: "The Watcher", rarity: "epic", set: "watch", lore: "Never blinks. Always reads your diff.", art: String.raw`   .-""""-.
 .'  .--.  '.
(   ( () )   )
 '.  '--'  .'
   '-....-'`, art2: String.raw`   .-""""-.
 .'  .--.  '.
(   (    )   )
 '.  '--'  .'
   '-....-'` },
  { id: "dossier", name: "Redacted Dossier", rarity: "epic", set: "watch", lore: "Page 3 explains everything. Page 3 is gone.", art: String.raw` .----------.
 |#### ### |
 |██████   |
 |## ####  |
 |████ ███ |
 '----------'` },
  { id: "blackbox", name: "Flight Recorder", rarity: "legendary", set: "watch", lore: "Always orange. Never black. Remembers it all.", art: String.raw` .--------------.
 | ▄▄▄▄▄▄▄▄▄▄▄▄ |
 | █ FLT  180 █ |
 | ▀▀▀▀▀▀▀▀▀▀▀▀ |
 '--------------'` },
  // ---- arcana
  { id: "coffee", name: "Mug of Focus", rarity: "common", set: "arcana", lore: "+2 Focus. -1 Sleep. Net positive.", art: String.raw`  ) ) )
 .-----.
 |     |]
 '-----'`, art2: String.raw`  ( ( (
 .-----.
 |     |]
 '-----'` },
  { id: "robot", name: "Beep Boop", rarity: "rare", set: "arcana", lore: "Writes the boilerplate. You write the spec.", art: String.raw`  [^_^]
 /|___|\
  |_|_|`, art2: String.raw`  [-_-]
 /|___|\
  |_|_|` },
  { id: "rocket", name: "Ship It", rarity: "rare", set: "arcana", lore: "T-minus now. Tests pending. Launch anyway.", art: String.raw`   /\
  /__\
 |    |
 | ** |
/|_/\_|\
  ^^^^`, art2: String.raw`   /\
  /__\
 |    |
 | ** |
/|_/\_|\
  vvvv` },
  { id: "wizard", name: "Segfault Wizard", rarity: "epic", set: "arcana", lore: "Casts core dump. It is super effective.", art: String.raw`    /\
   /  \
  /_**_\
  (o  o)
  /|~~|\ `, art2: String.raw`    /\
   /  \
  /_**_\
  (-  -)
  /|~~|\ ` },
];

export const relicById = (id: string) => RELICS.find((s) => s.id === id) ?? RELICS[0];
/** @deprecated */
export const stickerById = relicById;
export const STICKERS = RELICS;

/** A stable, serial-number-looking tag for an exhibit. */
export const serial = (id: string) => {
  let h = 2166136261; for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); }
  return "0x" + (h >>> 0).toString(16).toUpperCase().padStart(8, "0").slice(0, 6);
};

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) / 4294967296;
}

/** Deterministic variable reward: same user+day always rolls the same chest (no re-rolling). */
export function rollChest(seed: string): { sticker: Relic; bonus: number } {
  const r = hash(seed) * 100;
  let acc = 0;
  let rarity: Rarity = "common";
  for (const k of ["common", "rare", "epic", "legendary"] as Rarity[]) {
    acc += RARITY_STYLE[k].weight;
    if (r < acc) { rarity = k; break; }
  }
  const pool = RELICS.filter((s) => s.rarity === rarity);
  const sticker = pool[Math.floor(hash(seed + "pick") * pool.length)];
  return { sticker, bonus: RARITY_STYLE[rarity].xp };
}
