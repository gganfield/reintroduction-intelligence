import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  elevated?: boolean;
};

export function Card({ children, elevated, className, ...rest }: Props) {
  return (
    <div
      className={cn(
        elevated ? "card-elevated" : "card-surface",
        "p-5",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  eyebrow,
  title,
  action,
  description,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div>
        {eyebrow ? (
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary mb-1.5">
            {eyebrow}
          </div>
        ) : null}
        <div className="text-ink-primary text-base font-semibold">{title}</div>
        {description ? (
          <div className="text-ink-secondary text-sm mt-1">{description}</div>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
