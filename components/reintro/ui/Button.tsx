import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "outline" | "danger" | "subtle";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
};

const variantClass: Record<Variant, string> = {
  primary:
    "bg-amber-500 hover:bg-amber-400 text-zinc-950 shadow-[0_8px_24px_-12px_rgba(245,158,11,0.6)] hover:shadow-[0_8px_28px_-10px_rgba(245,158,11,0.8)]",
  ghost:
    "bg-white/[0.04] hover:bg-white/[0.08] text-ink-primary border border-transparent",
  outline:
    "bg-transparent hover:bg-white/[0.04] text-ink-primary border border-[color:var(--color-border)]",
  danger:
    "bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30",
  subtle:
    "bg-white/[0.03] hover:bg-white/[0.06] text-ink-secondary border border-white/5",
};

const sizeClass: Record<Size, string> = {
  sm: "h-8 px-3 text-[12px] gap-1.5 rounded-lg",
  md: "h-10 px-4 text-[13px] gap-2 rounded-xl",
  lg: "h-12 px-5 text-sm gap-2 rounded-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  fullWidth,
  children,
  className,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center font-medium transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed select-none",
        variantClass[variant],
        sizeClass[size],
        fullWidth && "w-full",
        className,
      )}
      {...rest}
    >
      {leadingIcon ? (
        <span className="inline-flex">{leadingIcon}</span>
      ) : null}
      {children}
      {trailingIcon ? (
        <span className="inline-flex">{trailingIcon}</span>
      ) : null}
    </button>
  );
}
