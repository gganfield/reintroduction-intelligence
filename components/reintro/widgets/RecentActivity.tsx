"use client";

import { Clock3, FlaskConical, MoveRight } from "lucide-react";
import type { Entry } from "@/lib/types";
import { Card, CardHeader } from "../ui/Card";
import { Pill } from "../ui/Pill";
import { EmptyState } from "../ui/EmptyState";
import { formatDateShort, formatRelativeDay, formatTime } from "@/lib/format";
import { categoryMeta, VERDICT_LABEL_SHORT, VERDICT_TONE } from "@/lib/categoryMeta";

export function RecentActivity({
  entries,
  onOpen,
}: {
  entries: Entry[];
  onOpen: (id?: number) => void;
}) {
  const recent = entries
    .slice()
    .sort((a, b) =>
      `${b.date} ${b.timeEaten}`.localeCompare(`${a.date} ${a.timeEaten}`),
    )
    .slice(0, 6);

  return (
    <Card>
      <CardHeader
        eyebrow="Recent activity"
        title="The last six logs"
        description="Tap any entry to jump into history"
        action={
          <button
            type="button"
            onClick={() => onOpen()}
            className="inline-flex items-center gap-1 text-[12px] text-ink-secondary hover:text-amber-300 transition-colors"
          >
            All history <MoveRight size={13} />
          </button>
        }
      />
      {recent.length === 0 ? (
        <EmptyState
          icon={<FlaskConical size={18} />}
          title="No logs yet"
          description="Start with one meal. Even partial data improves tomorrow's insight."
        />
      ) : (
        <ul className="-mx-2">
          {recent.map((entry) => {
            const meta = categoryMeta(entry.category);
            const Icon = meta.icon;
            const tone = entry.pending
              ? "neutral"
              : (VERDICT_TONE[entry.verdict] ?? "neutral");
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => onOpen(entry.id)}
                  className="group w-full text-left rounded-xl px-2 py-2.5 flex items-start gap-3 transition-colors hover:bg-white/[0.03]"
                >
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[color:var(--icon-color)]"
                    style={{
                      background: meta.soft,
                      ["--icon-color" as string]: meta.color,
                      boxShadow: `inset 0 0 0 1px ${meta.ring}`,
                    }}
                  >
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5 text-[11px] text-ink-tertiary font-mono uppercase tracking-[0.18em]">
                      <Clock3 size={10} />
                      {formatRelativeDay(entry.date)} ·{" "}
                      {formatTime(entry.timeEaten)}
                      <span className="text-ink-muted">·</span>
                      <span className="text-ink-tertiary">{entry.category}</span>
                    </div>
                    <div className="text-sm text-ink-primary truncate">
                      {entry.foods}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {entry.pending ? (
                        <Pill tone="neutral" size="sm">
                          Awaiting response
                        </Pill>
                      ) : (
                        <>
                          <Pill tone={tone} size="sm">
                            {VERDICT_LABEL_SHORT[entry.verdict] ?? entry.verdict}
                          </Pill>
                          {entry.giResponse !== "None" ? (
                            <Pill tone="warn" size="sm">
                              GI {entry.giResponse}
                            </Pill>
                          ) : null}
                          {entry.energy ? (
                            <Pill tone="neutral" size="sm">
                              Energy {entry.energy}
                            </Pill>
                          ) : null}
                        </>
                      )}
                    </div>
                  </div>
                  <div className="shrink-0 self-center text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoveRight size={14} />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {recent.length > 0 ? (
        <div className="mt-3 text-[11px] text-ink-tertiary">
          Showing {recent.length} of {entries.length}{" "}
          {entries.length === 1 ? "entry" : "entries"} · last log{" "}
          {recent[0]
            ? formatDateShort(recent[0].date)
            : "—"}
        </div>
      ) : null}
    </Card>
  );
}
