"use client";

import Link from "next/link";
import { useLayoutEffect, useMemo, useRef } from "react";
import { PixelIcon } from "@/components/pixel";
import { MacOrbit } from "@/components/forge-scene/mac-orbit";
import { DEFAULT_LABELS, ringCards, type Label } from "@/components/forge-scene/deck";
import type { SpriteName } from "@/lib/sprites";
import { SITE } from "@/lib/config";

/*
 * Orbit hero. A Macintosh-style computer on a plinth, rendered in real time (components/forge-scene),
 * with the deck of cards circling it: in front they pass below the plinth, behind they go round the back.
 * The headline, buttons, side cards and corner notes are ordinary HTML on a 1440px stage.
 * No photographs and no external images: every asset is drawn or built in code.
 */

const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(981px * var(--oh-s,1));overflow:hidden;background:hsl(var(--background))}
.oh::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 46% at 50% 76%,hsl(var(--accent)/.17),transparent 70%),radial-gradient(40% 30% at 50% 0,hsl(var(--accent)/.07),transparent 80%);pointer-events:none}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:981px;transform:translateX(var(--oh-x,0px)) scale(var(--oh-s,1));transform-origin:0 0;font-family:"JetBrains Mono Variable",monospace;color:hsl(var(--foreground));line-height:normal;text-align:left;font-weight:400}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}
.oh .floor{left:-720px;top:808px;width:2880px;height:520px;transform:perspective(640px) rotateX(68deg);transform-origin:50% 0;background-image:linear-gradient(hsl(var(--accent)/.35) 1px,transparent 1px),linear-gradient(90deg,hsl(var(--accent)/.35) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%);pointer-events:none;animation:oh-floor 3.2s linear infinite}
@keyframes oh-floor{to{background-position:0 64px}}
.oh .stars i{position:absolute;width:4px;height:4px;background:hsl(var(--accent));animation:oh-tw 3s steps(2) infinite}
@keyframes oh-tw{50%{opacity:.15}}
.oh .logo{left:64px;top:26px;display:flex;align-items:center;gap:10px;font:700 26px/1 "Pixelify Sans Variable",monospace;letter-spacing:.02em;text-shadow:0 0 14px hsl(var(--accent)/.5)}
.oh .logo sup{font:700 9px "Silkscreen";color:hsl(var(--accent));margin-left:2px;vertical-align:top}
.oh .menu{left:50%;top:22px;translate:-50% 0;display:flex;gap:4px;padding:4px}
.oh .menu a{height:30px;padding:0 16px;display:flex;align-items:center;gap:7px;font:500 15px "Pixelify Sans Variable",monospace;color:hsl(var(--muted-foreground))}
.oh .menu a:hover,.oh .menu a.on{color:hsl(var(--accent));background:hsl(var(--muted))}
.oh .tr{right:64px;top:22px;display:flex;gap:8px}
.oh .tr a{height:38px;padding:0 16px;display:flex;align-items:center;gap:8px;font:500 15px "Pixelify Sans Variable",monospace}
.oh .h1{left:0;right:0;top:86px;text-align:center;font-family:"Pixelify Sans Variable",monospace}
.oh .h1 span{display:block;font-weight:700;font-size:112px;line-height:104px;letter-spacing:-.01em}
.oh .h1 .l1{color:hsl(var(--foreground));text-shadow:4px 4px 0 hsl(var(--accent)/.28)}
.oh .h1 .l2{color:hsl(var(--accent));text-shadow:0 0 28px hsl(var(--accent)/.6),4px 4px 0 hsl(var(--deep))}
.oh .h1 .l2::after{content:"";display:inline-block;width:.42em;height:.12em;margin-left:.12em;background:currentColor;animation:blink 1s steps(1) infinite}
.oh .sub{left:0;right:0;top:310px;text-align:center;font-size:15.5px;line-height:23px;color:hsl(var(--muted-foreground))}
.oh .btn{top:388px;height:50px;padding:0 26px;display:flex;align-items:center;justify-content:center;gap:10px;font:600 19px "Pixelify Sans Variable",monospace;cursor:pointer;white-space:nowrap}
.oh .go{left:50%;margin-left:-250px;background:hsl(var(--accent))!important;color:hsl(var(--accent-foreground))!important;box-shadow:0 0 0 1px hsl(var(--accent)/.7),0 0 34px -4px hsl(var(--accent)/.8)!important}
.oh .watch{left:50%;margin-left:-20px}
.oh .scene{left:0;top:410px;width:1440px;height:571px}
.oh .lines{left:0;top:0;width:1440px;height:981px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:hsl(var(--accent)/.4);stroke-width:2;stroke-dasharray:4 4}
.oh .lines .pulse{stroke:hsl(var(--accent));stroke-width:3;stroke-dasharray:14 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both;filter:drop-shadow(0 0 4px hsl(var(--accent)))}
.oh .lines .pulse.r{animation-delay:4.4s}
.oh .card{position:absolute;padding:3px}
.oh .cardL{left:64px;top:206px;width:252px;height:186px;transform:rotate(-4deg)}
.oh .cardR{left:1124px;top:292px;width:252px;height:186px;transform:rotate(4deg)}
.oh .card .float{position:absolute;inset:0;display:flex;flex-direction:column;background:hsl(var(--card));box-shadow:inset 1px 1px hsl(var(--hi)),inset -1px -1px hsl(var(--deep)),0 0 0 1px hsl(var(--accent)/.35),0 24px 40px -22px #000}
.oh .card .tt{height:22px;display:flex;align-items:center;gap:6px;padding:0 6px;background:linear-gradient(90deg,hsl(var(--t1)),hsl(var(--t2)));font:700 9px "Silkscreen",monospace;color:hsl(var(--accent));letter-spacing:.1em;text-transform:uppercase}
.oh .card .bd{flex:1;padding:12px 14px;display:flex;flex-direction:column}
.oh .card h4{font:600 21px/1.05 "Pixelify Sans Variable",monospace;color:hsl(var(--foreground))}
.oh .card p{margin-top:8px;font:400 11.5px/1.4 "JetBrains Mono Variable",monospace;color:hsl(var(--muted-foreground))}
.oh .list{margin-top:14px;display:flex;flex-direction:column;gap:7px}
.oh .q{display:grid;grid-template-columns:12px 1fr auto;align-items:center;column-gap:9px;font:500 11.5px/16px "JetBrains Mono Variable",monospace;color:hsl(var(--foreground))}
.oh .q b{font-weight:700;font-size:11px;color:hsl(var(--accent));text-align:right}
.oh .q i{width:12px;height:12px;background:hsl(var(--field));box-shadow:inset 1px 1px hsl(var(--lo)),inset -1px -1px hsl(var(--hi));position:relative}
.oh .q i::after{content:"";position:absolute;left:3px;top:0;width:4px;height:8px;border:solid hsl(var(--accent));border-width:0 2px 2px 0;transform:rotate(40deg);opacity:0;animation:oh-ck 6s steps(1) infinite}
.oh .q:nth-child(2) i::after{animation-delay:1.5s}.oh .q:nth-child(3) i::after{animation-delay:3s}
@keyframes oh-ck{0%,100%{opacity:0}20%,80%{opacity:1}}
.oh .row{display:grid;grid-template-columns:12px 16px 1fr auto;align-items:center;column-gap:8px;font:500 11.5px/16px "JetBrains Mono Variable",monospace}
.oh .row b{font-weight:700;text-align:right;font-variant-numeric:tabular-nums}
.oh .badge{left:1264px;top:150px;width:96px;height:96px}
.oh .badge .orb{width:96px;height:96px;animation:oh-spin 24s linear infinite;transform:none}
.oh .badge text{font-family:"Silkscreen",monospace;font-size:8.4px;font-weight:700;letter-spacing:.2em;fill:hsl(var(--accent))}
.oh .badge .gem{position:absolute;left:32px;top:32px}
.oh .tl-line{left:64px;top:826px;width:30px;height:3px;background:hsl(var(--accent))}
.oh .trusted{left:64px;top:842px;font:400 13.5px/1.5 "JetBrains Mono Variable",monospace;color:hsl(var(--muted-foreground))}
.oh .trusted b{display:block;font:600 20px "Pixelify Sans Variable",monospace;color:hsl(var(--foreground));margin-bottom:2px}
.oh .avs{left:64px;top:910px;display:flex;gap:6px}
.oh .avs .slot{width:44px;height:44px}
.oh .br-star{left:1262px;top:848px}
.oh .br-line{left:1224px;top:896px;width:30px;height:3px;background:hsl(var(--accent))}
.oh .calm{left:1268px;top:888px;font:500 15px/1.35 "Pixelify Sans Variable",monospace;color:hsl(var(--muted-foreground))}
@keyframes oh-rise{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}
@keyframes oh-drop{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-12deg) translate(-30px,20px) scale(.86)}to{opacity:1;transform:rotate(-4deg)}}
@keyframes oh-popR{from{opacity:0;transform:rotate(12deg) translate(30px,20px) scale(.86)}to{opacity:1;transform:rotate(4deg)}}
@keyframes oh-floatA{0%,100%{translate:0 0}50%{translate:0 -9px}}
@keyframes oh-floatB{0%,100%{translate:0 0}50%{translate:0 -8px}}
@keyframes oh-pulse{0%{stroke-dashoffset:14;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
.oh .in-nav{animation:oh-drop .8s cubic-bezier(.2,.8,.2,1) .1s both}
.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .25s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .42s both}
.oh .sub{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .go{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .78s both}
.oh .watch{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .86s both}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.2s both}
.oh .cardL .float{animation:oh-floatA 6s steps(12) 2.2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s steps(12) 2.6s infinite}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) 1s both}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}
.oh.still *,.oh.still *::before,.oh.still *::after{animation:none!important}
.oh.still .lines .pulse{display:none}
`;

const Lines = ({ text }: { text: string }) => (<>{text.split("\n").map((l, i) => (<span key={i}>{i > 0 && <br />}{l}</span>))}</>);

export interface OrbitHeroProps {
  brand?: string;
  titleLine1?: string;
  titleLine2?: string;
  /** Use "\n" for a line break. */
  subtitle?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  navItems?: { label: string; href: string; icon: SpriteName }[];
  navActive?: number;
  /** Top-right buttons. */
  actions?: { label: string; href: string; icon: SpriteName; external?: boolean }[];
  ringLabels?: Label[];
  badgeText?: string;
  cardLeft?: { title: string; body: string };
  cardRight?: { title: string; body: string };
  openText?: { title: string; body: string };
  calmText?: string;
  /** Seconds for one full turn of the panel ring. */
  ringSeconds?: number;
  className?: string;
}

export function OrbitHero({
  brand = "FORGE180",
  titleLine1 = "A better engineer",
  titleLine2 = "in 180 days.",
  subtitle = "An open-source engineering course played like a game: daily missions,\nexact LeetCode problems, AI briefings, relics, fantasy titles and a squad.",
  primaryCta = "Begin Day 1",
  primaryHref = "/app",
  secondaryCta = "Browse the syllabus",
  secondaryHref = "/syllabus",
  navItems = [{ label: "Syllabus", href: "/syllabus", icon: "book" }, { label: "Loop", href: "#loop", icon: "term" }, { label: "Relics", href: "#rewards", icon: "chest" }, { label: "Studio", href: "/studio", icon: "pencil" }],
  navActive = -1,
  actions = [{ label: "Source", href: SITE.repo, icon: "cube", external: true }, { label: "Sign in", href: "/login", icon: "key" }],
  ringLabels = DEFAULT_LABELS,
  badgeText = "180 DAYS • ONE REPO A DAY • BUILD —",
  cardLeft = { title: "Turn plans into\nprogress.", body: "" },
  cardRight = { title: "Build with your\nsquad.", body: "" },
  openText = { title: "Open source", body: "MIT licensed. Fork it,\nship it, make it yours." },
  calmText = "Less scrolling.\nMore shipping.",
  ringSeconds = 46,
  className,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const cards = useMemo(() => ringCards(ringLabels), [ringLabels]);

  // Scale the 1440px stage to the section's width, but no taller than the window,
  // so the front of the orbit stays on screen. Very short windows stop shrinking at 75%.
  useLayoutEffect(() => {
    const el = root.current!;
    const fit = () => {
      const w = el.clientWidth;
      if (!w) return;
      const s = Math.min(w / 1440, Math.max(window.innerHeight / 981, 0.75));
      el.style.setProperty("--oh-s", String(s));
      el.style.setProperty("--oh-x", `${(w - 1440 * s) / 2}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => { ro.disconnect(); window.removeEventListener("resize", fit); };
  }, []);

  useLayoutEffect(() => {
    if (navigator.webdriver || /[?&]still/.test(location.search) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) root.current!.classList.add("still");
  }, []);

  const quests: [string, string][] = [["Clear a mission", "+20"], ["Solve one problem", "+30"], ["Write your log", "+10"]];
  const board: [SpriteName, string, string][] = [["flame", "ada_bot", "3120"], ["flame", "you", "2840"], ["flame", "linus_clone", "2210"]];

  return (
    <section ref={root} className={"oh dark" + (className ? " " + className : "")}>
      <style>{CSS}</style>
      <div className="oh-stage">
        <div className="abs floor" aria-hidden />
        <div className="abs stars" aria-hidden>
          {[[180, 120], [330, 190], [1090, 130], [1260, 330], [60, 420], [1380, 560], [220, 640], [1170, 700], [640, 60]].map(([x, y], i) => <i key={i} style={{ left: x, top: y, animationDelay: `${i * 0.37}s` }} />)}
        </div>

        {/* drawn before the canvas, so cards and computer pass over these lines */}
        <svg className="abs lines" viewBox="0 0 1440 981" aria-hidden>
          <path d="M190 398C190 520 228 604 332 642" />
          <path d="M1250 484C1250 560 1204 614 1108 642" />
          <path className="pulse" d="M190 398C190 520 228 604 332 642" />
          <path className="pulse r" d="M1250 484C1250 560 1204 614 1108 642" />
        </svg>

        <MacOrbit className="abs scene" cards={cards} ringSeconds={ringSeconds} />

        <Link href="/" className="abs logo in-nav"><PixelIcon name="cube" size={32} play="always" fps={2} />{brand}<sup>V1</sup></Link>
        <nav className="abs menu bevel in-nav">
          {navItems.slice(0, 4).map((n, i) => (<Link key={n.label} href={n.href} className={"group " + (i === navActive ? "on" : "")}><PixelIcon name={n.icon} size={16} play="hover" />{n.label}</Link>))}
        </nav>
        <div className="abs tr in-nav">
          {actions.map((a) => (a.external
            ? <a key={a.label} href={a.href} target="_blank" rel="noreferrer" className="group bevel press"><PixelIcon name={a.icon} size={20} play="hover" />{a.label}</a>
            : <Link key={a.label} href={a.href} className="group bevel press"><PixelIcon name={a.icon} size={20} play="hover" />{a.label}</Link>))}
        </div>

        <h1 className="abs h1"><span className="l1">{titleLine1}</span><span className="l2">{titleLine2}</span></h1>
        <p className="abs sub"><Lines text={subtitle} /></p>
        <Link href={primaryHref} className="group abs btn go bevel press">{primaryCta}<span className="font-bold transition-transform group-hover:translate-x-1">▸</span></Link>
        <Link href={secondaryHref} className="group abs btn watch bevel press"><PixelIcon name="book" size={24} play="hover" />{secondaryCta}</Link>


        <div className="card cardL"><div className="float">
          <div className="tt"><PixelIcon name="term" size={14} play="always" fps={2} />daily_quest.exe</div>
          <div className="bd">
            <h4><Lines text={cardLeft.title} /></h4>
            <div className="list">{quests.map(([q, xp]) => <div className="q" key={q}><i />{q}<b>{xp}</b></div>)}</div>
          </div>
        </div></div>
        <div className="card cardR"><div className="float">
          <div className="tt"><PixelIcon name="radar" size={14} play="always" fps={8} />squad.log<span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4 }}><i className="rec-dot" style={{ width: 6, height: 6 }} />LIVE</span></div>
          <div className="bd">
            <h4><Lines text={cardRight.title} /></h4>
            <div className="list">{board.map(([s, n, x], i) => <div className="row" key={n}><span className="font-bold">{i + 1}</span><PixelIcon name={s} size={16} play="always" fps={5} />{n}<b>{x}</b></div>)}</div>
          </div>
        </div></div>

        <div className="abs badge">
          <svg className="orb" viewBox="0 0 96 96" aria-hidden><defs><path id="oh-circ" d="M48 48m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0" /></defs>
            <text><textPath href="#oh-circ" startOffset="0" textLength="232">{badgeText}</textPath></text></svg>
          <span className="gem"><PixelIcon name="gem" size={32} play="always" fps={3} fx="float" /></span>
        </div>

        <span className="abs tl-line corner" />
        <p className="abs trusted corner"><b>{openText.title}</b><Lines text={openText.body} /></p>
        <div className="abs avs corner">{(["chip", "robot", "cd", "floppy", "key"] as SpriteName[]).map((s) => <div key={s} className="slot group grid place-items-center"><PixelIcon name={s} size={32} play="hover" fx="hop" /></div>)}</div>

        <span className="abs br-star corner"><PixelIcon name="star" size={32} play="always" fps={4} /></span>
        <span className="abs br-line corner" />
        <p className="abs calm corner"><Lines text={calmText} /></p>
      </div>
    </section>
  );
}

export default OrbitHero;
