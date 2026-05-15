import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "good" | "warn" | "bad" | "neutral" | "info" | "violet" | "accent";

const toneClass: Record<Tone, string> = {
  good: "bg-[color:var(--color-success-soft)] text-[color:var(--color-success)] ring-1 ring-inset ring-emerald-500/30",
  warn: "bg-[color:var(--color-warning-soft)] text-[color:var(--color-warning)] ring-1 ring-inset ring-amber-500/30",
  bad: "bg-[color:var(--color-danger-soft)] text-[color:var(--color-danger)] ring-1 ring-inset ring-rose-500/30",
  neutral: "bg-white/[0.04] text-ink-secondary ring-1 ring-inset ring-white/10",
  info: "bg-[color:var(--color-info-soft)] text-[color:var(--color-info)] ring-1 ring-inset ring-sky-500/30",
  violet: "bg-[color:var(--color-violet-soft)] text-[color:var(--color-violet)] ring-1 ring-inset ring-violet-500/30",
  accent: "bg-[color:var(--color-accent-soft)] text-[color:var(--color-accent-2)] ring-1 ring-inset ring-amber-500/30",
};

export function Pill({
  tone = "neutral",
  children,
  className,
  icon,
  size = "md",
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-mono uppercase",
        size === "sm"
          ? "px-1.5 py-0.5 text-[9px] tracking-[0.18em]"
          : "px-2.5 py-1 text-[10px] tracking-[0.16em]",
        toneClass[tone],
        className,
      )}
    >
      {icon ? <span className="opacity-80">{icon}</span> : null}
      {children}
    </span>
  );
}

export function Dot({ color, className }: { color: string; className?: string }) {
  return (
    <span
      className={cn("inline-block h-1.5 w-1.5 rounded-full", className)}
      style={{ background: color, boxShadow: `0 0 8px ${color}` }}
    />
  );
}
