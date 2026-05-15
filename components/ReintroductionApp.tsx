"use client";

import { useEffect, useState } from "react";
import type { Entry, TabId } from "@/lib/types";
import {
  PROGRAM_PHASES,
  PROTOCOL_WEEKS,
} from "@/lib/data";
import {
  saveEntries,
  saveProtocolProgress,
  loadEntries,
  loadProtocolProgress,
} from "@/lib/storage";
import { todayString } from "@/lib/utils";
import { ExportPanel } from "./reintro/ExportPanel";
import { HistoryPanel } from "./reintro/HistoryPanel";
import { HomePanel } from "./reintro/HomePanel";
import { InsightsPanel } from "./reintro/InsightsPanel";
import { LogPanel } from "./reintro/LogPanel";
import { ProtocolContextSections } from "./reintro/ProtocolContextSections";
import { ProtocolPanel } from "./reintro/ProtocolPanel";

const TABS: { id: TabId; label: string }[] = [
  { id: "home", label: "HOME" },
  { id: "protocol", label: "PROTOCOL" },
  { id: "log", label: "TRACKER" },
  { id: "history", label: "HISTORY" },
  { id: "insights", label: "INSIGHTS" },
  { id: "export", label: "EXPORT" },
];

export function ReintroductionApp() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [hydrated, setHydrated] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const [openHomePhases, setOpenHomePhases] = useState<Set<string>>(
    () => new Set(["phase-1-reintro"]),
  );
  const [openProtocolWeeks, setOpenProtocolWeeks] = useState<Set<string>>(
    () => new Set(PROTOCOL_WEEKS.filter((w) => w.defaultOpen).map((w) => w.id)),
  );
  const [openId, setOpenId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editDraft, setEditDraft] = useState<Entry | null>(null);
  const [logSaved, setLogSaved] = useState(false);

  const [qDate, setQDate] = useState("");
  const [qDay, setQDay] = useState("");
  const [qFoods, setQFoods] = useState("");
  const [qCategory, setQCategory] = useState("Eggs");
  const [qFat, setQFat] = useState("Medium");
  const [qPrep, setQPrep] = useState("");
  const [qTime, setQTime] = useState("");
  const [qSleep, setQSleep] = useState("Good");
  const [qStress, setQStress] = useState("Moderate");
  const [qHrv, setQHrv] = useState("At baseline");

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- mount-only localStorage hydration */
    setEntries(loadEntries());
    setProgress(loadProtocolProgress());
    setQDate(todayString());
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveEntries(entries);
  }, [entries, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveProtocolProgress(progress);
  }, [progress, hydrated]);

  const completed = entries.filter((e) => !e.pending);
  const pendingCount = entries.filter((e) => e.pending).length;
  const clearedCount = completed.filter((e) => e.verdict === "✅ Cleared").length;
  const flaggedCount = completed.filter((e) => e.verdict === "❌ Flagged").length;

  const historyTabLabel = pendingCount ? `HISTORY (${pendingCount})` : "HISTORY";

  const logMeal = () => {
    if (!qFoods.trim() || !qCategory || !qFat || !qTime) return;
    setEntries((prev) => [
      {
        id: Date.now(),
        date: qDate || todayString(),
        phase1Day: qDay,
        foods: qFoods.trim(),
        category: qCategory,
        prepMethod: qPrep,
        timeEaten: qTime,
        fat: qFat,
        sleep: qSleep,
        stress: qStress,
        hrv: qHrv,
        pending: true,
        timeToResponse: "",
        giResponse: "None",
        urgency: 0,
        stool: "Normal",
        energy: "Stable",
        clarity: "Normal",
        bloating: "None",
        otherSymptoms: "",
        verdict: "✅ Cleared",
        notes: "",
      },
      ...prev,
    ]);
    setQFoods("");
    setQPrep("");
    setQDay("");
    setQTime("");
    setLogSaved(true);
    setTimeout(() => setLogSaved(false), 1600);
    setActiveTab("history");
  };

  const toggleHomePhase = (phaseId: string) => {
    setOpenHomePhases((prev) => {
      const next = new Set(prev);
      if (next.has(phaseId)) next.delete(phaseId);
      else next.add(phaseId);
      return next;
    });
  };

  const toggleWeek = (weekId: string) => {
    setOpenProtocolWeeks((prev) => {
      const next = new Set(prev);
      if (next.has(weekId)) next.delete(weekId);
      else next.add(weekId);
      return next;
    });
  };

  const setWeekDone = (weekId: string, checked: boolean) => {
    const week = PROTOCOL_WEEKS.find((w) => w.id === weekId);
    if (!week) return;
    setProgress((prev) => {
      const next = { ...prev };
      week.days.forEach((day) => {
        next[day.id] = checked;
      });
      return next;
    });
  };

  const toggleProtocolDay = (dayId: string, checked: boolean) => {
    setProgress((prev) => ({ ...prev, [dayId]: checked }));
  };

  if (!hydrated) {
    return (
      <div className="header">
        <div className="header-label">LOADING</div>
      </div>
    );
  }

  return (
    <>
      <div className="header">
        <div className="header-label">GARRETT — PHASE 1</div>
        <h1>REINTRODUCTION INTELLIGENCE</h1>
        <div className="header-stats">
          {entries.length} TOTAL · {pendingCount} PENDING · {clearedCount} CLEARED ·{" "}
          {flaggedCount} FLAGGED
        </div>
      </div>

      <div className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.id === "history" ? historyTabLabel : tab.label}
          </button>
        ))}
      </div>

      <div className="content">
        <div className={`panel ${activeTab === "home" ? "active" : ""}`}>
          <HomePanel
            phases={PROGRAM_PHASES}
            openIds={openHomePhases}
            onTogglePhase={toggleHomePhase}
            onProtocol={() => setActiveTab("protocol")}
            onTracker={() => setActiveTab("log")}
          />
        </div>

        <div className={`panel ${activeTab === "protocol" ? "active" : ""}`}>
          <ProtocolPanel
            weeks={PROTOCOL_WEEKS}
            progress={progress}
            openWeekIds={openProtocolWeeks}
            onToggleWeek={toggleWeek}
            onSetWeekDone={setWeekDone}
            onToggleDay={toggleProtocolDay}
          />
          <ProtocolContextSections />
        </div>

        <div className={`panel ${activeTab === "log" ? "active" : ""}`}>
          <LogPanel
            qDate={qDate}
            setQDate={setQDate}
            qDay={qDay}
            setQDay={setQDay}
            qFoods={qFoods}
            setQFoods={setQFoods}
            qCategory={qCategory}
            setQCategory={setQCategory}
            qFat={qFat}
            setQFat={setQFat}
            qPrep={qPrep}
            setQPrep={setQPrep}
            qTime={qTime}
            setQTime={setQTime}
            qSleep={qSleep}
            setQSleep={setQSleep}
            qStress={qStress}
            setQStress={setQStress}
            qHrv={qHrv}
            setQHrv={setQHrv}
            logSaved={logSaved}
            onSubmit={logMeal}
          />
        </div>

        <div className={`panel ${activeTab === "history" ? "active" : ""}`}>
          <HistoryPanel
            entries={entries}
            openId={openId}
            onOpenIdChange={setOpenId}
            editingId={editingId}
            onEditingIdChange={setEditingId}
            editDraft={editDraft}
            onEditDraftChange={setEditDraft}
            onSaveResponse={(saved) =>
              setEntries((prev) => prev.map((e) => (e.id === saved.id ? saved : e)))
            }
            onDeleteEntry={(id) =>
              setEntries((prev) => prev.filter((e) => e.id !== id))
            }
          />
        </div>

        <div className={`panel ${activeTab === "insights" ? "active" : ""}`}>
          <InsightsPanel done={completed} />
        </div>

        <div className={`panel ${activeTab === "export" ? "active" : ""}`}>
          <ExportPanel entries={entries} />
        </div>
      </div>

      <div className="footer">
        <span>LEADLOCKR</span>
        <span>NO-GALLBLADDER AWARE</span>
      </div>
    </>
  );
}
