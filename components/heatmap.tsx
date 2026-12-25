"use client";
import { localDate } from "@/lib/game";

/** Activity as a field of voxel blocks. Brighter block, more tasks that day. */
export function Heatmap({ heat, weeks = 26 }: { heat: Record<string, number>; weeks?: number }) {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - ((today.getDay() + 6) % 7) - (weeks - 1) * 7);
  const cols: { date: string; n: number; future: boolean }[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) {
      const x = new Date(start); x.setDate(start.getDate() + w * 7 + d);
      const ds = localDate(x);
      col.push({ date: ds, n: heat[ds] ?? 0, future: x > today });
    }
    cols.push(col);
  }
  const shade = (n: number) => (n === 0 ? "bg-muted" : n < 3 ? "bg-accent/35" : n < 6 ? "bg-accent/70" : "bg-accent");
  return (
    <div className="no-scrollbar overflow-x-auto">
      <div className="flex gap-[3px]">
        {cols.map((c, i) => (
          <div key={i} className="flex flex-col gap-[3px]">
            {c.map((d) => (
              <div key={d.date} title={`${d.date}: ${d.n} task${d.n === 1 ? "" : "s"}`}
                className={`h-3.5 w-3.5 ${d.future ? "opacity-0" : shade(d.n)} ${d.n >= 6 ? "shadow-[0_0_8px_hsl(var(--accent)/.8)]" : ""}`}
                style={{ boxShadow: d.future ? undefined : "inset 1px 1px 0 rgba(255,255,255,.22), inset -1px -1px 0 rgba(0,0,0,.35)" }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
