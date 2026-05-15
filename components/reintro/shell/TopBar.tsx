"use client";

import { Command, Sparkle } from "lucide-react";
import type { TabId } from "@/lib/types";
import { cn } from "@/lib/cn";

type Props = {
  totalEntries: number;
  pendingCount: number;
  clearedCount: number;
  flaggedCount: number;
  onJump: (id: TabId) => void;
};

export function TopBar({
  totalEntries,
  pendingCount,
  clearedCount,
  flaggedCount,
  onJump,
}: Props) {
  const trigger = () => {
    const evt = new KeyboardEvent("keydown", { key: "k", metaKey: true });
    window.dispatchEvent(evt);
  };

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/5 bg-[color:var(--color-canvas)]/85 backdrop-blur-xl px-4 sm:px-6 py-3">
      <div className="flex lg:hidden items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-zinc-950">
          <Sparkle size={15} strokeWidth={2.5} />
        </div>
        <div className="leading-tight">
          <div className="font-display text-[14px] text-ink-primary">
            Reintro
          </div>
          <div className="font-mono text-[8px] uppercase tracking-[0.22em] text-ink-tertiary">
            Intelligence
          </div>
        </div>
      </div>
      <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-ink-tertiary">
        <Stat label="Total" value={totalEntries} />
        <span className="text-ink-muted">·</span>
        <Stat label="Pending" value={pendingCount} highlight={pendingCount > 0} />
        <span className="text-ink-muted">·</span>
        <Stat label="Cleared" value={clearedCount} tone="good" />
        <span className="text-ink-muted">·</span>
        <Stat label="Flagged" value={flaggedCount} tone="bad" />
      </div>
      <button
        type="button"
        onClick={trigger}
        className="ml-auto flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-1.5 text-[12px] text-ink-secondary hover:text-ink-primary hover:bg-white/[0.06] transition-all"
        aria-label="Open command palette"
      >
        <Command size={13} />
        <span className="hidden sm:inline">Jump anywhere</span>
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-mono text-amber-200 ml-1">
          ⌘K
        </span>
      </button>
    </header>
  );
}

function Stat({
  label,
  value,
  tone,
  highlight,
}: {
  label: string;
  value: number;
  tone?: "good" | "bad";
  highlight?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={cn(
          "tnum font-medium",
          tone === "good" && "text-emerald-300",
          tone === "bad" && "text-rose-300",
          highlight && !tone && "text-amber-300",
          !tone && !highlight && "text-ink-secondary",
        )}
      >
        {value}
      </span>
      <span>{label}</span>
    </span>
  );
}
