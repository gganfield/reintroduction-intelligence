"use client";

import type { TabId } from "@/lib/types";
import type { NavItem } from "./AppShell";
import { cn } from "@/lib/cn";

type Props = {
  items: NavItem[];
  active: TabId;
  onChange: (id: TabId) => void;
};

export function MobileNav({ items, active, onChange }: Props) {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-white/5 bg-[color:var(--color-canvas-elevated)]/95 backdrop-blur-xl">
      <div className="overflow-x-auto no-scrollbar pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="flex w-max min-w-full justify-around gap-1 px-3">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange(item.id)}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-2 rounded-xl min-w-[60px] transition-all relative",
                  isActive
                    ? "text-amber-300 bg-amber-500/10"
                    : "text-ink-tertiary hover:text-ink-primary",
                )}
              >
                <Icon size={18} strokeWidth={isActive ? 2.4 : 1.8} />
                <span className="text-[9px] font-medium uppercase tracking-[0.14em] whitespace-nowrap">
                  {item.label}
                </span>
                {item.badge !== undefined && Number(item.badge) > 0 ? (
                  <span className="absolute top-1 right-1.5 h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.7)]" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
