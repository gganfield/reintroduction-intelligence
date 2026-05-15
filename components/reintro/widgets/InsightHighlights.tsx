"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Highlight } from "@/lib/insights";
import { Card, CardHeader } from "../ui/Card";
import { EmptyState } from "../ui/EmptyState";

const toneClass: Record<Highlight["tone"], string> = {
  good: "before:bg-emerald-400 text-emerald-300",
  warn: "before:bg-amber-400 text-amber-300",
  neutral: "before:bg-sky-400 text-sky-300",
};

const dotTone: Record<Highlight["tone"], string> = {
  good: "bg-emerald-400/80 shadow-[0_0_8px_rgba(16,185,129,0.6)]",
  warn: "bg-amber-400/80 shadow-[0_0_8px_rgba(245,158,11,0.6)]",
  neutral: "bg-sky-400/80 shadow-[0_0_8px_rgba(56,189,248,0.6)]",
};

export function InsightHighlights({
  highlights,
  onSeeAll,
}: {
  highlights: Highlight[];
  onSeeAll: () => void;
}) {
  return (
    <Card>
      <CardHeader
        eyebrow="Pattern intelligence"
        title="What your body is telling you"
        action={
          <button
            type="button"
            onClick={onSeeAll}
            className="inline-flex items-center gap-1 text-[12px] text-ink-secondary hover:text-amber-300"
          >
            All insights <ArrowUpRight size={13} />
          </button>
        }
      />
      {highlights.length === 0 ? (
        <EmptyState
          icon={<Sparkles size={18} />}
          title="Need more signal"
          description="Once you have at least two logs in a category, patterns start to surface here."
        />
      ) : (
        <ul className="space-y-3">
          {highlights.map((h, i) => (
            <li
              key={i}
              className="relative pl-4 py-2 border-l-2 border-white/5 transition-colors hover:border-amber-500/40"
            >
              <div
                className={`absolute -left-[5px] top-3 h-2 w-2 rounded-full ${dotTone[h.tone]}`}
              />
              <div className={`text-sm text-ink-primary leading-snug`}>
                <span className={`font-medium ${toneClass[h.tone].split(" ").slice(-1).join(" ")}`}>
                  {h.title}
                </span>
              </div>
              <div className="text-xs text-ink-secondary mt-1 leading-relaxed">
                {h.body}
              </div>
              {h.meta ? (
                <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-tertiary">
                  {h.meta}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
