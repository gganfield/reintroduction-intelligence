import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-dashed border-[color:var(--color-border)] bg-white/[0.015] py-10 px-6 text-center flex flex-col items-center gap-3",
        className,
      )}
    >
      {icon ? (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/20">
          {icon}
        </div>
      ) : null}
      <div className="text-ink-primary font-display text-lg">{title}</div>
      {description ? (
        <div className="text-ink-secondary text-sm max-w-sm">{description}</div>
      ) : null}
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}
