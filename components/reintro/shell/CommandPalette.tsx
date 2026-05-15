"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import type { TabId } from "@/lib/types";
import type { NavItem } from "./AppShell";
import { cn } from "@/lib/cn";

type Props = {
  items: NavItem[];
  onJump: (id: TabId) => void;
};

export function CommandPalette({ items, onJump }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const openPalette = useCallback(() => {
    setQuery("");
    setCursor(0);
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) setOpen(false);
        else openPalette();
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, openPalette]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        (i.description ?? "").toLowerCase().includes(q),
    );
  }, [query, items]);

  const safeCursor = cursor >= filtered.length ? 0 : cursor;

  if (!open) return null;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, filtered.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const target = filtered[safeCursor];
      if (target) {
        onJump(target.id);
        setOpen(false);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] sm:pt-[15vh] px-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-hidden
      />
      <div
        className="relative w-full max-w-lg rounded-2xl border border-white/10 shadow-[0_30px_120px_-20px_rgba(0,0,0,0.8)] scale-in"
        style={{ background: "rgba(20, 22, 30, 0.95)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/5 px-4 py-3">
          <Search size={16} className="text-ink-tertiary" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            placeholder="Jump to a section…"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKey}
            className="flex-1 bg-transparent border-none outline-none p-0 text-[15px]"
            style={{ background: "transparent" }}
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-ink-tertiary hover:text-ink-primary p-1"
            aria-label="Close"
          >
            <X size={14} />
          </button>
        </div>
        <ul className="max-h-[60vh] overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <li className="text-center py-6 text-ink-tertiary text-sm">
              Nothing matches “{query}”
            </li>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isCursor = idx === safeCursor;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onJump(item.id);
                      setOpen(false);
                    }}
                    onMouseEnter={() => setCursor(idx)}
                    className={cn(
                      "w-full text-left flex items-center gap-3 px-4 py-2.5 transition-colors",
                      isCursor && "bg-amber-500/10 text-amber-200",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-lg shrink-0",
                        isCursor
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-white/[0.04] text-ink-secondary",
                      )}
                    >
                      <Icon size={14} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] text-ink-primary font-medium leading-tight">
                        {item.label}
                      </div>
                      {item.description ? (
                        <div className="text-[11px] text-ink-tertiary mt-0.5 truncate">
                          {item.description}
                        </div>
                      ) : null}
                    </div>
                    {item.badge !== undefined ? (
                      <span className="font-mono text-[10px] text-ink-tertiary shrink-0">
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })
          )}
        </ul>
        <div className="flex items-center justify-between border-t border-white/5 px-4 py-2 text-[10px] font-mono uppercase tracking-[0.18em] text-ink-tertiary">
          <span>↑↓ to nav · ⏎ to open</span>
          <span>esc to close</span>
        </div>
      </div>
    </div>
  );
}
