/** A ring built from blocks, not a smooth arc. value is 0..1. */
export function ProgressRing({ value, size = 120, stroke = 12, children, segments = 36 }: { value: number; size?: number; stroke?: number; children?: React.ReactNode; segments?: number }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, seg = c / segments, on = Math.round(Math.min(1, Math.max(0, value)) * segments);
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }} role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <svg width={size} height={size} className="-rotate-90" shapeRendering="crispEdges">
        {Array.from({ length: segments }, (_, i) => (
          <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} strokeDasharray={`${seg - 3} ${c - seg + 3}`} strokeDashoffset={-i * seg}
            stroke={i < on ? "hsl(var(--accent))" : "hsl(var(--muted))"} style={i < on ? { filter: "drop-shadow(0 0 3px hsl(var(--accent)/.7))" } : undefined} />
        ))}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}
