"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookText,
  Compass,
  Download,
  History as HistoryIcon,
  LayoutDashboard,
  ListChecks,
  Sparkles,
} from "lucide-react";
import type { Entry, TabId } from "@/lib/types";
import { PROGRAM_PHASES, PROTOCOL_WEEKS } from "@/lib/data";
import { findCurrentProtocolDay } from "@/lib/protocol";
import {
  hydrateAppState,
  saveEntries,
  saveProtocolProgress,
} from "@/lib/storage";
import { todayString } from "@/lib/utils";
import { AppShell, type NavItem } from "./reintro/shell/AppShell";
import { ToastProvider, useToast } from "./reintro/ui/Toast";
import { DashboardPanel } from "./reintro/panels/DashboardPanel";
import { RoadmapPanel } from "./reintro/panels/RoadmapPanel";
import { ProtocolPanel } from "./reintro/panels/ProtocolPanel";
import { LogPanel } from "./reintro/panels/LogPanel";
import { HistoryPanel } from "./reintro/panels/HistoryPanel";
import { InsightsPanel } from "./reintro/panels/InsightsPanel";
import { ExportPanel } from "./reintro/panels/ExportPanel";

export function ReintroductionApp() {
  return (
    <ToastProvider>
      <Inner />
    </ToastProvider>
  );
}

function Inner() {
  const toast = useToast();
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [hydrated, setHydrated] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  const [openHomePhases, setOpenHomePhases] = useState<Set<string>>(
    () => new Set(["phase-1-reintro"]),
  );
  const [openProtocolWeeks, setOpenProtocolWeeks] = useState<Set<string>>(
    () => new Set(["root-vegetables"]),
  );
  const openedCurrentWeek = useRef(false);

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
    const { entries: loadedEntries, progress: loadedProgress, didBootstrap } =
      hydrateAppState();
    setEntries(loadedEntries);
    setProgress(loadedProgress);
    setQDate(todayString());
    const current = findCurrentProtocolDay(PROTOCOL_WEEKS, loadedProgress);
    if (current?.globalDay) setQDay(String(current.globalDay));
    setHydrated(true);
    if (didBootstrap) {
      if (current?.food) {
        setQFoods(current.food);
        if (current.weekId === "root-vegetables") setQCategory("Root Vegetables");
      }
      toast.success(
        "Caught up to Day 36",
        "Days 1–35 marked cleared in protocol and history. Sweet potato is today.",
      );
    }
    /* eslint-enable react-hooks/set-state-in-effect */
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only hydration
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveEntries(entries);
  }, [entries, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveProtocolProgress(progress);
  }, [progress, hydrated]);

  useEffect(() => {
    if (!hydrated || openedCurrentWeek.current) return;
    const current = findCurrentProtocolDay(PROTOCOL_WEEKS, progress);
    if (current) {
      setOpenProtocolWeeks(new Set([current.weekId]));
      openedCurrentWeek.current = true;
    }
  }, [hydrated, progress]);

  useEffect(() => {
    if (!hydrated) return;
    const current = findCurrentProtocolDay(PROTOCOL_WEEKS, progress);
    if (!current?.globalDay) return;
    if (!qDay) setQDay(String(current.globalDay));
  }, [hydrated, progress, qDay]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement | null)?.matches?.("input, textarea, select"))
        return;
      const k = e.key.toLowerCase();
      if (k === "g") {
        const handler = (e2: KeyboardEvent) => {
          const k2 = e2.key.toLowerCase();
          const map: Record<string, TabId> = {
            d: "home",
            r: "roadmap",
            p: "protocol",
            l: "log",
            h: "history",
            i: "insights",
            e: "export",
          };
          if (map[k2]) {
            e2.preventDefault();
            setActiveTab(map[k2]);
          }
          window.removeEventListener("keydown", handler);
        };
        window.addEventListener("keydown", handler, { once: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const completed = entries.filter((e) => !e.pending);
  const pendingCount = entries.filter((e) => e.pending).length;
  const clearedCount = completed.filter((e) => e.verdict === "✅ Cleared").length;
  const flaggedCount = completed.filter(
    (e) => e.verdict === "❌ Flagged",
  ).length;

  const NAV: NavItem[] = [
    { id: "home", label: "Today", icon: LayoutDashboard, description: "Your daily dashboard" },
    { id: "roadmap", label: "Roadmap", icon: Compass, description: "Four-phase program map" },
    { id: "protocol", label: "Protocol", icon: ListChecks, description: "Phase 1 daily checklist" },
    { id: "log", label: "Log", icon: BookText, description: "Capture a meal" },
    {
      id: "history",
      label: "History",
      icon: HistoryIcon,
      description: "All entries with filters",
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    { id: "insights", label: "Insights", icon: Sparkles, description: "Patterns & correlations" },
    { id: "export", label: "Export", icon: Download, description: "Claude-ready summary" },
  ];

  const logMeal = () => {
    if (!qFoods.trim() || !qCategory || !qFat || !qTime) return;
    const current = findCurrentProtocolDay(PROTOCOL_WEEKS, progress);
    const phase1Day =
      qDay.trim() ||
      (current?.globalDay ? String(current.globalDay) : "");
    setEntries((prev) => [
      {
        id: Date.now(),
        date: qDate || todayString(),
        phase1Day,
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
    if (current?.globalDay) setQDay(String(current.globalDay));
    else setQDay("");
    setQTime("");
    setLogSaved(true);
    toast.success(
      "Logged & pending response",
      "Add the body response when you know — go to History to fill it in.",
    );
    setTimeout(() => setLogSaved(false), 2000);
    setActiveTab("history");
  };

  const useNow = () => {
    const d = new Date();
    setQDate(todayString());
    setQTime(
      `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`,
    );
  };

  const toggleHomePhase = (phaseId: string) => {
    setOpenHomePhases((prev) => {
      const next = new Set(prev);
      if (next.has(phaseId)) next.delete(phaseId);
      else next.add(phaseId);
      return next;
    });
  };
  const expandAllPhases = () => {
    setOpenHomePhases(new Set(PROGRAM_PHASES.map((p) => p.id)));
  };
  const collapseAllPhases = () => setOpenHomePhases(new Set());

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

  const goHistory = (id?: number) => {
    if (id !== undefined) setOpenId(id);
    setActiveTab("history");
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-400 mb-2">
            Loading
          </div>
          <div className="h-1 w-32 rounded-full overflow-hidden bg-white/5 mx-auto">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-amber-600 shimmer"
              style={{ width: "60%" }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <AppShell
      active={activeTab}
      onChange={setActiveTab}
      items={NAV}
      totalEntries={entries.length}
      pendingCount={pendingCount}
      clearedCount={clearedCount}
      flaggedCount={flaggedCount}
    >
      {activeTab === "home" ? (
        <DashboardPanel
          entries={entries}
          phases={PROGRAM_PHASES}
          weeks={PROTOCOL_WEEKS}
          progress={progress}
          goToLog={() => setActiveTab("log")}
          goToProtocol={() => setActiveTab("protocol")}
          goToHistory={goHistory}
          goToInsights={() => setActiveTab("insights")}
        />
      ) : null}
      {activeTab === "roadmap" ? (
        <RoadmapPanel
          phases={PROGRAM_PHASES}
          openIds={openHomePhases}
          onTogglePhase={toggleHomePhase}
          onExpandAll={expandAllPhases}
          onCollapseAll={collapseAllPhases}
        />
      ) : null}
      {activeTab === "protocol" ? (
        <ProtocolPanel
          weeks={PROTOCOL_WEEKS}
          progress={progress}
          openWeekIds={openProtocolWeeks}
          onToggleWeek={toggleWeek}
          onSetWeekDone={setWeekDone}
          onToggleDay={toggleProtocolDay}
        />
      ) : null}
      {activeTab === "log" ? (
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
          onUseNow={useNow}
        />
      ) : null}
      {activeTab === "history" ? (
        <HistoryPanel
          entries={entries}
          openId={openId}
          onOpenIdChange={setOpenId}
          editingId={editingId}
          onEditingIdChange={setEditingId}
          editDraft={editDraft}
          onEditDraftChange={setEditDraft}
          onSaveResponse={(saved) => {
            setEntries((prev) =>
              prev.map((e) => (e.id === saved.id ? saved : e)),
            );
            toast.success(
              "Response saved",
              `${saved.foods.slice(0, 60)}${saved.foods.length > 60 ? "…" : ""}`,
            );
          }}
          onDeleteEntry={(id) => {
            setEntries((prev) => prev.filter((e) => e.id !== id));
            toast.warn("Entry deleted");
          }}
        />
      ) : null}
      {activeTab === "insights" ? (
        <InsightsPanel entries={entries} done={completed} />
      ) : null}
      {activeTab === "export" ? <ExportPanel entries={entries} /> : null}
    </AppShell>
  );
}
