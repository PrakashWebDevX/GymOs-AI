export function ProgressBar({ value, max = 100, color = 'var(--gym-accent)', height = 6, label, showPercent }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-[10px] text-[var(--gym-muted)]">{label}</span>}
          {showPercent && <span className="text-[10px] text-[var(--gym-muted)]">{pct}%</span>}
        </div>
      )}
      <div className="w-full bg-[var(--gym-border)] rounded-full overflow-hidden" style={{ height }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}

export function ScoreRing({ score, size = 80, strokeWidth = 8 }) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle className="progress-ring-track" cx={size/2} cy={size/2} r={r} strokeWidth={strokeWidth} />
        <circle
          className="progress-ring-fill"
          cx={size/2} cy={size/2} r={r}
          strokeWidth={strokeWidth}
          stroke="var(--gym-accent)"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-syne text-lg font-bold text-[var(--gym-accent)]">{score}</span>
        <span className="text-[9px] text-[var(--gym-muted)]">/100</span>
      </div>
    </div>
  );
}
