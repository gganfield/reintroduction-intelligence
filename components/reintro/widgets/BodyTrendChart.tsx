"use client";

import type { BodyTrendPoint } from "@/lib/insights";

const SERIES: { key: keyof BodyTrendPoint; label: string; color: string }[] = [
  { key: "energy", label: "Energy", color: "#fbbf24" },
  { key: "clarity", label: "Clarity", color: "#a78bfa" },
  { key: "gi", label: "GI", color: "#10b981" },
  { key: "bloating", label: "Belly", color: "#38bdf8" },
];

export function BodyTrendChart({ points }: { points: BodyTrendPoint[] }) {
  const width = 540;
  const height = 160;
  const padding = { top: 12, right: 12, bottom: 22, left: 12 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const stepX = points.length > 1 ? innerW / (points.length - 1) : 0;
  const yFor = (v: number, max: number) =>
    padding.top + innerH - (v / max) * innerH;

  return (
    <div className="w-full overflow-x-auto no-scrollbar">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[480px]">
        <defs>
          {SERIES.map((s) => (
            <linearGradient
              key={s.key}
              id={`grad-${s.key}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={s.color} stopOpacity={0.18} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        {[0, 1, 2, 3, 4].map((tick) => {
          const y = padding.top + innerH - (tick / 4) * innerH;
          return (
            <line
              key={tick}
              x1={padding.left}
              y1={y}
              x2={width - padding.right}
              y2={y}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth={1}
            />
          );
        })}
        {SERIES.map((s) => {
          const max = s.key === "bloating" ? 3 : 4;
          const linePath = points
            .map((p, i) => {
              const x = padding.left + i * stepX;
              const y = yFor((p[s.key] as number) ?? 0, max);
              return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
            })
            .join(" ");
          const fillPath = `${linePath} L ${(padding.left + (points.length - 1) * stepX).toFixed(1)} ${(padding.top + innerH).toFixed(1)} L ${padding.left} ${(padding.top + innerH).toFixed(1)} Z`;
          return (
            <g key={s.key}>
              <path d={fillPath} fill={`url(#grad-${s.key})`} />
              <path
                d={linePath}
                stroke={s.color}
                strokeWidth={1.5}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: `drop-shadow(0 0 4px ${s.color}66)` }}
              />
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap gap-3 justify-center pt-2">
        {SERIES.map((s) => (
          <div key={s.key} className="flex items-center gap-1.5 text-[11px] text-ink-secondary">
            <span
              className="h-1.5 w-3 rounded-full"
              style={{ background: s.color }}
            />
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
}
