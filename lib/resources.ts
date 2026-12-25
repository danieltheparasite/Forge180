import type { P1Day, P2Day } from "./types";

export interface Link { label: string; url: string }

const CI = ["introduction", "a-map-of-the-territory", "the-lox-language", "scanning", "representing-code", "parsing-expressions",
  "evaluating-expressions", "statements-and-state", "control-flow", "functions", "resolving-and-binding", "classes", "inheritance",
  "chunks-of-bytecode", "a-virtual-machine", "scanning-on-demand", "compiling-expressions"];

type Rule = [RegExp, (m: RegExpMatchArray) => string];
const R = (u: string): ((m: RegExpMatchArray) => string) => () => u;

const RULES: Rule[] = [
  [/Missing Semester/i, R("https://missing.csail.mit.edu/2026/")],
  [/CS50P Lecture (\d)/i, (m) => `https://cs50.harvard.edu/python/2022/weeks/${m[1]}/`],
  [/CS50P/i, R("https://cs50.harvard.edu/python/")],
  [/CS50 SQL/i, R("https://cs50.harvard.edu/sql/")],
  [/CS50x/i, R("https://cs50.harvard.edu/x/")],
  [/Python Tutorial/i, R("https://docs.python.org/3/tutorial/")],
  [/Beej.*Network/i, R("https://beej.us/guide/bgnet/")],
  [/Beej/i, R("https://beej.us/guide/bgc/")],
  [/6\.006/i, R("https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/")],
  [/Erickson/i, R("https://jeffe.cs.illinois.edu/teaching/algorithms/")],
  [/NeetCode/i, R("https://neetcode.io/roadmap")],
  [/VisuAlgo/i, R("https://visualgo.net/en")],
  [/Mathematics for Computer Science|MCS/i, R("https://courses.csail.mit.edu/6.042/spring18/mcs.pdf")],
  [/Stat 110/i, R("https://projects.iq.harvard.edu/stat110")],
  [/Nand2Tetris/i, R("https://www.nand2tetris.org/")],
  [/15-213|CS:APP|Bomb Lab|Attack Lab|Data Lab/i, R("https://csapp.cs.cmu.edu/3e/labs.html")],
  [/OSTEP/i, R("https://pages.cs.wisc.edu/~remzi/OSTEP/")],
  [/6\.S081|xv6/i, R("https://pdos.csail.mit.edu/6.S081/")],
  [/Kurose/i, R("https://gaia.cs.umass.edu/kurose_ross/")],
  [/15-445/i, R("https://15445.courses.cs.cmu.edu/")],
  [/SQLBolt/i, R("https://sqlbolt.com/")],
  [/Crafting Interpreters.*?ch\. (\d+)/i, (m) => `https://craftinginterpreters.com/${CI[Math.min(+m[1] - 1, CI.length - 1)] ?? ""}.html`],
  [/Crafting Interpreters/i, R("https://craftinginterpreters.com/contents.html")],
  [/MDN.*HTTP|HTTP/i, R("https://developer.mozilla.org/en-US/docs/Web/HTTP")],
  [/MDN/i, R("https://developer.mozilla.org/en-US/docs/Learn_web_development")],
  [/FastAPI|Flask/i, R("https://fastapi.tiangolo.com/tutorial/")],
  [/Google Engineering Practices/i, R("https://google.github.io/eng-practices/")],
  [/pytest|Hypothesis/i, R("https://docs.pytest.org/en/stable/getting-started.html")],
  [/GitHub Actions/i, R("https://docs.github.com/en/actions/quickstart")],
  [/Docker/i, R("https://docs.docker.com/get-started/")],
  [/Threat Modeling|OWASP Top 10/i, R("https://owasp.org/www-project-top-ten/")],
  [/OWASP ASVS/i, R("https://owasp.org/www-project-application-security-verification-standard/")],
  [/OWASP/i, R("https://cheatsheetseries.owasp.org/")],
  [/PortSwigger: SQL/i, R("https://portswigger.net/web-security/sql-injection")],
  [/PortSwigger: Cross-site/i, R("https://portswigger.net/web-security/cross-site-scripting")],
  [/PortSwigger: Access/i, R("https://portswigger.net/web-security/access-control")],
  [/PortSwigger/i, R("https://portswigger.net/web-security")],
  [/OverTheWire/i, R("https://overthewire.org/wargames/bandit/")],
  [/Cryptopals/i, R("https://cryptopals.com/sets/1")],
  [/3Blue1Brown.*Neural/i, R("https://www.3blue1brown.com/topics/neural-networks")],
  [/3Blue1Brown.*Calculus/i, R("https://www.3blue1brown.com/topics/calculus")],
  [/3Blue1Brown/i, R("https://www.3blue1brown.com/topics/linear-algebra")],
  [/18\.06/i, R("https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/")],
  [/mml-book|Machine Learning \(mml/i, R("https://mml-book.com/")],
  [/CS229|Andrew Ng/i, R("https://cs229.stanford.edu/")],
  [/Kaggle/i, R("https://www.kaggle.com/learn")],
  [/Karpathy/i, R("https://karpathy.ai/zero-to-hero.html")],
  [/Google ML Crash/i, R("https://developers.google.com/machine-learning/crash-course")],
  [/PyTorch/i, R("https://pytorch.org/tutorials/")],
  [/Attention Is All|d2l/i, R("https://d2l.ai/")],
  [/CS336/i, R("https://cs336.stanford.edu/")],
  [/Hugging Face PEFT/i, R("https://huggingface.co/docs/peft/index")],
  [/Hugging Face/i, R("https://huggingface.co/learn/llm-course")],
  [/Ollama/i, R("https://ollama.com/")],
  [/6\.5840|MapReduce|Go Tour/i, R("https://pdos.csail.mit.edu/6.824/")],
  [/Raft/i, R("https://raft.github.io/")],
  [/System Design Primer/i, R("https://github.com/donnemartin/system-design-primer")],
  [/Teach Yourself CS/i, R("https://teachyourselfcs.com/")],
  [/goodfirstissue/i, R("https://goodfirstissue.dev/")],
  [/Pramp/i, R("https://www.pramp.com/")],
  [/Render|Cloudflare|GitHub Pages/i, R("https://pages.github.com/")],
  [/design doc/i, R("https://google.github.io/eng-practices/")],
];

export function resolveResource(text: string): Link {
  for (const [re, fn] of RULES) {
    const m = text.match(re);
    if (m) return { label: text, url: fn(m) };
  }
  return { label: text, url: `https://www.google.com/search?q=${encodeURIComponent(text)}` };
}

export function p1Links(day: P1Day): Link {
  return resolveResource(day.resource === "Journal only" ? "Journal only" : day.resource);
}

const STACK_DOCS: [RegExp, string][] = [
  [/three\.js/i, "https://threejs.org/docs/"], [/phaser/i, "https://phaser.io/learn"], [/p5/i, "https://p5js.org/reference/"],
  [/react/i, "https://react.dev/learn"], [/svelte/i, "https://svelte.dev/docs"], [/leaflet/i, "https://leafletjs.com/reference.html"],
  [/d3/i, "https://d3js.org/getting-started"], [/chart\.js/i, "https://www.chartjs.org/docs/"], [/tone\.js/i, "https://tonejs.github.io/"],
  [/webaudio/i, "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API"], [/webgl|glsl|shader/i, "https://webglfundamentals.org/"],
  [/discord/i, "https://discordpy.readthedocs.io/"], [/telegram/i, "https://docs.python-telegram-bot.org/"],
  [/webextension/i, "https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions"], [/fastapi/i, "https://fastapi.tiangolo.com/tutorial/"],
  [/flask/i, "https://flask.palletsprojects.com/"], [/streamlit/i, "https://docs.streamlit.io/"], [/textual/i, "https://textual.textualize.io/"],
  [/pandas/i, "https://pandas.pydata.org/docs/getting_started/index.html"], [/ollama/i, "https://ollama.com/"],
  [/wokwi|esp32|arduino/i, "https://wokwi.com/"], [/godot/i, "https://docs.godotengine.org/"], [/mediapipe/i, "https://ai.google.dev/edge/mediapipe/solutions/guide"],
  [/mcp/i, "https://modelcontextprotocol.io/"], [/rust/i, "https://doc.rust-lang.org/book/"], [/go\b/i, "https://go.dev/tour/"],
  [/astro/i, "https://docs.astro.build/"], [/duckdb/i, "https://duckdb.org/docs/"], [/matter\.js/i, "https://brm.io/matter-js/docs/"],
  [/pillow/i, "https://pillow.readthedocs.io/"], [/typescript/i, "https://www.typescriptlang.org/docs/"], [/python/i, "https://docs.python.org/3/"],
];

export const P2_STEPS = [
  { key: "SPEC", title: "Write SPEC.md", detail: "Goal, user, inputs, outputs, 3 acceptance tests, non-goals." },
  { key: "PLAN", title: "Plan with the agent", detail: "Ask for a plan only. Edit it. Approve it." },
  { key: "BUILD", title: "Build in small steps", detail: "Commit after every working step. Read each diff." },
  { key: "FIX", title: "Break it, then fix it", detail: "Try 5 bad inputs. Fix with AI. Understand each fix." },
  { key: "README", title: "README + demo GIF", detail: "Pitch, GIF, 3-command run, How AI helped, What I learned, Limits." },
  { key: "SHIP", title: "Push and tag v0.1.0", detail: "Description, 5+ topics, MIT licence, GitHub release." },
] as const;

export function p2Links(day: P2Day): Link[] {
  const docs = STACK_DOCS.find(([re]) => re.test(day.stack))?.[1] ?? `https://www.google.com/search?q=${encodeURIComponent(day.stack + " docs")}`;
  const repo = `https://github.com/new?name=${encodeURIComponent(day.repo)}&description=${encodeURIComponent(day.what.slice(0, 120))}`;
  return [
    { label: "Create the GitHub repo", url: repo },
    { label: "Google AI Studio (free planning chat)", url: "https://aistudio.google.com/" },
    { label: `${day.stack.split("+")[0].trim()} docs`, url: docs },
    { label: "GitHub Copilot Free (agent + review)", url: "https://github.com/features/copilot/plans" },
    { label: "Record a demo GIF in your browser", url: "https://gifcap.dev/" },
    { label: "How to publish a GitHub release", url: "https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository" },
  ];
}
