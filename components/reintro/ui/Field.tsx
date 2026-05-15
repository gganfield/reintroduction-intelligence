import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Field({
  label,
  hint,
  required,
  children,
  className,
}: {
  label: string;
  hint?: ReactNode;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary flex items-center gap-2">
        {label}
        {required ? <span className="text-amber-500/80">·</span> : null}
        {hint ? (
          <span className="text-ink-muted normal-case tracking-normal text-[11px] font-sans">
            {hint}
          </span>
        ) : null}
      </label>
      {children}
    </div>
  );
}

export function Select({
  value,
  onChange,
  options,
  includeAll,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  includeAll?: string;
}) {
  const all = includeAll ? [`All ${includeAll}`, ...options] : options;
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {all.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}

export function PillToggle({
  value,
  options,
  onChange,
  size = "md",
}: {
  value: string;
  options: string[];
  onChange: (v: string) => void;
  size?: "sm" | "md";
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap gap-1.5 rounded-xl bg-white/[0.03] p-1 border border-[color:var(--color-border)]/70",
        size === "sm" ? "text-[11px]" : "text-[12px]",
      )}
    >
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={cn(
              "rounded-lg transition-all duration-150 whitespace-nowrap font-medium",
              size === "sm" ? "px-2 py-1" : "px-2.5 py-1.5",
              active
                ? "bg-amber-500/15 text-amber-300 ring-1 ring-inset ring-amber-500/40 shadow-[0_0_0_1px_rgba(245,158,11,0.2)]"
                : "text-ink-secondary hover:text-ink-primary hover:bg-white/[0.05]",
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
