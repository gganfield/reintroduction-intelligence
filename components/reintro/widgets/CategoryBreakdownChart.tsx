"use client";

import type { CategoryRollup } from "@/lib/insights";
import { categoryMeta } from "@/lib/categoryMeta";
import { EmptyState } from "../ui/EmptyState";
import { Activity } from "lucide-react";

export function CategoryBreakdownChart({ rows }: { rows: CategoryRollup[] }) {
  if (rows.length === 0) {
    return (
      <EmptyState
        icon={<Activity size={18} />}
        title="No completed categories yet"
        description="Add response data to a logged meal to start populating the breakdown."
      />
    );
  }
  const max = Math.max(1, ...rows.map((r) => r.total));

  return (
    <div className="space-y-3">
      {rows.map((row) => {
        const meta = categoryMeta(row.category);
        const Icon = meta.icon;
        const totalPct = (row.total / max) * 100;
        const clearedPct = row.total ? (row.cleared / row.total) * 100 : 0;
        const flaggedPct = row.total ? (row.flagged / row.total) * 100 : 0;
        const retestPct = row.total ? (row.retest / row.total) * 100 : 0;
        return (
          <div key={row.category} className="group">
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-md shrink-0"
                  style={{
                    background: meta.soft,
                    color: meta.color,
                    boxShadow: `inset 0 0 0 1px ${meta.ring}`,
                  }}
                >
                  <Icon size={12} />
                </span>
                <span className="text-sm text-ink-primary truncate">
                  {row.category}
                </span>
              </div>
              <div className="font-mono text-[11px] text-ink-tertiary shrink-0">
                {row.total} log{row.total === 1 ? "" : "s"} ·{" "}
                {Math.round(row.reactionRate * 100)}% reaction
              </div>
            </div>
            <div
              className="relative h-2.5 rounded-full overflow-hidden bg-white/[0.04]"
              style={{ width: `${totalPct}%`, minWidth: 80 }}
            >
              <div
                className="absolute inset-y-0 left-0 bg-emerald-400/70"
                style={{ width: `${clearedPct}%` }}
              />
              <div
                className="absolute inset-y-0 bg-amber-400/70"
                style={{
                  width: `${retestPct}%`,
                  left: `${clearedPct}%`,
                }}
              />
              <div
                className="absolute inset-y-0 bg-rose-400/70"
                style={{
                  width: `${flaggedPct}%`,
                  left: `${clearedPct + retestPct}%`,
                }}
              />
            </div>
          </div>
        );
      })}
      <div className="pt-2 flex flex-wrap gap-3 text-[11px] text-ink-secondary">
        <Legend color="#34d399" label="Cleared" />
        <Legend color="#fbbf24" label="Retest / Context" />
        <Legend color="#f87171" label="Flagged" />
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
