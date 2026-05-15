import type { Entry, PatternCard } from "./types";
import {
  REACTIVE_GI,
  BAD_STOOL,
  HIGH_BLOAT,
  LOW_ENERGY,
  GOOD_ENERGY,
  HIGH_CLARITY,
} from "./data";

export function todayString(): string {
  return new Date().toISOString().split("T")[0];
}

export function hasReaction(entry: Entry): boolean {
  return (
    REACTIVE_GI.has(entry.giResponse) ||
    Number(entry.urgency) >= 4 ||
    BAD_STOOL.has(entry.stool) ||
    HIGH_BLOAT.has(entry.bloating) ||
    entry.verdict === "❌ Flagged" ||
    entry.verdict === "⚠️ Retest" ||
    entry.verdict === "⚠️ Context-Dependent"
  );
}

export function minutesFromResponse(value: string): number | null {
  const match = String(value || "").match(/\d+/);
  return match ? Number(match[0]) : null;
}

export function timeBucket(value: string): string {
  const hour = Number(String(value || "12:00").split(":")[0]);
  if (hour < 11) return "morning";
  if (hour < 16) return "midday";
  return "evening";
}

export function groupByCategory(list: Entry[]): Record<string, Entry[]> {
  return list.reduce<Record<string, Entry[]>>((groups, entry) => {
    groups[entry.category] ??= [];
    groups[entry.category].push(entry);
    return groups;
  }, {});
}

export function reactionRate(list: Entry[]): number {
  if (!list.length) return 0;
  return Math.round((list.filter(hasReaction).length / list.length) * 100);
}

export function makePatternCards(done: Entry[]): PatternCard[] {
  const cards: PatternCard[] = [];

  const grouped = (keyFn: (e: Entry) => string) =>
    done.reduce<Record<string, Entry[]>>((acc, entry) => {
      const key = keyFn(entry);
      acc[key] ??= [];
      acc[key].push(entry);
      return acc;
    }, {});

  const byCategory = grouped((e) => e.category);
  const byFatCategory = grouped((e) => `${e.fat} fat + ${e.category}`);
  const byPrepCategory = grouped(
    (e) => `${e.prepMethod || "unspecified prep"} + ${e.category}`,
  );
  const sweetFat = done.filter(
    (e) =>
      e.category === "Sweeteners" &&
      e.fat === "High" &&
      /erythritol|truvia/i.test(`${e.foods} ${e.notes} ${e.otherSymptoms}`),
  );
  const highFatBad = done.filter(
    (e) => e.fat === "High" && ["Urgent", "Waterfall"].includes(e.giResponse),
  );
  const crucLegumeFat = done.filter(
    (e) =>
      ["Cruciferous", "Legumes"].includes(e.category) &&
      ["Medium", "High"].includes(e.fat) &&
      hasReaction(e),
  );

  Object.entries(byCategory).forEach(([category, group]) => {
    if (group.length < 2) return;
    const reactions = group.filter(hasReaction);
    const crashes = group.filter((e) => LOW_ENERGY.has(e.energy));
    const goodEnergy = group.filter((e) => GOOD_ENERGY.has(e.energy));
    const clarity = group.filter((e) => HIGH_CLARITY.has(e.clarity));
    const bloats = group.filter((e) => HIGH_BLOAT.has(e.bloating));
    const times = group
      .map((e) => minutesFromResponse(e.timeToResponse))
      .filter((n): n is number => n !== null);
    if (reactions.length >= 2)
      cards.push({
        text: `${category} produced reactions in ${reactions.length}/${group.length} logged trials.`,
        meta: "Worst GI category candidate",
      });
    if (crashes.length >= 2)
      cards.push({
        text: `Energy crashes are most common after ${category} (${crashes.length}/${group.length}).`,
        meta: "Energy pattern",
      });
    if (goodEnergy.length >= 2)
      cards.push({
        text: `Best energy meals currently cluster around ${category} (${goodEnergy.length}/${group.length}).`,
        meta: "Energy support",
      });
    if (clarity.length >= 2)
      cards.push({
        text: `Mental clarity is highest after ${category} (${clarity.length}/${group.length}).`,
        meta: "Clarity support",
      });
    if (bloats.length >= 2)
      cards.push({
        text: `${category} → bloating within logged response windows (${bloats.length}/${group.length}).`,
        meta: "Bloating pattern",
      });
    if (times.length >= 2)
      cards.push({
        text: `Average time to GI response for ${category}: ${Math.round(times.reduce((s, n) => s + n, 0) / times.length)} min.`,
        meta: "Timing analysis",
      });
  });

  Object.entries(byFatCategory).forEach(([label, group]) => {
    const reactions = group.filter(hasReaction);
    if (group.length >= 2 && reactions.length >= 2)
      cards.push({
        text: `${label} correlates with reactions (${reactions.length}/${group.length}).`,
        meta: "Context-dependent watch",
      });
  });

  Object.entries(byPrepCategory).forEach(([label, group]) => {
    const reactions = group.filter(hasReaction);
    if (group.length >= 2 && reactions.length >= 2)
      cards.push({
        text: `${label} is associated with reactions (${reactions.length}/${group.length}).`,
        meta: "Fat delivery rate watch",
      });
  });

  if (sweetFat.length >= 2 && sweetFat.filter(hasReaction).length >= 2) {
    cards.push({
      text: `High fat meals + erythritol are triggering GI response (${sweetFat.filter(hasReaction).length}/${sweetFat.length}).`,
      meta: "No-gallbladder special rule",
    });
  }
  if (highFatBad.length >= 2)
    cards.push({
      text: `High fat meals correlate with urgent/waterfall GI response (${highFatBad.length} occurrences).`,
      meta: "No-gallbladder special rule",
    });
  if (crucLegumeFat.length >= 2)
    cards.push({
      text: `Cruciferous/legume meals with medium-high fat show absorption-interference risk (${crucLegumeFat.length} occurrences).`,
      meta: "Context-dependent, not automatic avoid",
    });

  const lowSleep = done.filter((e) => ["Poor", "Fair"].includes(e.sleep));
  const goodSleep = done.filter((e) => ["Good", "Great"].includes(e.sleep));
  if (
    lowSleep.length >= 2 &&
    goodSleep.length >= 2 &&
    reactionRate(lowSleep) > reactionRate(goodSleep)
  ) {
    cards.push({
      text: `Low sleep nights show GI reactions ${reactionRate(lowSleep)}% of the time vs ${reactionRate(goodSleep)}% on good sleep.`,
      meta: "Biometric correlation",
    });
  }
  const highStress = done.filter((e) => ["High", "Extreme"].includes(e.stress));
  if (highStress.length >= 2 && highStress.filter(hasReaction).length >= 2) {
    cards.push({
      text: `High stress days correlated with ${highStress.filter(hasReaction).length} reactions.`,
      meta: "Stress masking check",
    });
  }
  const byTime = grouped((e) => timeBucket(e.timeEaten));
  Object.entries(byTime).forEach(([bucket, group]) => {
    if (group.length >= 2 && group.filter(hasReaction).length >= 2) {
      cards.push({
        text: `${bucket[0].toUpperCase() + bucket.slice(1)} meals show a higher reaction load (${group.filter(hasReaction).length}/${group.length}).`,
        meta: "Morning vs evening timing",
      });
    }
  });
  return cards.slice(0, 12);
}

export function makeSummaryText(entries: Entry[]): string {
  const done = entries.filter((e) => !e.pending);
  const maxDay =
    entries
      .map((e) => Number(e.phase1Day))
      .filter(Number.isFinite)
      .sort((a, b) => b - a)[0] || "unknown";
  const groupLines = (list: Entry[]) => {
    const groups = groupByCategory(list);
    return (
      Object.entries(groups)
        .map(([cat, group]) => `${cat}: ${group.map((e) => e.foods).join("; ")}`)
        .join("\n") || "None logged."
    );
  };
  const flaggedReasons =
    done
      .filter((e) => e.verdict === "❌ Flagged")
      .map(
        (e) =>
          `- ${e.foods} (${e.category}): ${e.giResponse}, urgency ${e.urgency}/10, stool ${e.stool}, bloating ${e.bloating}. ${e.notes || e.otherSymptoms || "No note."}`,
      )
      .join("\n") || "None logged.";
  const retestReasons =
    done
      .filter(
        (e) =>
          e.verdict === "⚠️ Retest" || e.verdict === "⚠️ Context-Dependent",
      )
      .map(
        (e) =>
          `- ${e.foods} (${e.category}): ${e.verdict}. Context: ${e.fat} fat, ${e.prepMethod || "unspecified prep"}, sleep ${e.sleep}, stress ${e.stress}, HRV ${e.hrv}. ${e.notes || e.otherSymptoms || "No note."}`,
      )
      .join("\n") || "None logged.";
  const patterns =
    makePatternCards(done)
      .slice(0, 3)
      .map((c) => `- ${c.text}`)
      .join("\n") || "No patterns yet; need 2+ supporting data points.";
  const poorFairSleep = done.filter((e) => ["Poor", "Fair"].includes(e.sleep));
  const goodGreatSleep = done.filter((e) =>
    ["Good", "Great"].includes(e.sleep),
  );
  return `ELIMINATION REINTRODUCTION SUMMARY

Current phase: Phase 1 reintroduction
Current Phase 1 day number: ${maxDay}
Total entries: ${entries.length}
Completed responses: ${done.length}
Pending responses: ${entries.filter((e) => e.pending).length}

CLEARED FOODS GROUPED BY CATEGORY
${groupLines(done.filter((e) => e.verdict === "✅ Cleared"))}

FLAGGED FOODS WITH REASON
${flaggedReasons}

RETEST / CONTEXT-DEPENDENT FOODS
${retestReasons}

TOP IDENTIFIED PATTERNS
${patterns}

BIOMETRIC NOTES
Poor/fair sleep reaction rate: ${reactionRate(poorFairSleep)}%
Good/great sleep reaction rate: ${reactionRate(goodGreatSleep)}%
High/extreme stress reaction count: ${done.filter((e) => ["High", "Extreme"].includes(e.stress) && hasReaction(e)).length}
Below-baseline HRV reaction count: ${done.filter((e) => e.hrv === "Below baseline" && hasReaction(e)).length}

OPEN QUESTIONS / UNRESOLVED RETESTS
${
  done
    .filter(
      (e) =>
        e.verdict === "⚠️ Retest" || e.verdict === "⚠️ Context-Dependent",
    )
    .map(
      (e) =>
        `- Retest ${e.foods} under cleaner conditions or adjusted quantity/fat/prep context.`,
    )
    .join("\n") || "None currently."
}`;
}
