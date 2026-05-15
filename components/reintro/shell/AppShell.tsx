"use client";

import type { ReactNode } from "react";
import { CommandPalette } from "./CommandPalette";
import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";
import { TopBar } from "./TopBar";
import type { TabId } from "@/lib/types";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  id: TabId;
  label: string;
  icon: LucideIcon;
  badge?: number | string;
  description?: string;
};

type Props = {
  active: TabId;
  onChange: (id: TabId) => void;
  items: NavItem[];
  totalEntries: number;
  pendingCount: number;
  clearedCount: number;
  flaggedCount: number;
  children: ReactNode;
};

export function AppShell({
  active,
  onChange,
  items,
  totalEntries,
  pendingCount,
  clearedCount,
  flaggedCount,
  children,
}: Props) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar items={items} active={active} onChange={onChange} />
      <div className="flex-1 min-w-0 lg:ml-[252px] flex flex-col">
        <TopBar
          totalEntries={totalEntries}
          pendingCount={pendingCount}
          clearedCount={clearedCount}
          flaggedCount={flaggedCount}
          onJump={onChange}
        />
        <main className="flex-1 px-4 sm:px-6 pb-32 lg:pb-12 pt-4">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
        <footer className="hidden lg:flex items-center justify-between px-6 py-4 border-t border-white/5 text-[10px] uppercase tracking-[0.22em] font-mono text-ink-muted">
          <span>Reintroduction Intelligence v2 · LeadLockr</span>
          <span>No-gallbladder aware · localStorage only · Built for Garrett</span>
        </footer>
      </div>
      <MobileNav items={items} active={active} onChange={onChange} />
      <CommandPalette items={items} onJump={onChange} />
    </div>
  );
}
