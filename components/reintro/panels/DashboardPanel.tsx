"use client";

import {
  CalendarDays,
  Flame,
  HeartPulse,
  Notebook,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { Entry, ProgramPhase, ProtocolWeek } from "@/lib/types";
import {
  buildBodyTrend,
  buildHeatmap,
  buildPhaseProgress,
  computeStreak,
  findCurrentProtocolDay,
  summarizeCategories,
  topHighlights,
} from "@/lib/insights";
import { todayString } from "@/lib/utils";
import { TodayHero } from "../widgets/TodayHero";
import { StatTile } from "../ui/StatTile";
import { Heatmap } from "../ui/Heatmap";
import { Card, CardHeader } from "../ui/Card";
import { RecentActivity } from "../widgets/RecentActivity";
import { InsightHighlights } from "../widgets/InsightHighlights";
import { BodyTrendChart } from "../widgets/BodyTrendChart";
import { CategoryBreakdownChart } from "../widgets/CategoryBreakdownChart";
import { ProgressRing } from "../ui/ProgressRing";
import { Sparkline } from "../ui/Sparkline";
import { Pill } from "../ui/Pill";

type Props = {
  entries: Entry[];
  phases: ProgramPhase[];
  weeks: ProtocolWeek[];
  progress: Record<string, boolean>;
  goToLog: () => void;
  goToProtocol: () => void;
  goToHistory: (id?: number) => void;
  goToInsights: () => void;
};

export function DashboardPanel({
  entries,
  weeks,
  progress,
  goToLog,
  goToProtocol,
  goToHistory,
  goToInsights,
}: Props) {
  const today = todayString();
  const completed = entries.filter((e) => !e.pending);
  const cleared = completed.filter((e) => e.verdict === "✅ Cleared").length;
  const flagged = completed.filter((e) => e.verdict === "❌ Flagged").length;
  const retest = completed.filter(
    (e) => e.verdict === "⚠️ Retest" || e.verdict === "⚠️ Context-Dependent",
  ).length;
  const pending = entries.length - completed.length;

  const heatmap = buildHeatmap(entries, 56);
  const streak = computeStreak(entries);
  const trend = buildBodyTrend(entries, 21);
  const categoryRollups = summarizeCategories(entries);
  const highlights = topHighlights(entries);
  const current = findCurrentProtocolDay(weeks, progress);
  const phaseProgress = buildPhaseProgress(weeks, progress);

  const totalDays = phaseProgress.reduce((s, p) => s + p.total, 0);
  const doneDays = phaseProgress.reduce((s, p) => s + p.done, 0);
  const protocolPct = totalDays === 0 ? 0 : doneDays / totalDays;

  const recentSpark = heatmap.slice(-14).map((b) => b.count);

  return (
    <div className="space-y-5 fade-up">
      <TodayHero
        todayIso={today}
        current={current}
        totalLogged={entries.length}
        pendingCount={pending}
        clearedCount={cleared}
        onLog={goToLog}
        onProtocol={goToProtocol}
      />

      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="Streak"
          value={streak.current}
          unit={streak.current === 1 ? "day" : "days"}
          tone="accent"
          icon={<Flame size={14} />}
          hint={streak.longest > streak.current ? `Best: ${streak.longest} days` : "Keep it going"}
        />
        <StatTile
          label="Cleared"
          value={cleared}
          unit="foods"
          tone="good"
          icon={<Sparkles size={14} />}
          hint={`${flagged} flagged · ${retest} retest`}
        />
        <StatTile
          label="Total logs"
          value={entries.length}
          tone="neutral"
          icon={<Notebook size={14} />}
          hint={`${pending} awaiting response`}
          trailing={<Sparkline values={recentSpark} width={64} height={24} />}
        />
        <StatTile
          label="Protocol"
          value={`${Math.round(protocolPct * 100)}%`}
          tone="accent"
          icon={<TrendingUp size={14} />}
          hint={`${doneDays} of ${totalDays} days done`}
          trailing={
            <ProgressRing
              value={protocolPct}
              size={36}
              stroke={4}
              glow={false}
            />
          }
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <RecentActivity entries={entries} onOpen={goToHistory} />
        <InsightHighlights highlights={highlights} onSeeAll={goToInsights} />
      </div>

      <Card>
        <CardHeader
          eyebrow="Last 8 weeks"
          title="Logging consistency"
          description="Greens are clean logs, rose marks reactive days. Hover to inspect."
          action={
            <Pill tone="accent" size="sm" icon={<CalendarDays size={11} />}>
              {entries.length} entries
            </Pill>
          }
        />
        <Heatmap buckets={heatmap} />
      </Card>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <Card>
          <CardHeader
            eyebrow="Body signals"
            title="21-day trend"
            description="Higher = better. GI smoothness, energy, clarity, and bloating averaged daily."
            action={
              <Pill tone="info" size="sm" icon={<HeartPulse size={11} />}>
                Daily averages
              </Pill>
            }
          />
          <BodyTrendChart points={trend} />
        </Card>
        <Card>
          <CardHeader
            eyebrow="Category breakdown"
            title="What you've tested"
            description="Bar length = volume. Fill colors split by verdict."
          />
          <CategoryBreakdownChart rows={categoryRollups.slice(0, 8)} />
        </Card>
      </div>
    </div>
  );
}
