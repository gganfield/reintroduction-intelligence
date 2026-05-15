"use client";

import { ArrowRight, ChevronRight, Sparkles, Utensils } from "lucide-react";
import type { ProtocolDayMeta } from "@/lib/insights";
import { Button } from "../ui/Button";
import { Pill } from "../ui/Pill";
import { ProgressRing } from "../ui/ProgressRing";
import { formatDateLong, timeOfDayGreeting } from "@/lib/format";

type Props = {
  todayIso: string;
  current: ProtocolDayMeta | null;
  totalLogged: number;
  pendingCount: number;
  clearedCount: number;
  onLog: () => void;
  onProtocol: () => void;
};

export function TodayHero({
  todayIso,
  current,
  totalLogged,
  pendingCount,
  clearedCount,
  onLog,
  onProtocol,
}: Props) {
  const focusHint = current
    ? `${current.weekTitle} · ${current.label}`
    : "Phase 1 protocol awaits";

  const phasePct = current
    ? (current.dayIndex + 1) / Math.max(1, current.totalDays)
    : 0;

  return (
    <div className="relative overflow-hidden card-elevated p-6 sm:p-8">
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(420px 200px at 100% 0%, rgba(245,158,11,0.15), transparent 60%), radial-gradient(360px 220px at 0% 100%, rgba(167,139,250,0.10), transparent 60%)",
        }}
      />
      <div className="relative grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Pill tone="accent" icon={<Sparkles size={11} />} size="sm">
              {timeOfDayGreeting()}
            </Pill>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary">
              {formatDateLong(todayIso)}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-[40px] leading-[1.05] tracking-tight text-ink-primary">
            Today&rsquo;s the day to{" "}
            <span className="gradient-text">listen to your gut.</span>
          </h1>
          <p className="text-ink-secondary text-sm sm:text-base mt-3 max-w-lg leading-relaxed">
            {focusHint}. Log what you eat, capture what your body says back, and
            let the patterns surface themselves.
          </p>
          <div className="flex flex-wrap gap-2.5 mt-5">
            <Button
              size="md"
              variant="primary"
              leadingIcon={<Utensils size={15} />}
              onClick={onLog}
            >
              Log a meal
            </Button>
            <Button
              size="md"
              variant="ghost"
              trailingIcon={<ArrowRight size={15} />}
              onClick={onProtocol}
            >
              View protocol
            </Button>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-ink-tertiary">
            <span className="inline-flex items-center gap-1.5">
              <ChevronRight size={11} className="text-amber-500/70" />
              {totalLogged} log{totalLogged === 1 ? "" : "s"} captured
            </span>
            <span>{clearedCount} cleared</span>
            <span>{pendingCount} pending response</span>
          </div>
        </div>
        <div className="relative shrink-0 self-start sm:self-center">
          <ProgressRing value={phasePct} size={132} stroke={10}>
            <div className="text-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary">
                Day
              </div>
              <div className="tnum font-display text-3xl text-amber-300 leading-none mt-1">
                {current ? current.dayIndex + 1 : "—"}
              </div>
              <div className="text-[10px] text-ink-tertiary mt-1">
                of {current?.totalDays ?? "—"}
              </div>
            </div>
          </ProgressRing>
        </div>
      </div>
    </div>
  );
}
