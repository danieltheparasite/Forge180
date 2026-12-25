import { P1_DAYS, P1_WEEKS } from "@/lib/data/path1";
import { P2_DAYS, P2_WEEKS } from "@/lib/data/path2";
import { lcFor } from "@/lib/game";
import { P2_STEPS } from "@/lib/resources";
import type { BriefKind } from "@/lib/types";

export interface BriefReq { kind: BriefKind; day: number; index?: number; problemId?: number; streak?: number; level?: number }

const SYSTEM = `You are the coach inside Forge180, a 180-day computer science program for students in the age of AI.
Write a short, concrete briefing a learner reads right before starting a task. Plain markdown only. No emojis. No filler, no greetings, no praise.
Use exactly the section headings requested, as "## Heading". Use "-" bullets. Keep the whole answer under 230 words.
Never invent URLs. Never give full solutions to practice problems.`;

export function buildPrompt(req: BriefReq): { system: string; user: string; title: string } | null {
  const who = req.streak || req.level ? `Learner: level ${req.level ?? 1}, current streak ${req.streak ?? 0} days.\n` : "";
  if (req.kind === "p1") {
    const d = P1_DAYS[req.day - 1]; if (!d) return null;
    const w = P1_WEEKS[d.week - 1];
    const t = d.tasks[req.index ?? 0]; if (!t) return null;
    return {
      title: t, system: SYSTEM,
      user: `${who}Program: Path 1 (Foundations, no AI allowed for code).
Week ${w.n}: ${w.title}. Weekly goal: ${w.goal}
Day ${d.day}: ${d.title}.
Today's resource: ${d.resource}.
All tasks today: ${d.tasks.join(" | ")}.
Day output: ${d.output}.
THE TASK TO BRIEF: "${t}"

Sections: "## Goal" (1-2 sentences: what exactly to produce and why it matters), "## Plan" (3-5 time-boxed bullets, total about 15-25 minutes of the 2-hour day), "## Watch out" (2 common mistakes), "## Done when" (2 checkable bullets), "## Stretch" (1 optional harder variation).`,
    };
  }
  if (req.kind === "p2") {
    const d = P2_DAYS[req.day - 1]; if (!d) return null;
    const w = P2_WEEKS[d.week - 1];
    const s = P2_STEPS[req.index ?? 0]; if (!s) return null;
    const wantsPrompt = s.key === "SPEC" || s.key === "PLAN" || s.key === "BUILD";
    return {
      title: `${s.key}: ${d.repo}`, system: SYSTEM,
      user: `${who}Program: Path 2 (AI-assisted builder, one new GitHub repo per day).
Week ${w.n} AI technique: ${w.title}. Rule: ${w.goal}
Day ${d.day} project: ${d.repo} (${d.genre}). Build: ${d.what}. Stack: ${d.stack}. Wow feature: ${d.wow}.
THE STEP TO BRIEF: ${s.key} - ${s.title}. ${s.detail}

Sections: "## Goal" (1-2 sentences), "## Do this" (3-5 bullets, concrete and time-boxed within a 2-hour day), "## Watch out" (2 bullets specific to this project and stack), "## Done when" (2 checkable bullets)${wantsPrompt ? ', "## Agent prompt" (one ready-to-paste prompt for an AI coding agent, inside a single fenced code block, under 90 words, naming the stack and the wow feature)' : ""}.`,
    };
  }
  const p = lcFor(req.day).find((x) => x.id === req.problemId); if (!p) return null;
  const diff = p.diff === "E" ? "Easy" : p.diff === "M" ? "Medium" : "Hard";
  return {
    title: `LC ${p.id}. ${p.title}`, system: SYSTEM,
    user: `${who}LeetCode ${p.id}. ${p.title} (${diff})${p.revisit ? ". This is a REVISIT: the learner solved it before and must solve it again from scratch in 15 minutes." : ""}
Curriculum context: day ${req.day} of 180, week topic "${P1_DAYS[req.day - 1]?.title ?? ""}".

Sections: "## Pattern" (name the technique in one line), "## Target" (time and space complexity to aim for), "## Edge cases" (3 bullets), "## Hint ladder" (exactly three lines starting "Hint 1:", "Hint 2:", "Hint 3:"; each reveals more; Hint 3 must still not contain code), "## Done when" (2 bullets: passes all tests, and you can explain the complexity out loud).
Do NOT give code or a full solution.`,
  };
}

export function fallbackBrief(req: BriefReq): string {
  const note = "\n\n_Offline briefing. Add GEMINI_API_KEY on Vercel for personalised AI briefings._";
  if (req.kind === "p1") {
    const d = P1_DAYS[req.day - 1]; const t = d?.tasks[req.index ?? 0];
    if (!d || !t) return "No briefing available.";
    return `## Goal\n${t}. This is part of "${d.title}".\n\n## Plan\n- 0-5 min: open the resource and skim only the named section: ${d.resource}.\n- 5-20 min: do the task from a blank file. No AI, no copying.\n- 20-25 min: run it, break it with one odd input, fix it.\n\n## Watch out\n- Reading without typing. Type every line yourself.\n- Skipping the edge case that scares you.\n\n## Done when\n- It runs and you tested a bad input.\n- You can explain it in two sentences.\n\n## Stretch\nRebuild it tomorrow from memory.${note}`;
  }
  if (req.kind === "p2") {
    const d = P2_DAYS[req.day - 1]; const s = P2_STEPS[req.index ?? 0];
    if (!d || !s) return "No briefing available.";
    const extra = ["SPEC", "PLAN", "BUILD"].includes(s.key)
      ? `\n\n## Agent prompt\n\`\`\`\nBuild "${d.repo}": ${d.what}. Stack: ${d.stack}. Wow feature: ${d.wow}. First propose a plan with small steps and acceptance tests. Wait for my approval before writing code.\n\`\`\``
      : "";
    return `## Goal\n${s.title} for ${d.repo}.\n\n## Do this\n- ${s.detail}\n- Keep it inside the 2-hour box. Cut features, not quality.\n- Commit when something works.\n\n## Watch out\n- Accepting code you cannot explain.\n- Forgetting a bad-input test for ${d.stack.split("+")[0].trim()}.\n\n## Done when\n- The ${s.key} step is finished and committed.\n- A stranger could follow what you wrote.${extra}${note}`;
  }
  const p = lcFor(req.day).find((x) => x.id === req.problemId);
  if (!p) return "No briefing available.";
  return `## Pattern\nStart by naming the data structure that makes lookups or scans cheaper.\n\n## Target\nBeat the brute force. Aim for O(n) or O(n log n) if you can.\n\n## Edge cases\n- Empty or single-element input.\n- Duplicates and negative values.\n- Very large input.\n\n## Hint ladder\nHint 1: Write the brute-force version first and count its cost.\nHint 2: Which repeated work can you store and reuse?\nHint 3: Think about what one extra pass or one extra map would let you skip.\n\n## Done when\n- All tests pass.\n- You can explain the complexity out loud.${note}`;
}

export function titleFor(req: BriefReq) { return buildPrompt(req)?.title ?? "Briefing"; }
