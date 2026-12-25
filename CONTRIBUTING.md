# Contributing to Forge180

Thanks for helping. The fastest way in:

```bash
git clone <your fork>
cd forge180
npm run setup      # installs, creates .env.local, checks your Node version
npm run dev        # http://localhost:3000
npm run typecheck  # run before you open a PR
```

Everything works with no keys, so you can contribute without a Gemini or Supabase account.

## Where things live

| You want to change | Look in |
| --- | --- |
| A day of the course | `lib/data/path1.ts` (Foundations), `lib/data/path2.ts` (Builder), `lib/data/leetcode.ts` |
| XP, levels, badges, streak rules | `lib/game.ts` |
| Fantasy titles | `lib/titles.ts` |
| Collectible relics (ASCII art, lore, rarity) | `lib/relics.ts` |
| Pixel icons and their animation frames | `lib/sprites.ts` |
| The drawing editor and avatar format | `app/studio/page.tsx`, `lib/avatar.ts` |
| The Pixel Dex (collectible sprites) | `lib/dex.ts` |
| The landing hero | `components/ui/orbit-cards-hero.tsx` (layout), `components/forge-scene/` (3D computer and cards) |
| Colours, bevels, CRT effects | `app/globals.css` (two palettes: Daylight and Night shift) |

## House rules

- **No external art.** Sprites, relics and the 3D hero are built in code. If you add a visual, draw it in code so the theme stays coherent and the repo stays license-clean.
- **Theme:** ASCII, surveillance-room, voxel blocks, retro hardware, low-poly. Square corners (the radius scale is zero), bevels, scanlines, pixel fonts.
- **Never persist secrets.** Only `NEXT_PUBLIC_*` values may reach the browser. The Gemini key is server-only.
- Keep `prefers-reduced-motion` working. Animations must stop, and the page must still make sense.
- Adding a relic: append to `RELICS`, never reorder, and never change an existing `id` (saved progress refers to it).
- The avatar format (`lib/avatar.ts`) is stored in saves and in share links. Keep `v: 2` decoding working; if you change the format, bump the version and keep the old decoder.
