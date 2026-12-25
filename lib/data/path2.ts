// GENERATED from the 180-day plan. Edit freely.
import type { Week } from "@/lib/types";

import type { P2Day } from "@/lib/types";

export const P2_WEEKS: Week[] = [
 {
  "n": 1,
  "title": "Spec-first prompting",
  "goal": "Write SPEC.md (goal, user, inputs, outputs, 3 acceptance tests, non-goals) before the first prompt.",
  "start": 1,
  "end": 7
 },
 {
  "n": 2,
  "title": "Plan mode: agent plans, you approve, then it builds",
  "goal": "Never accept code before you have read and edited the plan.",
  "start": 8,
  "end": 14
 },
 {
  "n": 3,
  "title": "Test-first: AI writes failing tests, then the code",
  "goal": "Tests are the contract. Run them before and after.",
  "start": 15,
  "end": 21
 },
 {
  "n": 4,
  "title": "Project memory file: write AGENTS.md or CLAUDE.md rules",
  "goal": "Put build, test, style and do-not-touch rules in the repo; reuse them every day.",
  "start": 22,
  "end": 28
 },
 {
  "n": 5,
  "title": "Multi-file refactor with agent, reviewing every diff",
  "goal": "Ask for small commits. Reject any change you cannot explain.",
  "start": 29,
  "end": 35
 },
 {
  "n": 6,
  "title": "Debug by evidence: paste logs, demand 3 hypotheses, test one at a time",
  "goal": "Never let the agent guess-fix. Reproduce first.",
  "start": 36,
  "end": 42
 },
 {
  "n": 7,
  "title": "Screenshot to code: give the model a UI image or sketch",
  "goal": "Draw it on paper first, photograph it, build from the photo.",
  "start": 43,
  "end": 49
 },
 {
  "n": 8,
  "title": "AI-made assets: sprites, images, sound effects (check licences)",
  "goal": "Record every asset's source and licence in ASSETS.md.",
  "start": 50,
  "end": 56
 },
 {
  "n": 9,
  "title": "MCP servers: expose your own tools to AI clients",
  "goal": "Build one server per day this week; test in an MCP-capable client.",
  "start": 57,
  "end": 63
 },
 {
  "n": 10,
  "title": "Parallel agents with git worktrees",
  "goal": "Run two agents on separate branches; merge by hand.",
  "start": 64,
  "end": 70
 },
 {
  "n": 11,
  "title": "Local models with Ollama",
  "goal": "Make every feature work with no internet and no API key.",
  "start": 71,
  "end": 77
 },
 {
  "n": 12,
  "title": "Second-model review: one model builds, another reviews",
  "goal": "Paste the diff to a different model; fix every valid finding.",
  "start": 78,
  "end": 84
 },
 {
  "n": 13,
  "title": "AI-written CI: GitHub Actions on every repo",
  "goal": "Every repo gets lint + test + badge from today.",
  "start": 85,
  "end": 91
 },
 {
  "n": 14,
  "title": "Structured outputs and JSON schema",
  "goal": "Validate every model output with a schema. Retry on failure.",
  "start": 92,
  "end": 98
 },
 {
  "n": 15,
  "title": "Tool calling: let the model use your functions",
  "goal": "Log every tool call and result in the UI.",
  "start": 99,
  "end": 105
 },
 {
  "n": 16,
  "title": "Retrieval (RAG): ground answers in your documents",
  "goal": "Every answer shows sources. Say \"I don't know\" when retrieval is weak.",
  "start": 106,
  "end": 112
 },
 {
  "n": 17,
  "title": "Evals: write 10 test cases for every AI feature",
  "goal": "Score outputs automatically. Track pass rate per commit.",
  "start": 113,
  "end": 119
 },
 {
  "n": 18,
  "title": "Agent loops: build a small agent without a framework",
  "goal": "Understand the loop: think, act, observe, stop.",
  "start": 120,
  "end": 126
 },
 {
  "n": 19,
  "title": "Hooks, custom commands, headless runs",
  "goal": "Automate your workflow: pre-commit checks and reusable prompts.",
  "start": 127,
  "end": 133
 },
 {
  "n": 20,
  "title": "Cost control: prompt caching, small models, token budgets",
  "goal": "Log tokens and cost for every call. Set a budget alarm.",
  "start": 134,
  "end": 140
 },
 {
  "n": 21,
  "title": "Multimodal: images and audio in, structured data out",
  "goal": "Use camera and mic as inputs.",
  "start": 141,
  "end": 147
 },
 {
  "n": 22,
  "title": "Deploy with free tiers: every repo gets a live link",
  "goal": "Add the live URL to the repo description.",
  "start": 148,
  "end": 154
 },
 {
  "n": 23,
  "title": "Security review of AI-written code",
  "goal": "Ask: what can an attacker send? Check secrets, validation, auth.",
  "start": 155,
  "end": 161
 },
 {
  "n": 24,
  "title": "Performance: measure, profile, change one thing",
  "goal": "Record before and after numbers in README.",
  "start": 162,
  "end": 168
 },
 {
  "n": 25,
  "title": "Docs and demo videos",
  "goal": "Every repo gets a 30-second demo GIF or video.",
  "start": 169,
  "end": 175
 },
 {
  "n": 26,
  "title": "Portfolio automation and v1.0 releases",
  "goal": "Ship polish: releases, social previews, pinned repos.",
  "start": 176,
  "end": 180
 }
];

export const P2_DAYS: P2Day[] = [
 {
  "day": 1,
  "week": 1,
  "genre": "GAME",
  "repo": "gravity-golf",
  "what": "Mini-golf where planets bend your ball; 5 handmade levels",
  "stack": "HTML canvas + vanilla JS",
  "wow": "Orbit-trail aim preview, slow-motion on hole-in"
 },
 {
  "day": 2,
  "week": 1,
  "genre": "TOOL",
  "repo": "git-wrapped",
  "what": "CLI that turns any repo's history into a year-in-review report",
  "stack": "Python + rich",
  "wow": "Shareable HTML card, busiest hour, most-deleted file"
 },
 {
  "day": 3,
  "week": 1,
  "genre": "ART",
  "repo": "flow-field-poster",
  "what": "Seeded generative flow-field art with palette picker",
  "stack": "p5.js",
  "wow": "Print-size PNG and SVG export for pen plotters; seed in URL"
 },
 {
  "day": 4,
  "week": 1,
  "genre": "AGENT",
  "repo": "commit-poet",
  "what": "Writes commit messages from git diff in chosen tones",
  "stack": "Python + Ollama or free API tier",
  "wow": "Haiku, pirate, corporate modes as a git hook"
 },
 {
  "day": 5,
  "week": 1,
  "genre": "DATA",
  "repo": "quake-pulse",
  "what": "Live earthquake map with pulses scaled to magnitude",
  "stack": "Leaflet + USGS GeoJSON feed",
  "wow": "Every quake plays a pitch based on magnitude"
 },
 {
  "day": 6,
  "week": 1,
  "genre": "PROD",
  "repo": "pomo-garden",
  "what": "Pomodoro timer; each finished session grows a pixel plant",
  "stack": "Vanilla JS + localStorage",
  "wow": "Plants wilt if you quit early; export garden as image"
 },
 {
  "day": 7,
  "week": 1,
  "genre": "SCI",
  "repo": "boids-sky",
  "what": "Flocking simulation with predators and live sliders",
  "stack": "JS canvas + spatial hash",
  "wow": "5,000 boids at 60 fps; record-GIF button"
 },
 {
  "day": 8,
  "week": 2,
  "genre": "BOT",
  "repo": "dungeon-bot",
  "what": "Text RPG bot with dice, inventory, parties",
  "stack": "Python + discord.py or Telegram API",
  "wow": "LLM narrates; deterministic rules engine decides outcomes"
 },
 {
  "day": 9,
  "week": 2,
  "genre": "EXT",
  "repo": "tab-graveyard",
  "what": "Extension that buries idle tabs in a searchable crypt",
  "stack": "WebExtension (Chrome/Firefox)",
  "wow": "Fuzzy-search resurrection, tombstone epitaphs"
 },
 {
  "day": 10,
  "week": 2,
  "genre": "AUDIO",
  "repo": "tr-808-lab",
  "what": "16-step drum sequencer with swing and shareable patterns",
  "stack": "WebAudio API",
  "wow": "Record to WAV; pattern stored in URL"
 },
 {
  "day": 11,
  "week": 2,
  "genre": "SYS",
  "repo": "chip8-emu",
  "what": "CHIP-8 emulator that runs real ROMs",
  "stack": "JS canvas (or C + SDL)",
  "wow": "Live debugger: registers, opcodes, single-step"
 },
 {
  "day": 12,
  "week": 2,
  "genre": "GAME",
  "repo": "word-heist",
  "what": "Daily word puzzle with a heist theme",
  "stack": "React + Vite",
  "wow": "Seeded daily word, streaks, emoji share grid"
 },
 {
  "day": 13,
  "week": 2,
  "genre": "EDU",
  "repo": "sort-arena",
  "what": "Race six sorting algorithms side by side",
  "stack": "JS canvas",
  "wow": "Sound on every comparison; step-through mode"
 },
 {
  "day": 14,
  "week": 2,
  "genre": "FUN",
  "repo": "excuse-engine",
  "what": "Generates absurdly plausible excuses with a believability meter",
  "stack": "PWA, offline-first",
  "wow": "Shareable image cards; shake-to-regenerate on phone"
 },
 {
  "day": 15,
  "week": 3,
  "genre": "TOOL",
  "repo": "port-sheriff",
  "what": "Terminal UI listing which process owns which port, one-key kill",
  "stack": "Python + psutil + Textual",
  "wow": "Live search and sort; safe-kill confirmation"
 },
 {
  "day": 16,
  "week": 3,
  "genre": "GAME",
  "repo": "lights-out-plus",
  "what": "Lights Out puzzle with level generator and solver",
  "stack": "TypeScript",
  "wow": "Linear-algebra hint solver; guaranteed-solvable boards"
 },
 {
  "day": 17,
  "week": 3,
  "genre": "DATA",
  "repo": "spend-lens",
  "what": "Drop in a bank CSV, get categorised spending dashboard, all local",
  "stack": "Python + Streamlit",
  "wow": "Editable category rules; recurring-charge detector"
 },
 {
  "day": 18,
  "week": 3,
  "genre": "ART",
  "repo": "ascii-cam",
  "what": "Webcam turned into live ASCII and halftone art",
  "stack": "JS + getUserMedia + canvas",
  "wow": "Charset switcher; GIF recorder; runs fully in browser"
 },
 {
  "day": 19,
  "week": 3,
  "genre": "SEC",
  "repo": "pw-audit",
  "what": "Offline password-strength checker with pattern detection",
  "stack": "Python",
  "wow": "Keyboard-walk and leetspeak detection; entropy report"
 },
 {
  "day": 20,
  "week": 3,
  "genre": "HW",
  "repo": "plant-pal-sim",
  "what": "Soil-moisture monitor firmware with web dashboard",
  "stack": "ESP32 or Wokwi simulator + MQTT",
  "wow": "Wokwi link in README so anyone can run it"
 },
 {
  "day": 21,
  "week": 3,
  "genre": "LANG",
  "repo": "calc-lang",
  "what": "Tiny expression language with variables and functions",
  "stack": "Python + hand-written parser",
  "wow": "REPL with error carets; 30 tests"
 },
 {
  "day": 22,
  "week": 4,
  "genre": "GAME",
  "repo": "asteroid-miner",
  "what": "Incremental game: mine, upgrade, prestige",
  "stack": "React + Zustand",
  "wow": "Offline progress, save export, balance spreadsheet"
 },
 {
  "day": 23,
  "week": 4,
  "genre": "TOOL",
  "repo": "readme-forge",
  "what": "CLI that audits a repo and scaffolds a strong README",
  "stack": "Node + TypeScript",
  "wow": "Detects stack, drafts badges, usage and screenshot slots"
 },
 {
  "day": 24,
  "week": 4,
  "genre": "AUDIO",
  "repo": "hum-to-midi",
  "what": "Hum into the mic and get a MIDI file",
  "stack": "Python + librosa or JS pitch detection",
  "wow": "Piano-roll preview with playback"
 },
 {
  "day": 25,
  "week": 4,
  "genre": "EXT",
  "repo": "doomscroll-guard",
  "what": "Detects infinite-scroll sites and adds a friction timer",
  "stack": "WebExtension",
  "wow": "Weekly scroll distance report in metres"
 },
 {
  "day": 26,
  "week": 4,
  "genre": "GEO",
  "repo": "walkshed",
  "what": "Map of everywhere reachable within N minutes' walk",
  "stack": "Leaflet + OpenStreetMap routing",
  "wow": "Compare two locations side by side"
 },
 {
  "day": 27,
  "week": 4,
  "genre": "AGENT",
  "repo": "pdf-whisperer",
  "what": "Chat with one PDF locally, with page citations",
  "stack": "Python + Ollama + sqlite-vec",
  "wow": "Click a citation to highlight the source page"
 },
 {
  "day": 28,
  "week": 4,
  "genre": "SCI",
  "repo": "fluid-ink",
  "what": "2D fluid simulation you can stir with the mouse",
  "stack": "WebGL shaders",
  "wow": "Touch support; runs on phones"
 },
 {
  "day": 29,
  "week": 5,
  "genre": "GAME",
  "repo": "tiny-roguelike",
  "what": "Turn-based dungeon crawler with procedural levels",
  "stack": "TypeScript + rot.js",
  "wow": "Shadow-casting field of view; permadeath scoreboard"
 },
 {
  "day": 30,
  "week": 5,
  "genre": "DATA",
  "repo": "github-galaxy",
  "what": "Your repos and followers as a 3D force graph",
  "stack": "Three.js + GitHub REST API",
  "wow": "Fly-through camera; click a node to open the repo"
 },
 {
  "day": 31,
  "week": 5,
  "genre": "TOOL",
  "repo": "env-diff",
  "what": "Compare .env files, flag missing or leaked keys",
  "stack": "Go or Rust (single binary)",
  "wow": "Pre-commit hook and GitHub Action included"
 },
 {
  "day": 32,
  "week": 5,
  "genre": "ART",
  "repo": "pixel-sorter",
  "what": "Glitch-art pixel sorting tool",
  "stack": "Python + Pillow or web canvas",
  "wow": "Brightness-mask sorting; batch folder mode"
 },
 {
  "day": 33,
  "week": 5,
  "genre": "PROD",
  "repo": "focus-wall",
  "what": "Fullscreen ambient dashboard: clock, tasks, weather, quote",
  "stack": "Svelte + free weather API",
  "wow": "Theme shifts with time of day; keyboard-only"
 },
 {
  "day": 34,
  "week": 5,
  "genre": "SEC",
  "repo": "phish-lens",
  "what": "Paste an email or URL, get an explainable red-flag report",
  "stack": "Python rules + optional local LLM",
  "wow": "Highlights suspicious tokens in-text; data never leaves machine"
 },
 {
  "day": 35,
  "week": 5,
  "genre": "FUN",
  "repo": "cat-or-bread",
  "what": "Image-guessing game using an in-browser model",
  "stack": "transformers.js or TensorFlow.js",
  "wow": "Works offline; tricky-image gallery"
 },
 {
  "day": 36,
  "week": 6,
  "genre": "SYS",
  "repo": "mini-redis",
  "what": "Redis-like in-memory store over TCP",
  "stack": "Go or Python asyncio",
  "wow": "Speaks RESP; works with real redis-cli; benchmark table"
 },
 {
  "day": 37,
  "week": 6,
  "genre": "GAME",
  "repo": "lane-racer",
  "what": "Pseudo-3D arcade racer",
  "stack": "Canvas + JS",
  "wow": "Ghost replay of your best lap"
 },
 {
  "day": 38,
  "week": 6,
  "genre": "BOT",
  "repo": "standup-bot",
  "what": "Collects daily standups in chat and summarises",
  "stack": "Python + Slack or Discord API",
  "wow": "Weekly digest with mood trend"
 },
 {
  "day": 39,
  "week": 6,
  "genre": "DATA",
  "repo": "air-now",
  "what": "City air-quality dashboard with sparklines",
  "stack": "OpenAQ API + Chart.js",
  "wow": "\"Should I run outside?\" verdict"
 },
 {
  "day": 40,
  "week": 6,
  "genre": "EDU",
  "repo": "regex-gym",
  "what": "Interactive regex puzzles with levels",
  "stack": "Vanilla JS",
  "wow": "Explains each match token by token"
 },
 {
  "day": 41,
  "week": 6,
  "genre": "AUDIO",
  "repo": "lofi-forever",
  "what": "Procedural endless lo-fi radio",
  "stack": "Tone.js",
  "wow": "Rain and vinyl layers; Pomodoro-synced"
 },
 {
  "day": 42,
  "week": 6,
  "genre": "LANG",
  "repo": "bf-ide",
  "what": "Brainf*** interpreter with visual tape debugger",
  "stack": "TypeScript",
  "wow": "Breakpoints, step, speed slider, example library"
 },
 {
  "day": 43,
  "week": 7,
  "genre": "PROD",
  "repo": "recipe-scaler",
  "what": "Paste a recipe, get scaled, unit-converted, grouped shopping list",
  "stack": "React + parser",
  "wow": "Handles \"1 1/2 cups\"; metric/imperial toggle"
 },
 {
  "day": 44,
  "week": 7,
  "genre": "GAME",
  "repo": "tower-defense-lite",
  "what": "Tower defense with 3 towers and 10 waves",
  "stack": "Phaser 3",
  "wow": "A* path preview; wave editor in JSON"
 },
 {
  "day": 45,
  "week": 7,
  "genre": "TOOL",
  "repo": "log-lens",
  "what": "Terminal log viewer with filters, colour, JSON pretty-print",
  "stack": "Python + Textual",
  "wow": "Live regex filter; saved views"
 },
 {
  "day": 46,
  "week": 7,
  "genre": "ART",
  "repo": "mandala-maker",
  "what": "Symmetry drawing app with N-fold mirror",
  "stack": "HTML canvas",
  "wow": "SVG export; animated stroke replay"
 },
 {
  "day": 47,
  "week": 7,
  "genre": "FIN",
  "repo": "dca-sim",
  "what": "Backtest dollar-cost averaging vs lump-sum on historical data",
  "stack": "Python + pandas",
  "wow": "Interactive chart; honest caveats panel"
 },
 {
  "day": 48,
  "week": 7,
  "genre": "HW",
  "repo": "clap-light-sim",
  "what": "Sound-triggered light controller",
  "stack": "Wokwi + Arduino C",
  "wow": "Debounce and double-clap pattern"
 },
 {
  "day": 49,
  "week": 7,
  "genre": "SOCIAL",
  "repo": "polaroid-wall",
  "what": "Upload photos, arrange realistic polaroids with captions",
  "stack": "React + canvas",
  "wow": "Wallpaper export; handwriting font"
 },
 {
  "day": 50,
  "week": 8,
  "genre": "GAME",
  "repo": "pocket-farm",
  "what": "Cosy farming sim with AI-generated pixel sprites",
  "stack": "Phaser + Piskel",
  "wow": "Day-night cycle and seasonal crops"
 },
 {
  "day": 51,
  "week": 8,
  "genre": "EXT",
  "repo": "alt-text-angel",
  "what": "Adds alt text to images that lack it",
  "stack": "WebExtension + local vision model",
  "wow": "Per-page accessibility score"
 },
 {
  "day": 52,
  "week": 8,
  "genre": "DATA",
  "repo": "playlist-dna",
  "what": "Analyse your exported listening history",
  "stack": "Python + pandas",
  "wow": "Mood timeline and genre heatmap"
 },
 {
  "day": 53,
  "week": 8,
  "genre": "ART",
  "repo": "shader-gallery",
  "what": "Gallery of 10 fragment shaders",
  "stack": "GLSL + Three.js",
  "wow": "Live-editable code panel per shader"
 },
 {
  "day": 54,
  "week": 8,
  "genre": "SCI",
  "repo": "solar-scale",
  "what": "True-to-scale solar system with time controls",
  "stack": "Three.js",
  "wow": "Toggle log scale; real orbital data"
 },
 {
  "day": 55,
  "week": 8,
  "genre": "AGENT",
  "repo": "resume-tailor",
  "what": "Tailors resume bullets to a job description without inventing facts",
  "stack": "Python + LLM",
  "wow": "Diff view; \"evidence required\" rule per claim"
 },
 {
  "day": 56,
  "week": 8,
  "genre": "BOT",
  "repo": "habit-buddy",
  "what": "Telegram habit tracker with streaks and roast mode",
  "stack": "Python + SQLite",
  "wow": "Weekly chart image; adjustable roast level"
 },
 {
  "day": 57,
  "week": 9,
  "genre": "MCP",
  "repo": "notes-mcp",
  "what": "MCP server making your markdown notes searchable",
  "stack": "Python or TypeScript MCP SDK",
  "wow": "Demo GIF in a desktop AI client"
 },
 {
  "day": 58,
  "week": 9,
  "genre": "GAME",
  "repo": "puzzle-rush",
  "what": "Chess puzzle trainer from open puzzle database",
  "stack": "JS + chess.js",
  "wow": "Rating system and streak mode"
 },
 {
  "day": 59,
  "week": 9,
  "genre": "TOOL",
  "repo": "todo-grep",
  "what": "Scans repo for TODO/FIXME, prioritises, drafts issues",
  "stack": "Python + GitHub API",
  "wow": "One command creates issues with code context"
 },
 {
  "day": 60,
  "week": 9,
  "genre": "AUDIO",
  "repo": "lrc-karaoke",
  "what": "Upload lyrics and audio, tap to sync, play karaoke",
  "stack": "Vanilla JS",
  "wow": "Tap-to-time editor; exports .lrc"
 },
 {
  "day": 61,
  "week": 9,
  "genre": "WEB3D",
  "repo": "room-designer",
  "what": "Drag furniture into a 3D room and walk through",
  "stack": "Three.js",
  "wow": "First-person walkthrough; layout saved in URL"
 },
 {
  "day": 62,
  "week": 9,
  "genre": "DATA",
  "repo": "wiki-race",
  "what": "Shortest link path between two Wikipedia pages",
  "stack": "Python BFS + Wikipedia API",
  "wow": "Animated graph view"
 },
 {
  "day": 63,
  "week": 9,
  "genre": "MCP",
  "repo": "issue-triage-mcp",
  "what": "MCP server that triages open issues and drafts replies",
  "stack": "TypeScript",
  "wow": "Read-only default; dry-run flag"
 },
 {
  "day": 64,
  "week": 10,
  "genre": "GAME",
  "repo": "pixel-pet",
  "what": "Tamagotchi with terminal and browser front ends sharing one core",
  "stack": "TypeScript monorepo",
  "wow": "One engine package, two UIs built in parallel"
 },
 {
  "day": 65,
  "week": 10,
  "genre": "SYS",
  "repo": "tiny-httpd",
  "what": "HTTP/1.1 server from scratch",
  "stack": "C or Rust",
  "wow": "Keep-alive and static files; benchmark with wrk"
 },
 {
  "day": 66,
  "week": 10,
  "genre": "ART",
  "repo": "city-skyline",
  "what": "Procedural isometric city skyline",
  "stack": "Canvas or Three.js",
  "wow": "Seeded; day-night toggle"
 },
 {
  "day": 67,
  "week": 10,
  "genre": "PROD",
  "repo": "link-garden",
  "what": "Self-hosted bookmark manager with tags and full-text search",
  "stack": "FastAPI + SQLite FTS5",
  "wow": "Browser-bookmark import; Docker compose"
 },
 {
  "day": 68,
  "week": 10,
  "genre": "EDU",
  "repo": "big-o-lab",
  "what": "Paste code, measure growth empirically, name the complexity",
  "stack": "Python + matplotlib",
  "wow": "Curve-fit overlay"
 },
 {
  "day": 69,
  "week": 10,
  "genre": "SEC",
  "repo": "ctf-notebook",
  "what": "Log CTF challenges, flags, notes, timers",
  "stack": "Svelte + SQLite",
  "wow": "Solves-per-category radar chart"
 },
 {
  "day": 70,
  "week": 10,
  "genre": "FUN",
  "repo": "roast-my-repo",
  "what": "Point at a public repo for a savage but accurate code roast",
  "stack": "Python + LLM + GitHub API",
  "wow": "Constructive-mode toggle; share card"
 },
 {
  "day": 71,
  "week": 11,
  "genre": "AGENT",
  "repo": "offline-explainer",
  "what": "VS Code extension explaining selected code via local model",
  "stack": "TypeScript + VS Code API + Ollama",
  "wow": "Works with Wi-Fi off"
 },
 {
  "day": 72,
  "week": 11,
  "genre": "GAME",
  "repo": "text-adventure-llm",
  "what": "Parser adventure; LLM writes rooms, code keeps state",
  "stack": "Python + Ollama",
  "wow": "Consistency checker; save/load"
 },
 {
  "day": 73,
  "week": 11,
  "genre": "AUDIO",
  "repo": "spectrum-peek",
  "what": "Waveform and spectrum viewer for any audio file",
  "stack": "JS + WebAudio",
  "wow": "Beat markers; exportable loop points"
 },
 {
  "day": 74,
  "week": 11,
  "genre": "DATA",
  "repo": "f1-lap-story",
  "what": "Race stories from open F1 timing data",
  "stack": "Python + FastF1",
  "wow": "Tyre-strategy chart; undercut detector"
 },
 {
  "day": 75,
  "week": 11,
  "genre": "TOOL",
  "repo": "snippet-vault",
  "what": "Terminal snippet manager with fuzzy search",
  "stack": "Rust or Go",
  "wow": "fzf-style UI; sync through git"
 },
 {
  "day": 76,
  "week": 11,
  "genre": "GEO",
  "repo": "transit-ghost",
  "what": "Live transit map from a city's GTFS feed",
  "stack": "Leaflet + GTFS realtime",
  "wow": "Delay heatmap"
 },
 {
  "day": 77,
  "week": 11,
  "genre": "HW",
  "repo": "desk-buddy",
  "what": "Tiny OLED desk companion: weather, timer, emotes",
  "stack": "ESP32 + SSD1306 (or Wokwi)",
  "wow": "Reacts to light and tilt sensors"
 },
 {
  "day": 78,
  "week": 12,
  "genre": "GAME",
  "repo": "horde-survivor",
  "what": "Auto-attack horde survival game",
  "stack": "Phaser or Godot",
  "wow": "100+ enemies on screen; 8 weapon upgrades"
 },
 {
  "day": 79,
  "week": 12,
  "genre": "SEC",
  "repo": "log-sentinel",
  "what": "Detects brute-force and anomalies in auth logs",
  "stack": "Python",
  "wow": "Z-score and rule engine; timeline HTML report"
 },
 {
  "day": 80,
  "week": 12,
  "genre": "LANG",
  "repo": "json-from-scratch",
  "what": "JSON parser with good error messages",
  "stack": "Rust or Python",
  "wow": "Fuzzed against the standard library; benchmark"
 },
 {
  "day": 81,
  "week": 12,
  "genre": "WEB3D",
  "repo": "memory-palace",
  "what": "Walk through a 3D palace placing flashcards in rooms",
  "stack": "Three.js",
  "wow": "Spaced-repetition scheduling"
 },
 {
  "day": 82,
  "week": 12,
  "genre": "FIN",
  "repo": "split-smart",
  "what": "Group expense splitter with minimal transfers",
  "stack": "React + SQLite",
  "wow": "Debt-simplification graph algorithm"
 },
 {
  "day": 83,
  "week": 12,
  "genre": "ART",
  "repo": "cellular-garden",
  "what": "Cellular automata painter: Life, Rule 110, Langton",
  "stack": "Canvas or WASM",
  "wow": "Draw custom rules; export timelapse"
 },
 {
  "day": 84,
  "week": 12,
  "genre": "EDU",
  "repo": "dsa-cards",
  "what": "Spaced-repetition app preloaded with algorithm cards",
  "stack": "PWA + SM-2",
  "wow": "Offline; Anki import/export"
 },
 {
  "day": 85,
  "week": 13,
  "genre": "TOOL",
  "repo": "actions-linter",
  "what": "Lints GitHub workflow files for insecure patterns",
  "stack": "Python",
  "wow": "Flags unpinned actions, secret leaks; publishable as an Action"
 },
 {
  "day": 86,
  "week": 13,
  "genre": "GAME",
  "repo": "sokoban-forge",
  "what": "Sokoban with level editor and solver",
  "stack": "TypeScript",
  "wow": "BFS solver animates the solution; level JSON sharing"
 },
 {
  "day": 87,
  "week": 13,
  "genre": "AGENT",
  "repo": "changelog-bot",
  "what": "Action that drafts release notes from merged PRs",
  "stack": "TypeScript or Python",
  "wow": "Groups by label; posts on release"
 },
 {
  "day": 88,
  "week": 13,
  "genre": "DATA",
  "repo": "streak-map",
  "what": "Calendar heatmap from any habit CSV",
  "stack": "D3",
  "wow": "Embeddable SVG badge"
 },
 {
  "day": 89,
  "week": 13,
  "genre": "SYS",
  "repo": "tiny-shell-2",
  "what": "Unix shell with pipes, redirects, job control",
  "stack": "C",
  "wow": "Tab completion; scripted test suite"
 },
 {
  "day": 90,
  "week": 13,
  "genre": "AUDIO",
  "repo": "robot-voice",
  "what": "Real-time voice-to-robot effect",
  "stack": "WebAudio",
  "wow": "Filter-bank visual; preset voices"
 },
 {
  "day": 91,
  "week": 13,
  "genre": "BOT",
  "repo": "lunch-vote",
  "what": "Chat bot for ranked-choice voting",
  "stack": "Python",
  "wow": "Instant-runoff results chart"
 },
 {
  "day": 92,
  "week": 14,
  "genre": "AGENT",
  "repo": "receipt-reader",
  "what": "Photo of receipt to structured JSON via vision model",
  "stack": "Python + Pydantic + vision LLM",
  "wow": "Schema validation with retry; CSV export"
 },
 {
  "day": 93,
  "week": 14,
  "genre": "GAME",
  "repo": "deck-roguelike",
  "what": "Deck-building roguelike",
  "stack": "React",
  "wow": "Cards defined in JSON; balance simulator"
 },
 {
  "day": 94,
  "week": 14,
  "genre": "TOOL",
  "repo": "mock-forge",
  "what": "Mock REST server generated from an OpenAPI file",
  "stack": "Node or Python",
  "wow": "Fake data, latency and error injection"
 },
 {
  "day": 95,
  "week": 14,
  "genre": "EDU",
  "repo": "graph-lab",
  "what": "Type a function, see animated plot and derivative",
  "stack": "JS + math.js",
  "wow": "Tangent slider; Riemann sums"
 },
 {
  "day": 96,
  "week": 14,
  "genre": "FIN",
  "repo": "portfolio-xray",
  "what": "Paste holdings, see diversification and correlation",
  "stack": "Python",
  "wow": "Correlation heatmap; clear not-advice disclaimer"
 },
 {
  "day": 97,
  "week": 14,
  "genre": "ART",
  "repo": "type-poster",
  "what": "Typographic poster generator",
  "stack": "SVG + JS",
  "wow": "Variable-font animation; PDF export"
 },
 {
  "day": 98,
  "week": 14,
  "genre": "SOCIAL",
  "repo": "kind-notes",
  "what": "Anonymous wholesome note exchange",
  "stack": "FastAPI + SQLite",
  "wow": "Moderation filter; rate limiting"
 },
 {
  "day": 99,
  "week": 15,
  "genre": "AGENT",
  "repo": "day-concierge",
  "what": "Chat agent that calls weather and calendar tools to plan your day",
  "stack": "Python + tool-calling API",
  "wow": "Visible tool-call trace panel"
 },
 {
  "day": 100,
  "week": 15,
  "genre": "GAME",
  "repo": "trivia-rooms",
  "what": "Real-time multiplayer trivia with room codes",
  "stack": "Node + WebSocket",
  "wow": "Live leaderboard"
 },
 {
  "day": 101,
  "week": 15,
  "genre": "SEC",
  "repo": "jwt-inspector",
  "what": "Decode and sanity-check JWTs",
  "stack": "TypeScript",
  "wow": "Flags alg=none, long expiry, missing claims"
 },
 {
  "day": 102,
  "week": 15,
  "genre": "DATA",
  "repo": "warming-stripes",
  "what": "Warming-stripes poster for any city",
  "stack": "Python + open climate data",
  "wow": "Print-ready poster export"
 },
 {
  "day": 103,
  "week": 15,
  "genre": "SYS",
  "repo": "bitcask-kv",
  "what": "Log-structured key-value store",
  "stack": "Rust or Go",
  "wow": "Crash-recovery test; compaction"
 },
 {
  "day": 104,
  "week": 15,
  "genre": "WEB3D",
  "repo": "flight-globe",
  "what": "3D globe with live flight arcs",
  "stack": "Three.js + OpenSky",
  "wow": "Time scrubber; follow-a-plane camera"
 },
 {
  "day": 105,
  "week": 15,
  "genre": "PROD",
  "repo": "read-later",
  "what": "Local-first read-later with auto summary and tags",
  "stack": "SvelteKit + SQLite + Ollama",
  "wow": "Daily digest page; fully offline"
 },
 {
  "day": 106,
  "week": 16,
  "genre": "AGENT",
  "repo": "docs-qa",
  "what": "Q&A bot over any crawled docs site",
  "stack": "Python + embeddings + SQLite",
  "wow": "Citations; unknown-answer threshold"
 },
 {
  "day": 107,
  "week": 16,
  "genre": "GAME",
  "repo": "escape-room-web",
  "what": "Browser escape room with 5 puzzles",
  "stack": "JS",
  "wow": "Inventory, hints, timer leaderboard"
 },
 {
  "day": 108,
  "week": 16,
  "genre": "TOOL",
  "repo": "repo-map",
  "what": "Architecture map of any repo from imports",
  "stack": "Python + D3",
  "wow": "Click a node to open its file"
 },
 {
  "day": 109,
  "week": 16,
  "genre": "EDU",
  "repo": "lecture-notes",
  "what": "Transcribe lecture audio into timestamped notes",
  "stack": "Python + whisper.cpp",
  "wow": "Searchable transcript; flashcard export"
 },
 {
  "day": 110,
  "week": 16,
  "genre": "ART",
  "repo": "data-sculpture",
  "what": "Turn a CSV into a 3D bar sculpture",
  "stack": "Three.js",
  "wow": "Orbit camera; screenshot export"
 },
 {
  "day": 111,
  "week": 16,
  "genre": "BOT",
  "repo": "review-bot",
  "what": "PR reviewer bot with retrieval over project conventions",
  "stack": "GitHub Action",
  "wow": "Comments only on changed lines; cites style guide"
 },
 {
  "day": 112,
  "week": 16,
  "genre": "FUN",
  "repo": "dream-log",
  "what": "Voice-to-text dream journal with recurring-symbol stats",
  "stack": "PWA + whisper",
  "wow": "Symbol cloud; private local storage"
 },
 {
  "day": 113,
  "week": 17,
  "genre": "AGENT",
  "repo": "prompt-bench",
  "what": "Compare prompts and models on your test set",
  "stack": "Python",
  "wow": "YAML cases; cost and latency table"
 },
 {
  "day": 114,
  "week": 17,
  "genre": "GAME",
  "repo": "nonogram-studio",
  "what": "Nonogram solver and puzzle maker from images",
  "stack": "TypeScript",
  "wow": "Image-to-puzzle converter; difficulty rating"
 },
 {
  "day": 115,
  "week": 17,
  "genre": "DATA",
  "repo": "skill-demand",
  "what": "Skill demand trends from RSS or API job feeds",
  "stack": "Python + pandas",
  "wow": "Weekly trend chart; no scraping against terms"
 },
 {
  "day": 116,
  "week": 17,
  "genre": "SEC",
  "repo": "mini-sast",
  "what": "Static analyser for dangerous Python calls",
  "stack": "Python ast",
  "wow": "Plugin rules; SARIF output"
 },
 {
  "day": 117,
  "week": 17,
  "genre": "AUDIO",
  "repo": "ear-gym",
  "what": "Interval and chord ear training",
  "stack": "WebAudio",
  "wow": "Adaptive difficulty; progress stats"
 },
 {
  "day": 118,
  "week": 17,
  "genre": "TOOL",
  "repo": "bench-it",
  "what": "Hyperfine-like benchmark CLI with stats",
  "stack": "Go or Rust",
  "wow": "Warm-ups, outlier detection, markdown report"
 },
 {
  "day": 119,
  "week": 17,
  "genre": "HW",
  "repo": "air-node",
  "what": "CO2 and PM sensor node with dashboard",
  "stack": "ESP32 + MQTT + Grafana (or simulated)",
  "wow": "Docker compose brings up the whole stack"
 },
 {
  "day": 120,
  "week": 18,
  "genre": "AGENT",
  "repo": "mini-agent",
  "what": "ReAct loop in about 150 lines with shell, file, search tools",
  "stack": "Python, no framework",
  "wow": "Sandboxed; step budget; transcript viewer"
 },
 {
  "day": 121,
  "week": 18,
  "genre": "GAME",
  "repo": "connect4-ai",
  "what": "Connect-4 with minimax and alpha-beta",
  "stack": "JS or WASM",
  "wow": "Difficulty slider; search-depth visual"
 },
 {
  "day": 122,
  "week": 18,
  "genre": "SCI",
  "repo": "nbody-playground",
  "what": "Gravitational N-body sandbox",
  "stack": "Rust to WASM or JS",
  "wow": "Presets: figure-8, galaxy collision"
 },
 {
  "day": 123,
  "week": 18,
  "genre": "PROD",
  "repo": "invoice-nerd",
  "what": "Local-first invoice generator",
  "stack": "React + jsPDF",
  "wow": "Templates; tax logic fully tested"
 },
 {
  "day": 124,
  "week": 18,
  "genre": "LANG",
  "repo": "regex-nfa",
  "what": "Regex engine from scratch via NFA",
  "stack": "Python or Rust",
  "wow": "Draws the NFA graph for any pattern"
 },
 {
  "day": 125,
  "week": 18,
  "genre": "SOCIAL",
  "repo": "guestbook-3d",
  "what": "3D guestbook wall visitors can sign",
  "stack": "Three.js + free serverless KV",
  "wow": "Spam throttling"
 },
 {
  "day": 126,
  "week": 18,
  "genre": "DATA",
  "repo": "mood-weather",
  "what": "Correlate a mood CSV with weather data",
  "stack": "Python + Plotly",
  "wow": "Insight cards with honest caveats"
 },
 {
  "day": 127,
  "week": 19,
  "genre": "TOOL",
  "repo": "dev-diary-hook",
  "what": "Git hook that logs what you worked on",
  "stack": "Python",
  "wow": "Weekly markdown digest"
 },
 {
  "day": 128,
  "week": 19,
  "genre": "GAME",
  "repo": "rhythm-tap",
  "what": "4-lane rhythm game with beatmap editor",
  "stack": "Canvas + WebAudio",
  "wow": "Auto-generates beatmap from audio onsets"
 },
 {
  "day": 129,
  "week": 19,
  "genre": "AGENT",
  "repo": "issue-fixer",
  "what": "Agent attempts labelled issues and opens draft PR",
  "stack": "Python + Actions",
  "wow": "Tests must pass; human approval gate"
 },
 {
  "day": 130,
  "week": 19,
  "genre": "ART",
  "repo": "sound-visuals",
  "what": "Visualiser reacting to mic or music",
  "stack": "Three.js + WebAudio",
  "wow": "OBS-friendly mode"
 },
 {
  "day": 131,
  "week": 19,
  "genre": "SYS",
  "repo": "leak-spy",
  "what": "Tiny malloc/free leak tracker via LD_PRELOAD",
  "stack": "C",
  "wow": "Report with call sites"
 },
 {
  "day": 132,
  "week": 19,
  "genre": "EDU",
  "repo": "logic-sandbox",
  "what": "Drag-and-drop logic-gate simulator",
  "stack": "JS canvas",
  "wow": "Build an adder; save as JSON"
 },
 {
  "day": 133,
  "week": 19,
  "genre": "EXT",
  "repo": "focus-lens",
  "what": "Dims everything except the paragraph you read",
  "stack": "WebExtension",
  "wow": "Reading stats; dyslexia-friendly font toggle"
 },
 {
  "day": 134,
  "week": 20,
  "genre": "AGENT",
  "repo": "cost-meter",
  "what": "Wrapper logging tokens and cost per LLM call",
  "stack": "Python + SQLite",
  "wow": "Budget alarms; per-feature breakdown"
 },
 {
  "day": 135,
  "week": 20,
  "genre": "GAME",
  "repo": "auto-battler",
  "what": "Auto-battler with replays",
  "stack": "TypeScript",
  "wow": "Replay viewer; bot-vs-bot balance test"
 },
 {
  "day": 136,
  "week": 20,
  "genre": "FIN",
  "repo": "earnings-reader",
  "what": "Summarise earnings transcripts into linked claims",
  "stack": "Python + LLM",
  "wow": "Each claim links to its quote"
 },
 {
  "day": 137,
  "week": 20,
  "genre": "WEB3D",
  "repo": "photo-gallery-vr",
  "what": "WebXR gallery for your photos",
  "stack": "A-Frame or Three.js",
  "wow": "Works in phone VR viewer"
 },
 {
  "day": 138,
  "week": 20,
  "genre": "TOOL",
  "repo": "cron-visual",
  "what": "Visual cron builder with plain-English explanation",
  "stack": "JS",
  "wow": "Next 10 run times; timezone aware"
 },
 {
  "day": 139,
  "week": 20,
  "genre": "AUDIO",
  "repo": "sample-chopper",
  "what": "Chop samples and trigger from pads",
  "stack": "WebAudio",
  "wow": "MIDI keyboard support; export kit"
 },
 {
  "day": 140,
  "week": 20,
  "genre": "BOT",
  "repo": "trip-bot",
  "what": "Chat bot planning day itineraries",
  "stack": "Python + LLM + OSM",
  "wow": "Budget filter; .ics calendar export"
 },
 {
  "day": 141,
  "week": 21,
  "genre": "AGENT",
  "repo": "fridge-chef",
  "what": "Photo of fridge to recipes",
  "stack": "React + vision LLM",
  "wow": "Substitution suggestions; dietary filters"
 },
 {
  "day": 142,
  "week": 21,
  "genre": "GAME",
  "repo": "pose-runner",
  "what": "Endless runner controlled by body pose",
  "stack": "MediaPipe + JS",
  "wow": "Calibration screen; fully client-side"
 },
 {
  "day": 143,
  "week": 21,
  "genre": "EDU",
  "repo": "sign-practice",
  "what": "Fingerspelling practice with webcam",
  "stack": "MediaPipe hands",
  "wow": "Progress tracker"
 },
 {
  "day": 144,
  "week": 21,
  "genre": "DATA",
  "repo": "photo-atlas",
  "what": "Cluster a photo folder by embedding",
  "stack": "Python + CLIP + UMAP",
  "wow": "Interactive 2D map of your photos"
 },
 {
  "day": 145,
  "week": 21,
  "genre": "SEC",
  "repo": "media-checker",
  "what": "Lists metadata and manipulation hints for an image",
  "stack": "Python",
  "wow": "States limits honestly"
 },
 {
  "day": 146,
  "week": 21,
  "genre": "SYS",
  "repo": "gb-cpu",
  "what": "Game Boy CPU core passing instruction tests",
  "stack": "Rust or C",
  "wow": "Passes cpu_instrs ROM"
 },
 {
  "day": 147,
  "week": 21,
  "genre": "FUN",
  "repo": "sing-score",
  "what": "Sing along and get pitch-accuracy score",
  "stack": "WebAudio pitch detection",
  "wow": "Funny roast comments; share card"
 },
 {
  "day": 148,
  "week": 22,
  "genre": "PROD",
  "repo": "status-page",
  "what": "Self-hosted uptime monitor with public page",
  "stack": "Go or Node + SQLite",
  "wow": "Incident timeline"
 },
 {
  "day": 149,
  "week": 22,
  "genre": "GAME",
  "repo": "online-pong",
  "what": "Multiplayer Pong with rooms",
  "stack": "WebSocket + free edge runtime",
  "wow": "Latency-compensation demo"
 },
 {
  "day": 150,
  "week": 22,
  "genre": "TOOL",
  "repo": "short-link-pro",
  "what": "URL shortener with analytics",
  "stack": "FastAPI + Postgres",
  "wow": "QR codes; click map"
 },
 {
  "day": 151,
  "week": 22,
  "genre": "DATA",
  "repo": "city-compare",
  "what": "Compare two cities on open indicators",
  "stack": "JS + open data",
  "wow": "State kept in shareable URL"
 },
 {
  "day": 152,
  "week": 22,
  "genre": "ART",
  "repo": "mesh-gradient",
  "what": "Mesh gradient builder",
  "stack": "Canvas or WebGL",
  "wow": "CSS and PNG export"
 },
 {
  "day": 153,
  "week": 22,
  "genre": "AGENT",
  "repo": "ticket-triage",
  "what": "Classify support emails into queues",
  "stack": "Python + LLM",
  "wow": "Confidence score; review queue; confusion matrix"
 },
 {
  "day": 154,
  "week": 22,
  "genre": "SOCIAL",
  "repo": "time-capsule",
  "what": "Write letters delivered to your inbox in N years",
  "stack": "Serverless cron + email API",
  "wow": "Encrypted at rest; opt-in only"
 },
 {
  "day": 155,
  "week": 23,
  "genre": "SEC",
  "repo": "vuln-lab",
  "what": "Deliberately vulnerable app with exploit and fix branches",
  "stack": "Flask",
  "wow": "Each bug has exploit script and patch"
 },
 {
  "day": 156,
  "week": 23,
  "genre": "GAME",
  "repo": "rewind-platformer",
  "what": "Platformer with time rewind",
  "stack": "Godot or Phaser",
  "wow": "Your past run replays as a ghost helper"
 },
 {
  "day": 157,
  "week": 23,
  "genre": "TOOL",
  "repo": "secret-scan",
  "what": "Secret scanner for git history",
  "stack": "Go or Rust",
  "wow": "Entropy and regex; allowlist; pre-commit"
 },
 {
  "day": 158,
  "week": 23,
  "genre": "AGENT",
  "repo": "red-team-kit",
  "what": "Fuzz your own AI app with prompt-injection payloads",
  "stack": "Python",
  "wow": "Pass/fail report with fixes"
 },
 {
  "day": 159,
  "week": 23,
  "genre": "PROD",
  "repo": "crypto-notes",
  "what": "End-to-end encrypted notes in browser",
  "stack": "WebCrypto + IndexedDB",
  "wow": "Written threat model"
 },
 {
  "day": 160,
  "week": 23,
  "genre": "DATA",
  "repo": "domain-recon",
  "what": "Public-record report for domains you own",
  "stack": "Python",
  "wow": "Scope guard: refuses other domains"
 },
 {
  "day": 161,
  "week": 23,
  "genre": "EDU",
  "repo": "crypto-playground",
  "what": "Interactive Caesar, AES and RSA explainers",
  "stack": "JS",
  "wow": "Break weak ciphers by frequency analysis"
 },
 {
  "day": 162,
  "week": 24,
  "genre": "SYS",
  "repo": "fast-wc",
  "what": "Beat GNU wc on huge files",
  "stack": "Rust or C",
  "wow": "Memory-mapped I/O; benchmark table"
 },
 {
  "day": 163,
  "week": 24,
  "genre": "GAME",
  "repo": "flappy-evolve",
  "what": "Flappy-style game learning by genetic algorithm",
  "stack": "JS",
  "wow": "Fitness graph; generation slider"
 },
 {
  "day": 164,
  "week": 24,
  "genre": "DATA",
  "repo": "csv-sql",
  "what": "Query CSV with SQL in browser",
  "stack": "DuckDB-WASM",
  "wow": "Drag and drop; 1M rows"
 },
 {
  "day": 165,
  "week": 24,
  "genre": "WEB3D",
  "repo": "terrain-explorer",
  "what": "Procedural terrain with level of detail",
  "stack": "Three.js + noise",
  "wow": "Erosion simulation"
 },
 {
  "day": 166,
  "week": 24,
  "genre": "TOOL",
  "repo": "flame-view",
  "what": "Profiler output to interactive flamegraph",
  "stack": "Python",
  "wow": "Diff two runs"
 },
 {
  "day": 167,
  "week": 24,
  "genre": "AUDIO",
  "repo": "tuner-pro",
  "what": "Accurate guitar tuner",
  "stack": "WebAudio (YIN algorithm)",
  "wow": "Needle UI and strobe mode"
 },
 {
  "day": 168,
  "week": 24,
  "genre": "AGENT",
  "repo": "batch-summarise",
  "what": "Summarise 1,000 documents under a cost cap",
  "stack": "Python async",
  "wow": "Caching; resumable runs"
 },
 {
  "day": 169,
  "week": 25,
  "genre": "GAME",
  "repo": "noir-detective",
  "what": "Branching detective game with clue board",
  "stack": "Ink or Twine + JS",
  "wow": "Multiple endings; clue graph"
 },
 {
  "day": 170,
  "week": 25,
  "genre": "TOOL",
  "repo": "docs-forge",
  "what": "Static docs generator from Markdown",
  "stack": "Python or Go",
  "wow": "Search index; dark mode"
 },
 {
  "day": 171,
  "week": 25,
  "genre": "ART",
  "repo": "svg-animator",
  "what": "Timeline editor that animates any SVG",
  "stack": "JS",
  "wow": "CSS and Lottie-style export"
 },
 {
  "day": 172,
  "week": 25,
  "genre": "DATA",
  "repo": "public-pulse",
  "what": "Dashboard of free public APIs (ISS, space weather)",
  "stack": "Svelte",
  "wow": "ISS pass predictions"
 },
 {
  "day": 173,
  "week": 25,
  "genre": "EDU",
  "repo": "physics-puzzles",
  "what": "Interactive physics puzzle sandbox",
  "stack": "Matter.js",
  "wow": "Challenge levels"
 },
 {
  "day": 174,
  "week": 25,
  "genre": "FUN",
  "repo": "trophy-room",
  "what": "Badge tracker linked to your GitHub activity",
  "stack": "PWA",
  "wow": "Auto-awards badges from commit data"
 },
 {
  "day": 175,
  "week": 25,
  "genre": "AGENT",
  "repo": "repo-onboarder",
  "what": "Writes onboarding tour for any repo and verifies commands run",
  "stack": "Python",
  "wow": "Runs the setup commands in a container to prove them"
 },
 {
  "day": 176,
  "week": 26,
  "genre": "TOOL",
  "repo": "portfolio-gen",
  "what": "Portfolio site generated from your GitHub repos",
  "stack": "Astro static site",
  "wow": "Auto-rebuilds with a scheduled Action"
 },
 {
  "day": 177,
  "week": 26,
  "genre": "GAME",
  "repo": "jam-entry",
  "what": "Game-jam entry in two hours from a random theme",
  "stack": "Any engine",
  "wow": "Submit to itch.io"
 },
 {
  "day": 178,
  "week": 26,
  "genre": "AGENT",
  "repo": "capstone-ai",
  "what": "Your most ambitious AI app using everything learned",
  "stack": "Your choice",
  "wow": "Eval suite, cost meter and demo video"
 },
 {
  "day": 179,
  "week": 26,
  "genre": "SOCIAL",
  "repo": "launch-kit",
  "what": "Launch page and copy checklist generator",
  "stack": "Static site",
  "wow": "Open Graph images; checklist"
 },
 {
  "day": 180,
  "week": 26,
  "genre": "PROD",
  "repo": "year-in-code",
  "what": "Your 180-day stats from all repos in one page",
  "stack": "Astro + GitHub API",
  "wow": "Interactive timeline; share card"
 }
];

export const P2_MILESTONES: Record<number, string> = {
 "30": "MONTH 1 MILESTONE: Pin your best 6 repos. Create your profile README: 3-line bio, 3 best projects with GIFs, links. Add a GIF to any repo missing one.",
 "60": "MONTH 2 MILESTONE: Record a 60-second reel of your 5 best demos and post it (LinkedIn, X, YouTube Shorts). Give every repo 5+ topics. Ask 3 people to try one repo and send feedback.",
 "90": "MONTH 3 MILESTONE: Upgrade your 3 strongest repos to v1.0.0: tests, CI badge, live demo link, clean README. Post one on dev.to, Reddit or Hacker News.",
 "120": "MONTH 4 MILESTONE: Choose your signature niche (the genre you enjoyed most). Open 10 improvement issues on your best repo in that niche and close 3 today.",
 "150": "MONTH 5 MILESTONE: Open a pull request to someone else’s open-source repo (use goodfirstissue.dev). AI may help; you must understand and defend every line."
};
