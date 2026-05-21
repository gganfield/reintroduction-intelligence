import type { Entry, ProtocolDay, ProtocolWeek } from "./types";

export const BOOTSTRAP_FLAG_KEY = "reintro-bootstrapped-v1";
/** First day of root vegetables week — everything before this is treated as cleared. */
export const CURRENT_PROTOCOL_DAY = 36;

export interface ProtocolDayMeta {
  dayId: string;
  weekId: string;
  dayIndex: number;
  totalDays: number;
  globalDay: number | null;
  food: string;
  label: string;
  weekTitle: string;
}

export interface PhaseProgressItem {
  weekId: string;
  title: string;
  range: string;
  total: number;
  done: number;
  pct: number;
  current: boolean;
}

export function parseProtocolDayNumber(label: string): number | null {
  const match = label.match(/Day\s+(\d+)/i);
  return match ? Number(match[1]) : null;
}

export function isProtocolDayDone(
  day: ProtocolDay,
  progress: Record<string, boolean>,
): boolean {
  return progress[day.id] === true;
}

export function flattenProtocolDays(weeks: ProtocolWeek[]) {
  return weeks.flatMap((week) =>
    week.days.map((day) => ({
      ...day,
      weekId: week.id,
      weekTitle: week.title,
      globalDay: parseProtocolDayNumber(day.label),
    })),
  );
}

export function findCurrentProtocolDay(
  weeks: ProtocolWeek[],
  progress: Record<string, boolean>,
): ProtocolDayMeta | null {
  for (const week of weeks) {
    const idx = week.days.findIndex((d) => !isProtocolDayDone(d, progress));
    if (idx >= 0) {
      const day = week.days[idx];
      return {
        dayId: day.id,
        weekId: week.id,
        dayIndex: idx,
        totalDays: week.days.length,
        globalDay: parseProtocolDayNumber(day.label),
        food: day.food,
        label: day.label,
        weekTitle: week.title,
      };
    }
  }
  return null;
}

export function buildPhaseProgress(
  weeks: ProtocolWeek[],
  progress: Record<string, boolean>,
): PhaseProgressItem[] {
  const currentWeekId = findCurrentProtocolDay(weeks, progress)?.weekId;
  return weeks.map((week) => {
    const total = week.days.length;
    const done = week.days.filter((d) => isProtocolDayDone(d, progress)).length;
    return {
      weekId: week.id,
      title: week.title,
      range: week.range,
      total,
      done,
      pct: total ? done / total : 0,
      current: week.id === currentWeekId,
    };
  });
}

export function countProtocolDays(
  weeks: ProtocolWeek[],
  progress: Record<string, boolean>,
): { total: number; done: number } {
  const flat = flattenProtocolDays(weeks);
  return {
    total: flat.length,
    done: flat.filter((d) => isProtocolDayDone(d, progress)).length,
  };
}

export function createBootstrapProgress(
  weeks: ProtocolWeek[],
  completedThroughDay: number,
): Record<string, boolean> {
  const progress: Record<string, boolean> = {};
  flattenProtocolDays(weeks).forEach((day) => {
    if (day.globalDay !== null && day.globalDay <= completedThroughDay) {
      progress[day.id] = true;
    }
  });
  return progress;
}

function daysAgoIso(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return d.toISOString().split("T")[0];
}

function categoryForFood(food: string): string {
  const f = food.toLowerCase();
  if (f.includes("egg")) return "Eggs";
  if (f.includes("oil") || f.includes("avocado") || f.includes("ghee"))
    return "Oils/Fats";
  if (f.includes("vinegar") || f.includes("acid")) return "Vinegars/Acids";
  if (
    f.includes("monk") ||
    f.includes("stevia") ||
    f.includes("truvia") ||
    f.includes("sweetener")
  )
    return "Sweeteners";
  if (f.includes("leafy") || f.includes("spinach") || f.includes("greens"))
    return "Leafy Greens";
  if (f.includes("onion") || f.includes("garlic") || f.includes("allium"))
    return "Alliums";
  return "Mixed Meal";
}

export function createBootstrapEntries(
  weeks: ProtocolWeek[],
  completedThroughDay: number,
): Entry[] {
  const completed = flattenProtocolDays(weeks).filter(
    (d) => d.globalDay !== null && d.globalDay <= completedThroughDay,
  );
  const maxDay = completedThroughDay;

  return completed.map((day) => {
    const globalDay = day.globalDay ?? 0;
    const daysAgo = Math.max(0, maxDay - globalDay);
    return {
      id: 1_000_000 + globalDay,
      date: daysAgoIso(daysAgo),
      phase1Day: String(globalDay),
      foods: day.food,
      category: categoryForFood(day.food),
      prepMethod: "cooked/cooled/reheated",
      timeEaten: "12:00",
      fat: "Medium",
      sleep: "Good",
      stress: "Low",
      hrv: "At baseline",
      pending: false,
      timeToResponse: "0",
      giResponse: "None",
      urgency: 0,
      stool: "Normal",
      energy: "Stable",
      clarity: "Normal",
      bloating: "None",
      otherSymptoms: "",
      verdict: "✅ Cleared",
      notes: "Bootstrapped — cleared during catch-up before tracking in app.",
    };
  });
}
