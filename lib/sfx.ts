let ctx: AudioContext | null = null;
let enabled = true;
export function setSfx(on: boolean) { enabled = on; }

function tone(freq: number, start: number, dur: number, type: OscillatorType = "sine", vol = 0.06) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, ctx.currentTime + start);
  g.gain.linearRampToValueAtTime(vol, ctx.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur);
  o.connect(g).connect(ctx.destination);
  o.start(ctx.currentTime + start);
  o.stop(ctx.currentTime + start + dur + 0.02);
}

export function sfx(kind: "check" | "uncheck" | "clear" | "chest" | "level" | "tick") {
  if (!enabled || typeof window === "undefined") return;
  try {
    ctx = ctx ?? new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    if (ctx.state === "suspended") void ctx.resume();
    if (kind === "check") { tone(660, 0, 0.12, "triangle"); tone(990, 0.07, 0.16, "triangle"); }
    else if (kind === "uncheck") tone(280, 0, 0.12, "sine");
    else if (kind === "tick") tone(1200, 0, 0.03, "square", 0.02);
    else if (kind === "clear") [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.09, 0.22, "triangle"));
    else if (kind === "chest") [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.07, 0.3, "sawtooth", 0.035));
    else if (kind === "level") [440, 554, 659, 880].forEach((f, i) => tone(f, i * 0.11, 0.28, "square", 0.04));
  } catch { /* audio blocked */ }
  if (kind === "check" || kind === "clear" || kind === "chest") try { navigator.vibrate?.(kind === "check" ? 12 : [20, 40, 20]); } catch { /* noop */ }
}
