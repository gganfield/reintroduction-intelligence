"use client";

import { useReducer } from "react";
import type { Entry } from "@/lib/types";
import { makeSummaryText } from "@/lib/utils";

export function ExportPanel({ entries }: { entries: Entry[] }) {
  const [, bumpRevision] = useReducer((x: number) => x + 1, 0);
  const summary = makeSummaryText(entries);

  const copySummary = async () => {
    const text = makeSummaryText(entries);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        /* ignore */
      }
    }
  };

  return (
    <>
      <div className="kicker">CLAUDE-READY SUMMARY</div>
      <p className="microcopy">
        Plain text, zero-context handoff. Copy button uses your current logged data.
      </p>
      <div className="summary-actions">
        <button type="button" className="btn-save" onClick={copySummary}>
          COPY SUMMARY
        </button>
        <button type="button" className="btn-ghost" onClick={() => bumpRevision()}>
          REFRESH
        </button>
      </div>
      <textarea className="summary-box" readOnly value={summary} />
    </>
  );
}