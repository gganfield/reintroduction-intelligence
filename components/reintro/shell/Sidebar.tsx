"use client";

import { Sparkle } from "lucide-react";
import type { TabId } from "@/lib/types";
import type { NavItem } from "./AppShell";
import { cn } from "@/lib/cn";

type Props = {
  items: NavItem[];
  active: TabId;
  onChange: (id: TabId) => void;
};

export function Sidebar({ items, active, onChange }: Props) {
  return (
    <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-[252px] flex-col border-r border-white/5 bg-[color:var(--color-canvas-elevated)]/80 backdrop-blur-xl z-30">
      <div className="px-5 pt-6 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-zinc-950 shadow-[0_8px_24px_-12px_rgba(245,158,11,0.6)]">
            <Sparkle size={17} strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="font-display text-[15px] text-ink-primary">
              Reintro
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-tertiary">
              Intelligence v2
            </div>
          </div>
        </div>
      </div>
      <div className="divider" />
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto no-scrollbar">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={cn(
                "group flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-left transition-all relative",
                isActive
                  ? "bg-amber-500/10 text-amber-200 ring-1 ring-amber-500/25 shadow-[inset_0_0_0_1px_rgba(245,158,11,0.05)]"
                  : "text-ink-secondary hover:bg-white/[0.04] hover:text-ink-primary",
              )}
            >
              <span
                className={cn(
                  "absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full transition-all",
                  isActive ? "bg-amber-500" : "bg-transparent",
                )}
              />
              <Icon size={16} className={isActive ? "text-amber-300" : ""} />
              <span className="text-[13px] font-medium">{item.label}</span>
              {item.badge !== undefined ? (
                <span
                  className={cn(
                    "ml-auto rounded-full px-1.5 py-px text-[10px] font-mono",
                    isActive
                      ? "bg-amber-500/20 text-amber-200"
                      : "bg-white/[0.06] text-ink-tertiary",
                  )}
                >
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
      <div className="px-5 py-4 border-t border-white/5">
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
          <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-tertiary mb-1">
            Press <kbd className="rounded bg-white/10 px-1 py-0.5 text-amber-200">⌘K</kbd>
          </div>
          <div className="text-[12px] text-ink-secondary leading-snug">
            Jump anywhere — log a meal, search history, open insights.
          </div>
        </div>
      </div>
    </aside>
  );
}
