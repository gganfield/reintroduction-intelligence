"use client";

import type { Entry } from "@/lib/types";
import {
  groupByCategory,
  hasReaction,
  makePatternCards,
  minutesFromResponse,
  reactionRate,
} from "@/lib/utils";

export function InsightsPanel({ done }: { done: Entry[] }) {
  const cleared = done.filter((e) => e.verdict === "✅ Cleared");
  const flagged = done.filter((e) => e.verdict === "❌ Flagged");
  const retest = done.filter(
    (e) => e.verdict === "⚠️ Retest" || e.verdict === "⚠️ Context-Dependent",
  );
  const cards = makePatternCards(done);

  const poorFair = done.filter((e) => ["Poor", "Fair"].includes(e.sleep));
  const goodGreat = done.filter((e) => ["Good", "Great"].includes(e.sleep));
  const highStress = done.filter((e) => ["High", "Extreme"].includes(e.stress));
  const groups = groupByCategory(done);

  const timingRows = Object.entries(groups)
    .map(([category, group]) => {
      const times = group
        .map((e) => minutesFromResponse(e.timeToResponse))
        .filter((n): n is number => n !== null);
      if (!times.length) return null;
      const avg = Math.round(times.reduce((s, n) => s + n, 0) / times.length);
      return (
        <div key={category} className="food-group">
          <div className="food-group-name" style={{ color: "#d97706" }}>
            {category}
          </div>
          <div className="food-group-items">
            {avg} min average response · {group.filter(hasReaction).length}/{group.length}{" "}
            reactions
          </div>
        </div>
      );
    })
    .filter(Boolean);

  return (
    <div>
      <FoodGroupSection
        title="CLEARED FOODS LIST"
        list={cleared}
        color="#4ade80"
        empty="NO CLEARED FOODS YET"
      />
      <FoodGroupSection
        title="FLAGGED FOODS LIST"
        list={flagged}
        color="#f87171"
        empty="NO FLAGGED FOODS YET"
      />
      <FoodGroupSection
        title="RETEST / CONTEXT-DEPENDENT"
        list={retest}
        color="#fbbf24"
        empty="NO RETEST ITEMS YET"
      />
      <div className="insight-section">
        <div className="summary-group-title" style={{ color: "#d97706" }}>
          PATTERN CARDS
        </div>
        {cards.length ? (
          cards.map((card) => (
            <div key={`${card.meta}-${card.text}`} className="pattern-card">
              <div className="pattern-body">{card.text}</div>
              <div className="pattern-meta">{card.meta}</div>
            </div>
          ))
        ) : (
          <div className="empty-state">NEED 2+ SUPPORTING DATA POINTS</div>
        )}
      </div>
      <div className="insight-section">
        <div className="summary-group-title" style={{ color: "#d97706" }}>
          BIOMETRIC CORRELATION
        </div>
        <p className="pattern-body">
          Poor/fair sleep reaction rate: {reactionRate(poorFair)}% · Good/great sleep reaction
          rate: {reactionRate(goodGreat)}%
        </p>
        <p className="pattern-body">
          High/extreme stress reactions:{" "}
          {highStress.filter(hasReaction).length} of {highStress.length}
        </p>
      </div>
      <div className="insight-section">
        <div className="summary-group-title" style={{ color: "#d97706" }}>
          TIMING ANALYSIS
        </div>
        <div className="food-list">
          {timingRows.length ? timingRows : (
            <div className="empty-state">NO TIMING DATA YET</div>
          )}
        </div>
      </div>
    </div>
  );
}

function FoodGroupSection({
  title,
  list,
  color,
  empty,
}: {
  title: string;
  list: Entry[];
  color: string;
  empty: string;
}) {
  const groups = groupByCategory(list);
  return (
    <div className="insight-section">
      <div className="summary-group-title" style={{ color }}>
        {title}
      </div>
      <div className="food-list">
        {Object.keys(groups).length ? (
          Object.entries(groups).map(([category, group]) => (
            <div key={category} className="food-group">
              <div className="food-group-name" style={{ color }}>
                {category}
              </div>
              <div className="food-group-items">
                {group.map((entry, idx) => (
                  <span key={entry.id}>
                    {idx > 0 ? (
                      <>
                        <br />
                      </>
                    ) : null}
                    {entry.foods}
                  </span>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">{empty}</div>
        )}
      </div>
    </div>
  );
}
