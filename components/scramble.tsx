"use client";
import { useRef, type ElementType } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface Props {
  text: string;
  className?: string;
  as?: ElementType;
  delay?: number;
  duration?: number;
  chars?: string;
  onView?: boolean;
}

/** GSAP ScrambleText: characters decode into the final text. */
export function Scramble({ text, className, as: Tag = "span", delay = 0, duration = 1.1, chars = "01#*+<>/{}[]=_", onView = false }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = text; return; }
    const run = () => gsap.to(el, { duration, delay, scrambleText: { text, chars, revealDelay: 0.25, speed: 0.7 } });
    if (onView) ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: run });
    else run();
  }, { dependencies: [text], scope: ref });
  return <Tag ref={ref} className={className}>{text}</Tag>;
}
