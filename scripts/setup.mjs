#!/usr/bin/env node
// npm run setup   : installs dependencies if needed, creates .env.local, reports what is configured.
// npm run doctor  : same report, no install.
import { existsSync, copyFileSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const check = process.argv.includes("--check");
const G = (s) => `\x1b[32m${s}\x1b[0m`, Y = (s) => `\x1b[33m${s}\x1b[0m`, D = (s) => `\x1b[2m${s}\x1b[0m`, B = (s) => `\x1b[1m${s}\x1b[0m`;

console.log(B("\n  FORGE180  setup\n"));

const [maj, min] = process.versions.node.split(".").map(Number);
if (maj < 18 || (maj === 18 && min < 18)) { console.log(`  ${Y("✗")} Node ${process.versions.node} is too old. Install Node 18.18 or newer (20+ recommended).\n`); process.exit(1); }
console.log(`  ${G("✓")} Node ${process.versions.node}`);

if (!check && !existsSync("node_modules")) {
  console.log(`  ${D("…")} installing dependencies (one minute)`);
  const r = spawnSync("npm", ["install"], { stdio: "inherit", shell: process.platform === "win32" });
  if (r.status !== 0) { console.log(`  ${Y("✗")} npm install failed. Scroll up for the error.\n`); process.exit(r.status ?? 1); }
}
console.log(`  ${G("✓")} dependencies ${existsSync("node_modules") ? "installed" : Y("missing: run npm install")}`);

if (!existsSync(".env.local")) {
  if (check) console.log(`  ${Y("–")} no .env.local (optional)`);
  else { copyFileSync(".env.example", ".env.local"); console.log(`  ${G("✓")} created .env.local from .env.example`); }
} else console.log(`  ${G("✓")} .env.local found`);

const env = existsSync(".env.local") ? Object.fromEntries(readFileSync(".env.local", "utf8").split(/\r?\n/).filter((l) => l.includes("=") && !l.trim().startsWith("#")).map((l) => { const i = l.indexOf("="); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })) : {};
const has = (k) => !!(env[k] || process.env[k]);
console.log(`  ${has("GEMINI_API_KEY") ? G("✓") : D("–")} AI briefings (Gemini)   ${has("GEMINI_API_KEY") ? "" : D("optional: add GEMINI_API_KEY to .env.local")}`);
console.log(`  ${has("NEXT_PUBLIC_SUPABASE_URL") && has("NEXT_PUBLIC_SUPABASE_ANON_KEY") ? G("✓") : D("–")} Accounts & squads (Supabase)   ${has("NEXT_PUBLIC_SUPABASE_URL") ? "" : D("optional: see README")}`);

console.log(`\n  ${B("Next:")}  npm run dev   ${D("then open http://localhost:3000")}`);
console.log(`  ${D("Everything works with no keys. Visit /setup in the app for a live check.")}\n`);
