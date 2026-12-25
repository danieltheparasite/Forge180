import { NextResponse } from "next/server";
import { buildPrompt, fallbackBrief, type BriefReq } from "@/lib/briefing";

export const runtime = "nodejs";
export const maxDuration = 30;

const hits = new Map<string, { n: number; t: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 3_600_000) { hits.set(ip, { n: 1, t: now }); return false; }
  h.n++;
  return h.n > 60;
}

function models() {
  return Array.from(new Set([process.env.GEMINI_MODEL, "gemini-3.5-flash", "gemini-3.1-flash-lite", "gemini-2.5-flash"].filter(Boolean) as string[]));
}

export async function POST(req: Request) {
  let body: BriefReq;
  try { body = (await req.json()) as BriefReq; } catch { return NextResponse.json({ error: "bad json" }, { status: 400 }); }
  if (!["p1", "p2", "lc"].includes(body.kind) || !Number.isInteger(body.day) || body.day < 1 || body.day > 180)
    return NextResponse.json({ error: "bad request" }, { status: 400 });

  const built = buildPrompt(body);
  if (!built) return NextResponse.json({ error: "unknown task" }, { status: 404 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const key = process.env.GEMINI_API_KEY;
  if (!key || limited(ip)) return NextResponse.json({ text: fallbackBrief(body), source: "fallback", title: built.title });

  for (const model of models()) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 22_000);
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        signal: ctl.signal,
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: built.system }] },
          contents: [{ role: "user", parts: [{ text: built.user }] }],
          generationConfig: { temperature: 0.6, maxOutputTokens: 2048 },
        }),
      });
      clearTimeout(timer);
      if (!r.ok) continue;
      const data = await r.json();
      const text: string = (data?.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? "").join("").trim();
      if (text) return NextResponse.json({ text, source: "gemini", model, title: built.title });
    } catch { /* try next model */ }
  }
  return NextResponse.json({ text: fallbackBrief(body), source: "fallback", title: built.title });
}
