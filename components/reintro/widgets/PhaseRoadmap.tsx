"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import type { ProgramPhase } from "@/lib/types";
import { Pill } from "../ui/Pill";
import { cn } from "@/lib/cn";

export function PhaseRoadmap({
  phases,
  openIds,
  onToggle,
}: {
  phases: ProgramPhase[];
  openIds: Set<string>;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="space-y-3">
      {phases.map((phase) => {
        const open = openIds.has(phase.id);
        return (
          <article
            key={phase.id}
            className={cn(
              "relative card-surface overflow-hidden transition-all",
              open && "ring-1 ring-amber-500/15",
            )}
          >
            <span
              aria-hidden
              className="absolute left-0 top-0 h-full w-1"
              style={{ background: phase.color }}
            />
            <button
              type="button"
              onClick={() => onToggle(phase.id)}
              className="w-full text-left p-5 pl-6 flex items-start gap-3"
              aria-expanded={open}
            >
              <div className="flex-1 min-w-0">
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.22em] mb-1.5"
                  style={{ color: phase.color }}
                >
                  {phase.days}
                </div>
                <h3 className="font-display text-xl text-ink-primary">
                  {phase.title}
                </h3>
                <p className="text-ink-secondary text-[13px] mt-1.5 leading-relaxed">
                  {phase.body}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <Pill tone="neutral" size="sm">
                    {phase.sections.length} sections
                  </Pill>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-tertiary">
                    {open ? "Tap to collapse" : "Tap to expand"}
                  </span>
                </div>
              </div>
              <div className="text-ink-tertiary mt-1">
                {open ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              </div>
            </button>
            {open ? (
              <div className="px-5 pl-6 pb-5 grid gap-3.5 fade-up">
                {phase.sections.map((section) => (
                  <section
                    key={section.title}
                    className="rounded-xl bg-white/[0.02] border border-white/5 p-4"
                  >
                    <div
                      className="font-mono text-[10px] uppercase tracking-[0.22em] mb-2"
                      style={{ color: phase.color }}
                    >
                      {section.title}
                    </div>
                    {section.body ? (
                      <p className="text-ink-secondary text-[13px] leading-relaxed">
                        {section.body}
                      </p>
                    ) : null}
                    {section.items ? (
                      <ul className="space-y-2 mt-1">
                        {section.items.map((item) => (
                          <li
                            key={item}
                            className="text-ink-secondary text-[13px] leading-relaxed pl-4 relative"
                          >
                            <span
                              aria-hidden
                              className="absolute left-0 top-2 h-1 w-1 rounded-full"
                              style={{ background: phase.color }}
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
