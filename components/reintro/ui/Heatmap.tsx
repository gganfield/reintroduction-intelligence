"use client";

import type { DailyBucket } from "@/lib/insights";
import { formatDateLong } from "@/lib/format";

export function Heatmap({ buckets }: { buckets: DailyBucket[] }) {
  // Group into weeks (cols of 7)
  const weeks: DailyBucket[][] = [];
  for (let i = 0; i < buckets.length; i += 7) {
    weeks.push(buckets.slice(i, i + 7));
  }

  return (
    <div className="overflow-x-auto no-scrollbar">
      <div className="flex gap-1.5 min-w-fit">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1.5">
            {week.map((b) => {
              const reactionRatio = b.count > 0 ? b.reactions / b.count : 0;
              const baseColor =
                b.count === 0
                  ? "rgba(255,255,255,0.04)"
                  : b.reactions > 0
                    ? `rgba(244, 63, 94, ${0.3 + 0.5 * reactionRatio})`
                    : `rgba(16, 185, 129, ${0.25 + 0.4 * Math.min(1, b.count / 4)})`;
              return (
                <div
                  key={b.iso}
                  className="group relative h-3.5 w-3.5 rounded-[3px] cursor-default transition-transform hover:scale-110"
                  style={{ background: baseColor }}
                  title={`${formatDateLong(b.iso)} · ${b.count} log${b.count === 1 ? "" : "s"}${b.reactions ? ` · ${b.reactions} reaction${b.reactions === 1 ? "" : "s"}` : ""}`}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
        <span>{buckets.length} days</span>
        <div className="flex items-center gap-2">
          <span>less</span>
          <div className="h-2.5 w-2.5 rounded-sm" style={{ background: "rgba(255,255,255,0.06)" }} />
          <div className="h-2.5 w-2.5 rounded-sm" style={{ background: "rgba(16,185,129,0.35)" }} />
          <div className="h-2.5 w-2.5 rounded-sm" style={{ background: "rgba(16,185,129,0.6)" }} />
          <div className="h-2.5 w-2.5 rounded-sm" style={{ background: "rgba(244,63,94,0.6)" }} />
          <span>more</span>
        </div>
      </div>
    </div>
  );
}
