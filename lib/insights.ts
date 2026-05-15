import type { Entry } from "./types";
import { isoFromDate, parseISODate } from "./format";
import {
  GOOD_ENERGY,
  HIGH_BLOAT,
  HIGH_CLARITY,
  LOW_ENERGY,
  REACTIVE_GI,
  BAD_STOOL,
} from "./data";
import { hasReaction } from "./utils";

export interface DailyBucket {
  iso: string;
  date: Date;
  count: number;
  reactions: number;
  intensity: number; // 0-1
}

export function buildHeatmap(entries: Entry[], days = 56): DailyBucket[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const buckets = new Map<string, DailyBucket>();
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = isoFromDate(d);
    buckets.set(iso, { iso, date: d, count: 0, reactions: 0, intensity: 0 });
  }
  entries.forEach((entry) => {
    const iso = entry.date;
    const bucket = buckets.get(iso);
    if (!bucket) return;
    bucket.count += 1;
    if (!entry.pending && hasReaction(entry)) bucket.reactions += 1;
  });
  return Array.from(buckets.values()).map((b) => ({
    ...b,
    intensity: b.count === 0 ? 0 : Math.min(1, 0.25 + 0.25 * b.count + 0.25 * b.reactions),
  }));
}

export function computeStreak(entries: Entry[]): {
  current: number;
  longest: number;
  lastLog: string | null;
} {
  if (entries.length === 0) return { current: 0, longest: 0, lastLog: null };
  const days = new Set(entries.map((e) => e.date));
  const sorted = [...days].sort();
  let longest = 0;
  let run = 0;
  let prev: Date | null = null;
  for (const iso of sorted) {
    const d = parseISODate(iso);
    if (!d) continue;
    if (
      prev &&
      Math.round((d.getTime() - prev.getTime()) / 86_400_000) === 1
    ) {
      run += 1;
    } else {
      run = 1;
    }
    longest = Math.max(longest, run);
    prev = d;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let cursor = new Date(today);
  let current = 0;
  while (days.has(isoFromDate(cursor))) {
    current += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  if (current === 0) {
    cursor = new Date(today);
    cursor.setDate(cursor.getDate() - 1);
    while (days.has(isoFromDate(cursor))) {
      current += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
  }

  const lastLog = sorted[sorted.length - 1];
  return { current, longest, lastLog };
}

export interface CategoryRollup {
  category: string;
  total: number;
  cleared: number;
  flagged: number;
  retest: number;
  reactions: number;
  reactionRate: number;
}

export function summarizeCategories(entries: Entry[]): CategoryRollup[] {
  const map = new Map<string, CategoryRollup>();
  entries.forEach((e) => {
    if (e.pending) return;
    const r = map.get(e.category) ?? {
      category: e.category,
      total: 0,
      cleared: 0,
      flagged: 0,
      retest: 0,
      reactions: 0,
      reactionRate: 0,
    };
    r.total += 1;
    if (e.verdict === "✅ Cleared") r.cleared += 1;
    if (e.verdict === "❌ Flagged") r.flagged += 1;
    if (e.verdict.includes("Retest") || e.verdict.includes("Context"))
      r.retest += 1;
    if (hasReaction(e)) r.reactions += 1;
    map.set(e.category, r);
  });
  return [...map.values()]
    .map((r) => ({ ...r, reactionRate: r.total ? r.reactions / r.total : 0 }))
    .sort((a, b) => b.total - a.total);
}

export interface BodyTrendPoint {
  iso: string;
  energy: number; // 0-4
  clarity: number; // 0-4
  bloating: number; // 0-3 (inverted so higher = better)
  gi: number; // 0-4 (inverted so higher = better)
}

const ENERGY_SCORE: Record<string, number> = {
  Crashed: 0,
  Low: 1,
  Stable: 2,
  Good: 3,
  Dialed: 4,
};
const CLARITY_SCORE: Record<string, number> = {
  Foggy: 0,
  Dull: 1,
  Normal: 2,
  Sharp: 3,
  Dialed: 4,
};
const BLOAT_SCORE: Record<string, number> = {
  None: 3,
  Mild: 2,
  Moderate: 1,
  Severe: 0,
};
const GI_SCORE: Record<string, number> = {
  None: 4,
  Rumble: 3,
  Loose: 2,
  Urgent: 1,
  Waterfall: 0,
};

export function buildBodyTrend(entries: Entry[], days = 21): BodyTrendPoint[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const map = new Map<string, Entry[]>();
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    map.set(isoFromDate(d), []);
  }
  entries.forEach((e) => {
    if (e.pending) return;
    if (!map.has(e.date)) return;
    map.get(e.date)!.push(e);
  });
  return [...map.entries()].map(([iso, group]) => {
    const avg = (fn: (e: Entry) => number) =>
      group.length === 0
        ? 2
        : group.reduce((s, e) => s + fn(e), 0) / group.length;
    return {
      iso,
      energy: avg((e) => ENERGY_SCORE[e.energy] ?? 2),
      clarity: avg((e) => CLARITY_SCORE[e.clarity] ?? 2),
      bloating: avg((e) => BLOAT_SCORE[e.bloating] ?? 2),
      gi: avg((e) => GI_SCORE[e.giResponse] ?? 3),
    };
  });
}

export interface Highlight {
  tone: "good" | "warn" | "neutral";
  title: string;
  body: string;
  meta?: string;
}

export function topHighlights(entries: Entry[]): Highlight[] {
  const done = entries.filter((e) => !e.pending);
  if (done.length === 0) return [];
  const out: Highlight[] = [];
  const goodEnergy = done.filter((e) => GOOD_ENERGY.has(e.energy));
  const sharp = done.filter((e) => HIGH_CLARITY.has(e.clarity));
  const reactive = done.filter(
    (e) => REACTIVE_GI.has(e.giResponse) || HIGH_BLOAT.has(e.bloating),
  );
  const lowEnergy = done.filter((e) => LOW_ENERGY.has(e.energy));
  const badStool = done.filter((e) => BAD_STOOL.has(e.stool));

  if (goodEnergy.length >= 2) {
    const cats = topCount(goodEnergy.map((e) => e.category));
    out.push({
      tone: "good",
      title: `${cats[0][0]} keeps energy high`,
      body: `${cats[0][1]} good-or-dialed energy logs after ${cats[0][0]}.`,
      meta: "Energy lift",
    });
  }
  if (sharp.length >= 2) {
    const cats = topCount(sharp.map((e) => e.category));
    out.push({
      tone: "good",
      title: `Sharpest clarity follows ${cats[0][0]}`,
      body: `${cats[0][1]} sharp/dialed clarity ratings logged with ${cats[0][0]}.`,
      meta: "Mental clarity",
    });
  }
  if (reactive.length >= 1) {
    const cats = topCount(reactive.map((e) => e.category));
    out.push({
      tone: "warn",
      title: `${cats[0][0]} keeps showing GI noise`,
      body: `${cats[0][1]} reactive logs (loose/urgent/waterfall or moderate-severe bloat) under ${cats[0][0]}.`,
      meta: "Watch list",
    });
  }
  if (lowEnergy.length >= 2) {
    const cats = topCount(lowEnergy.map((e) => e.category));
    out.push({
      tone: "warn",
      title: `Energy crashes cluster after ${cats[0][0]}`,
      body: `${cats[0][1]} crashes/low ratings logged after ${cats[0][0]}.`,
      meta: "Crash risk",
    });
  }
  if (badStool.length >= 2) {
    out.push({
      tone: "warn",
      title: `Loose-or-watery stool count: ${badStool.length}`,
      body: `Cross-check fat content and prep style across these.`,
      meta: "Bowel pattern",
    });
  }
  if (out.length === 0) {
    out.push({
      tone: "neutral",
      title: "Steady week",
      body: "No standout patterns yet. Keep logging consistently.",
      meta: "Baseline",
    });
  }
  return out.slice(0, 4);
}

function topCount(values: string[]): [string, number][] {
  const m = new Map<string, number>();
  values.forEach((v) => m.set(v, (m.get(v) ?? 0) + 1));
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

export interface PhaseProgressItem {
  weekId: string;
  title: string;
  range: string;
  total: number;
  done: number;
  pct: number;
  current?: boolean;
}

export interface ProtocolDayMeta {
  weekId: string;
  dayIndex: number;
  totalDays: number;
  food: string;
  label: string;
  weekTitle: string;
}

type WeekLite = {
  id: string;
  title: string;
  days: {
    id: string;
    label: string;
    food: string;
    current?: boolean;
    defaultDone?: boolean;
  }[];
};

const isDone = (d: WeekLite["days"][number], progress: Record<string, boolean>) =>
  progress[d.id] ?? Boolean(d.defaultDone);

export function findCurrentProtocolDay(
  weeks: WeekLite[],
  progress: Record<string, boolean>,
): ProtocolDayMeta | null {
  for (const week of weeks) {
    const totalDays = week.days.length;
    const currentIdx = week.days.findIndex((d) => d.current);
    if (currentIdx >= 0) {
      const day = week.days[currentIdx];
      return {
        weekId: week.id,
        dayIndex: currentIdx,
        totalDays,
        food: day.food,
        label: day.label,
        weekTitle: week.title,
      };
    }
  }
  for (const week of weeks) {
    const idx = week.days.findIndex((d) => !isDone(d, progress));
    if (idx >= 0) {
      const day = week.days[idx];
      return {
        weekId: week.id,
        dayIndex: idx,
        totalDays: week.days.length,
        food: day.food,
        label: day.label,
        weekTitle: week.title,
      };
    }
  }
  return null;
}

export function buildPhaseProgress(
  weeks: WeekLite[],
  progress: Record<string, boolean>,
): PhaseProgressItem[] {
  return weeks.map((week) => {
    const total = week.days.length;
    const done = week.days.filter((d) => isDone(d, progress)).length;
    const current = week.days.some((d) => d.current);
    return {
      weekId: week.id,
      title: week.title,
      range: (week as unknown as { range: string }).range ?? "",
      total,
      done,
      pct: total ? done / total : 0,
      current,
    };
  });
}
