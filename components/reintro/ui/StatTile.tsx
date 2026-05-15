import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "good" | "warn" | "bad" | "neutral" | "accent";

const accent: Record<Tone, string> = {
  good: "text-emerald-300",
  warn: "text-amber-300",
  bad: "text-rose-300",
  neutral: "text-ink-primary",
  accent: "text-amber-300",
};

const ringTint: Record<Tone, string> = {
  good: "shadow-[inset_0_0_0_1px_rgba(16,185,129,0.18)]",
  warn: "shadow-[inset_0_0_0_1px_rgba(245,158,11,0.22)]",
  bad: "shadow-[inset_0_0_0_1px_rgba(244,63,94,0.22)]",
  neutral: "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]",
  accent: "shadow-[inset_0_0_0_1px_rgba(245,158,11,0.22)]",
};

export function StatTile({
  label,
  value,
  unit,
  hint,
  tone = "neutral",
  icon,
  trailing,
}: {
  label: string;
  value: ReactNode;
  unit?: string;
  hint?: string;
  tone?: Tone;
  icon?: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "card-surface p-4 flex flex-col gap-2 min-w-0",
        ringTint[tone],
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary truncate">
          {label}
        </div>
        {icon ? <div className="text-ink-muted shrink-0">{icon}</div> : null}
      </div>
      <div className="flex items-baseline gap-1.5 min-w-0">
        <div className={cn("tnum font-display text-3xl leading-none truncate", accent[tone])}>
          {value}
        </div>
        {unit ? (
          <div className="text-ink-tertiary text-xs font-mono uppercase tracking-wider">
            {unit}
          </div>
        ) : null}
        {trailing ? <div className="ml-auto">{trailing}</div> : null}
      </div>
      {hint ? <div className="text-ink-tertiary text-xs">{hint}</div> : null}
    </div>
  );
}
