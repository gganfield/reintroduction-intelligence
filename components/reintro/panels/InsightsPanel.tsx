"use client";

import { useMemo } from "react";
import {
  Activity,
  Beaker,
  BrainCircuit,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Timer,
  TrendingUp,
  XOctagon,
} from "lucide-react";
import type { Entry } from "@/lib/types";
import {
  buildBodyTrend,
  buildHeatmap,
  summarizeCategories,
  topHighlights,
} from "@/lib/insights";
import {
  groupByCategory,
  hasReaction,
  makePatternCards,
  minutesFromResponse,
  reactionRate,
} from "@/lib/utils";
import { Card, CardHeader } from "../ui/Card";
import { Pill } from "../ui/Pill";
import { EmptyState } from "../ui/EmptyState";
import { StatTile } from "../ui/StatTile";
import { BodyTrendChart } from "../widgets/BodyTrendChart";
import { CategoryBreakdownChart } from "../widgets/CategoryBreakdownChart";
import { Heatmap } from "../ui/Heatmap";
import { categoryMeta } from "@/lib/categoryMeta";

export function InsightsPanel({
  entries,
  done,
}: {
  entries: Entry[];
  done: Entry[];
}) {
  const cleared = done.filter((e) => e.verdict === "✅ Cleared");
  const flagged = done.filter((e) => e.verdict === "❌ Flagged");
  const retest = done.filter(
    (e) => e.verdict === "⚠️ Retest" || e.verdict === "⚠️ Context-Dependent",
  );
  const cards = useMemo(() => makePatternCards(done), [done]);
  const highlights = useMemo(() => topHighlights(entries), [entries]);

  const poorFair = done.filter((e) => ["Poor", "Fair"].includes(e.sleep));
  const goodGreat = done.filter((e) => ["Good", "Great"].includes(e.sleep));
  const highStress = done.filter((e) => ["High", "Extreme"].includes(e.stress));

  const groups = groupByCategory(done);
  const timingRows = useMemo(() => {
    return Object.entries(groups)
      .map(([category, group]) => {
        const times = group
          .map((e) => minutesFromResponse(e.timeToResponse))
          .filter((n): n is number => n !== null);
        if (!times.length) return null;
        const avg = Math.round(times.reduce((s, n) => s + n, 0) / times.length);
        return {
          category,
          avg,
          reactions: group.filter(hasReaction).length,
          total: group.length,
        };
      })
      .filter((row): row is NonNullable<typeof row> => row !== null)
      .sort((a, b) => b.total - a.total);
  }, [groups]);

  const trend = useMemo(() => buildBodyTrend(entries, 28), [entries]);
  const rollups = useMemo(() => summarizeCategories(entries), [entries]);
  const heatmap = useMemo(() => buildHeatmap(entries, 56), [entries]);

  const totalReactions = done.filter(hasReaction).length;

  return (
    <div className="space-y-5 fade-up">
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="Cleared"
          value={cleared.length}
          tone="good"
          icon={<ShieldCheck size={14} />}
          hint="permanent passes"
        />
        <StatTile
          label="Flagged"
          value={flagged.length}
          tone="bad"
          icon={<XOctagon size={14} />}
          hint="confirmed sensitivities"
        />
        <StatTile
          label="Retest / context"
          value={retest.length}
          tone="warn"
          icon={<TrendingUp size={14} />}
          hint="needs cleaner trial"
        />
        <StatTile
          label="Reaction rate"
          value={`${done.length === 0 ? 0 : Math.round((totalReactions / done.length) * 100)}%`}
          tone="neutral"
          icon={<Activity size={14} />}
          hint={`${totalReactions} reactive of ${done.length}`}
        />
      </div>

      <Card>
        <CardHeader
          eyebrow="Pattern intelligence"
          title="Hypothesis cards"
          description="Generated from your data. Two or more supporting points required."
          action={<Pill tone="accent" size="sm" icon={<Sparkles size={11} />}>{cards.length} cards</Pill>}
        />
        {cards.length === 0 ? (
          <EmptyState
            icon={<Beaker size={20} />}
            title="No patterns yet"
            description="Patterns appear once any food category, prep, or biometric has 2+ supporting data points."
          />
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {cards.map((c) => (
              <div
                key={`${c.meta}-${c.text}`}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-4 hover:border-amber-500/30 transition-colors"
              >
                <div className="text-[13px] text-ink-primary leading-relaxed">
                  {c.text}
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400/80">
                  {c.meta}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {highlights.length > 0 ? (
        <Card>
          <CardHeader
            eyebrow="Headlines"
            title="What stands out this week"
            description="Top patterns ranked by signal strength."
          />
          <ul className="space-y-3">
            {highlights.map((h, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span
                  className="mt-1.5 h-2 w-2 rounded-full shrink-0"
                  style={{
                    background:
                      h.tone === "good"
                        ? "#34d399"
                        : h.tone === "warn"
                          ? "#fbbf24"
                          : "#38bdf8",
                    boxShadow: `0 0 8px ${h.tone === "good" ? "rgba(16,185,129,0.6)" : h.tone === "warn" ? "rgba(245,158,11,0.6)" : "rgba(56,189,248,0.6)"}`,
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-ink-primary font-medium">
                    {h.title}
                  </div>
                  <div className="text-xs text-ink-secondary mt-1 leading-relaxed">
                    {h.body}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader
            eyebrow="Body signals"
            title="28-day trend"
            description="Higher = better. Daily averages of energy, clarity, GI smoothness, and bloating."
            action={<Pill tone="info" size="sm" icon={<HeartPulse size={11} />}>4 series</Pill>}
          />
          <BodyTrendChart points={trend} />
        </Card>
        <Card>
          <CardHeader
            eyebrow="Category breakdown"
            title="Trials by verdict"
          />
          <CategoryBreakdownChart rows={rollups.slice(0, 10)} />
        </Card>
      </div>

      <Card>
        <CardHeader
          eyebrow="Logging consistency"
          title="Last 8 weeks"
          description="Greens are clean logs, rose marks reactive days."
        />
        <Heatmap buckets={heatmap} />
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader
            eyebrow="Biometric correlation"
            title="Sleep, stress, HRV"
            action={<HeartPulse size={16} className="text-sky-400" />}
          />
          <div className="grid grid-cols-3 gap-3 text-center">
            <BiometricStat
              label="Poor sleep"
              value={`${reactionRate(poorFair)}%`}
              hint={`${poorFair.length} logs`}
              tone="warn"
            />
            <BiometricStat
              label="Good sleep"
              value={`${reactionRate(goodGreat)}%`}
              hint={`${goodGreat.length} logs`}
              tone="good"
            />
            <BiometricStat
              label="High stress"
              value={`${highStress.filter(hasReaction).length}/${highStress.length}`}
              hint="reactive logs"
              tone="warn"
            />
          </div>
        </Card>
        <Card>
          <CardHeader
            eyebrow="Timing analysis"
            title="Average minutes to GI response"
            action={<Timer size={16} className="text-amber-400" />}
          />
          {timingRows.length === 0 ? (
            <EmptyState
              icon={<Timer size={18} />}
              title="No timing data yet"
              description="Capture a Time-to-Response value when filling out the response."
            />
          ) : (
            <ul className="space-y-2.5">
              {timingRows.slice(0, 8).map((row) => {
                const meta = categoryMeta(row.category);
                const Icon = meta.icon;
                return (
                  <li
                    key={row.category}
                    className="flex items-center gap-3 text-[13px]"
                  >
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-md shrink-0"
                      style={{
                        background: meta.soft,
                        color: meta.color,
                        boxShadow: `inset 0 0 0 1px ${meta.ring}`,
                      }}
                    >
                      <Icon size={13} />
                    </span>
                    <span className="text-ink-primary flex-1 min-w-0 truncate">
                      {row.category}
                    </span>
                    <span className="tnum font-mono text-[12px] text-amber-300">
                      {row.avg}m avg
                    </span>
                    <span className="font-mono text-[11px] text-ink-tertiary">
                      {row.reactions}/{row.total} react
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>

      <Card>
        <CardHeader
          eyebrow="Reading the signals"
          title="How patterns are computed"
          action={<BrainCircuit size={16} className="text-violet-400" />}
        />
        <div className="grid gap-3 sm:grid-cols-2 text-[13px] text-ink-secondary leading-relaxed">
          <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400 mb-1.5">
              Reaction definition
            </div>
            A log counts as reactive when GI is loose/urgent/waterfall, urgency
            ≥ 4, stool is loose/watery, bloating is moderate-or-severe, or the
            verdict is anything other than ✅ Cleared.
          </div>
          <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400 mb-1.5">
              Threshold for surfacing
            </div>
            Cards only show when at least two logs in the same category, prep,
            fat-context, or sleep band support the same conclusion. This prevents
            single-noise readings from becoming verdicts.
          </div>
        </div>
      </Card>
    </div>
  );
}

function BiometricStat({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string;
  hint?: string;
  tone: "good" | "warn" | "bad";
}) {
  const color =
    tone === "good"
      ? "text-emerald-300"
      : tone === "warn"
        ? "text-amber-300"
        : "text-rose-300";
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary mb-1">
        {label}
      </div>
      <div className={`tnum font-display text-2xl ${color} leading-none`}>
        {value}
      </div>
      {hint ? (
        <div className="text-[11px] text-ink-tertiary mt-1">{hint}</div>
      ) : null}
    </div>
  );
}
