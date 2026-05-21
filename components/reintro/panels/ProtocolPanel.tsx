"use client";

import type { ReactNode } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  HeartPulse,
  ShieldAlert,
  Target,
} from "lucide-react";
import { isProtocolDayDone, findCurrentProtocolDay } from "@/lib/protocol";
import type { ProtocolDay, ProtocolWeek } from "@/lib/types";
import { Card, CardHeader } from "../ui/Card";
import { Pill } from "../ui/Pill";
import { ProgressRing } from "../ui/ProgressRing";
import { cn } from "@/lib/cn";
import { Button } from "../ui/Button";

type Progress = Record<string, boolean>;

type Props = {
  weeks: ProtocolWeek[];
  progress: Progress;
  openWeekIds: Set<string>;
  onToggleWeek: (id: string) => void;
  onSetWeekDone: (id: string, done: boolean) => void;
  onToggleDay: (id: string, done: boolean) => void;
};

export function ProtocolPanel({
  weeks,
  progress,
  openWeekIds,
  onToggleWeek,
  onSetWeekDone,
  onToggleDay,
}: Props) {
  const currentMeta = findCurrentProtocolDay(weeks, progress);

  const stats = weeks.reduce(
    (acc, week) => {
      const done = week.days.filter((d) => isProtocolDayDone(d, progress)).length;
      acc.total += week.days.length;
      acc.done += done;
      acc.weeksDone += done === week.days.length ? 1 : 0;
      return acc;
    },
    { total: 0, done: 0, weeksDone: 0 },
  );

  const pct = stats.total === 0 ? 0 : stats.done / stats.total;

  return (
    <div className="space-y-5 fade-up">
      <Card elevated>
        <div className="grid gap-5 sm:grid-cols-[auto_1fr_auto] sm:items-center">
          <ProgressRing value={pct} size={88} stroke={9}>
            <div className="text-center">
              <div className="tnum font-display text-2xl text-amber-300 leading-none">
                {Math.round(pct * 100)}
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-tertiary mt-1">
                percent
              </div>
            </div>
          </ProgressRing>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400 mb-1.5">
              Phase 1 daily protocol
            </div>
            <h2 className="font-display text-2xl text-ink-primary">
              The reintroduction map
            </h2>
            <p className="text-ink-secondary text-sm mt-1.5 max-w-md leading-relaxed">
              {stats.done} of {stats.total} protocol days locked in across{" "}
              {stats.weeksDone} of {weeks.length} weeks. Tap a week to expand.
            </p>
          </div>
          <div className="flex flex-row sm:flex-col gap-2 self-start sm:items-end">
            <Pill tone="accent" size="sm" icon={<Target size={11} />}>
              {weeks.length} weeks
            </Pill>
            <Pill tone="neutral" size="sm">
              {stats.total} days
            </Pill>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {weeks.map((week) => {
          const doneCount = week.days.filter((d) =>
            isProtocolDayDone(d, progress),
          ).length;
          const checked = doneCount === week.days.length;
          const open = openWeekIds.has(week.id);
          const current = currentMeta?.weekId === week.id;
          const weekPct = doneCount / Math.max(1, week.days.length);
          return (
            <article
              key={week.id}
              className={cn(
                "card-surface overflow-hidden transition-all",
                current &&
                  "ring-1 ring-amber-500/40 shadow-[0_0_0_1px_rgba(245,158,11,0.15),0_24px_60px_-30px_rgba(245,158,11,0.5)]",
                open && !current && "ring-1 ring-white/8",
              )}
            >
              <div className="flex items-center gap-3 p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => onToggleWeek(week.id)}
                  className="flex-1 text-left flex items-center gap-4 min-w-0"
                  aria-expanded={open}
                >
                  <ProgressRing
                    value={weekPct}
                    size={44}
                    stroke={4}
                    glow={false}
                    color={current ? "var(--color-accent)" : "rgba(245,158,11,0.6)"}
                  >
                    <div className="tnum font-mono text-[10px] text-ink-secondary">
                      {doneCount}/{week.days.length}
                    </div>
                  </ProgressRing>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3
                        className={cn(
                          "font-display text-lg leading-tight",
                          current ? "text-amber-200" : "text-ink-primary",
                        )}
                      >
                        {week.title}
                      </h3>
                      {current ? (
                        <Pill tone="accent" size="sm">
                          Current
                        </Pill>
                      ) : null}
                      {checked ? (
                        <Pill tone="good" size="sm" icon={<CheckCircle2 size={10} />}>
                          Done
                        </Pill>
                      ) : null}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary mt-1">
                      {week.range}
                    </div>
                  </div>
                  <span className="text-ink-tertiary shrink-0">
                    {open ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </span>
                </button>
                <label
                  className="flex items-center gap-2 shrink-0 cursor-pointer pl-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onSetWeekDone(week.id, e.target.checked)}
                    aria-label={`Mark all of ${week.title} done`}
                  />
                </label>
              </div>
              {open ? (
                <div className="px-4 sm:px-5 pb-5 fade-up">
                  <ol className="relative pl-6">
                    <span
                      aria-hidden
                      className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-white/15 via-white/5 to-transparent"
                    />
                    {week.days.map((day) => {
                      const done = isProtocolDayDone(day, progress);
                      const isToday = currentMeta?.dayId === day.id;
                      return (
                        <li
                          key={day.id}
                          className="relative py-2.5"
                        >
                          <span
                            className={cn(
                              "absolute left-[-22px] top-3 grid h-4 w-4 place-items-center rounded-full ring-2 ring-[color:var(--color-canvas)] transition-all",
                              done
                                ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                                : isToday
                                  ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)] pulse-glow"
                                  : "bg-white/10",
                            )}
                          >
                            {done ? (
                              <CheckCircle2 size={10} className="text-white" />
                            ) : null}
                          </span>
                          <label className="flex gap-3 items-start cursor-pointer">
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={(e) => onToggleDay(day.id, e.target.checked)}
                              aria-label={`Mark ${day.label} done`}
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary">
                                  {day.label}
                                </span>
                                {isToday ? (
                                  <Pill tone="accent" size="sm">
                                    Today
                                  </Pill>
                                ) : null}
                              </div>
                              <div
                                className={cn(
                                  "text-[14px] leading-snug mt-0.5",
                                  done
                                    ? "text-ink-tertiary line-through decoration-emerald-400/40"
                                    : isToday
                                      ? "text-amber-100"
                                      : "text-ink-primary",
                                )}
                              >
                                {day.food}
                              </div>
                              {day.note ? (
                                <div className="text-[12px] text-ink-secondary mt-1 leading-relaxed">
                                  {day.note}
                                </div>
                              ) : null}
                            </div>
                          </label>
                        </li>
                      );
                    })}
                  </ol>
                  <div className="mt-3 flex justify-end">
                    <Button
                      variant="subtle"
                      size="sm"
                      onClick={() => onSetWeekDone(week.id, !checked)}
                    >
                      {checked ? "Clear week" : "Mark week done"}
                    </Button>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <Card>
          <CardHeader
            eyebrow="The rules"
            title="Reintroduction"
            action={<Compass size={16} className="text-amber-400/80" />}
          />
          <ul className="space-y-2 text-[13px] text-ink-secondary leading-relaxed">
            <Bullet>
              Minimum 2-3 days per item before moving on; 5-7 days for higher-risk
              categories.
            </Bullet>
            <Bullet>
              GI reaction means flag the food, return to baseline, and wait 3 days
              before continuing.
            </Bullet>
            <Bullet>Never introduce two new items simultaneously.</Bullet>
            <Bullet>
              Butter, ghee, coffee, and the full spice cabinet are already cleared.
            </Bullet>
          </ul>
        </Card>
        <Card>
          <CardHeader
            eyebrow="Biometric go / no-go"
            title="Sleep, HRV, RHR"
            action={<HeartPulse size={16} className="text-sky-400/80" />}
          />
          <ul className="space-y-2 text-[13px] text-ink-secondary leading-relaxed">
            <Bullet tone="warn" icon={<AlertTriangle size={11} />}>
              Yellow flag: HRV more than 15% below 7-day baseline or resting HR 5+
              bpm above baseline. Skip new food.
            </Bullet>
            <Bullet tone="good" icon={<CheckCircle2 size={11} />}>
              Green light: HRV inside ±15% and resting HR within 5 bpm. Safe to
              introduce next item.
            </Bullet>
            <Bullet>
              GI reaction during high stress means retest later before permanently
              flagging.
            </Bullet>
          </ul>
        </Card>
        <Card>
          <CardHeader
            eyebrow="No-gallbladder watch"
            title="Special caution"
            action={<ShieldAlert size={16} className="text-rose-400/80" />}
          />
          <p className="text-[13px] text-ink-secondary leading-relaxed">
            High-fat meals, fresh/hot fat delivery, erythritol + fat pairings,
            cruciferous, and legumes get extra scrutiny. If a food only reacts
            under those conditions, treat it as context-dependent before calling
            it permanently flagged.
          </p>
        </Card>
      </div>
    </div>
  );
}

function Bullet({
  children,
  icon,
  tone = "neutral",
}: {
  children: ReactNode;
  icon?: ReactNode;
  tone?: "good" | "warn" | "neutral";
}) {
  const dot =
    tone === "good"
      ? "bg-emerald-400 shadow-[0_0_6px_rgba(16,185,129,0.5)]"
      : tone === "warn"
        ? "bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.5)]"
        : "bg-white/30";
  return (
    <li className="pl-4 relative">
      {icon ? (
        <span
          className="absolute left-0 top-1 inline-flex items-center justify-center text-amber-300"
          aria-hidden
        >
          {icon}
        </span>
      ) : (
        <span
          aria-hidden
          className={`absolute left-1 top-2 h-1 w-1 rounded-full ${dot}`}
        />
      )}
      <span className="block">{children}</span>
    </li>
  );
}
