"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  Activity,
  AlertTriangle,
  Calendar,
  ChevronDown,
  ChevronUp,
  Filter,
  Pencil,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { Entry } from "@/lib/types";
import {
  BLOAT_LEVELS,
  CATEGORIES,
  CLARITY_LEVELS,
  ENERGY_COLORS,
  ENERGY_LEVELS,
  FAT_LEVELS,
  GI_COLORS,
  GI_LEVELS,
  HRV_LEVELS,
  SLEEP_LEVELS,
  STOOL_LEVELS,
  STRESS_LEVELS,
  VERDICT_COLORS,
  VERDICTS,
} from "@/lib/data";
import { Card, CardHeader } from "../ui/Card";
import { Pill } from "../ui/Pill";
import { Field, PillToggle, Select } from "../ui/Field";
import { Button } from "../ui/Button";
import { EmptyState } from "../ui/EmptyState";
import { categoryMeta, VERDICT_LABEL_SHORT } from "@/lib/categoryMeta";
import { formatRelativeDay, formatTime, parseISODate } from "@/lib/format";
import { cn } from "@/lib/cn";

type Props = {
  entries: Entry[];
  onSaveResponse: (draft: Entry) => void;
  onDeleteEntry: (id: number) => void;
  openId: number | null;
  onOpenIdChange: (id: number | null) => void;
  editingId: number | null;
  onEditingIdChange: (id: number | null) => void;
  editDraft: Entry | null;
  onEditDraftChange: (draft: Entry | null) => void;
};

export function HistoryPanel({
  entries,
  onSaveResponse,
  onDeleteEntry,
  openId,
  onOpenIdChange,
  editingId,
  onEditingIdChange,
  editDraft,
  onEditDraftChange,
}: Props) {
  const [filterVerdict, setFilterVerdict] = useState("All Verdicts");
  const [filterCategory, setFilterCategory] = useState("All Categories");
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const list = useMemo(
    () =>
      entries
        .filter((entry) => {
          if (filterVerdict !== "All Verdicts") {
            if (filterVerdict === "Pending" && !entry.pending) return false;
            if (filterVerdict !== "Pending" && entry.verdict !== filterVerdict)
              return false;
          }
          if (
            filterCategory !== "All Categories" &&
            entry.category !== filterCategory
          )
            return false;
          if (filterFrom && entry.date < filterFrom) return false;
          if (filterTo && entry.date > filterTo) return false;
          if (search) {
            const q = search.toLowerCase();
            const blob = `${entry.foods} ${entry.notes} ${entry.otherSymptoms} ${entry.category} ${entry.prepMethod}`.toLowerCase();
            if (!blob.includes(q)) return false;
          }
          return true;
        })
        .sort((a, b) =>
          `${b.date} ${b.timeEaten}`.localeCompare(`${a.date} ${a.timeEaten}`),
        ),
    [entries, filterVerdict, filterCategory, filterFrom, filterTo, search],
  );

  const grouped = useMemo(() => {
    const map = new Map<string, Entry[]>();
    list.forEach((e) => {
      const arr = map.get(e.date) ?? [];
      arr.push(e);
      map.set(e.date, arr);
    });
    return [...map.entries()];
  }, [list]);

  const pendingCount = entries.filter((e) => e.pending).length;

  const filtersActive =
    filterVerdict !== "All Verdicts" ||
    filterCategory !== "All Categories" ||
    filterFrom ||
    filterTo ||
    search;

  return (
    <div className="space-y-5 fade-up">
      <Card>
        <CardHeader
          eyebrow="Log history"
          title={
            <span>
              {list.length} entr{list.length === 1 ? "y" : "ies"}
              {pendingCount ? (
                <span className="ml-2">
                  <Pill tone="warn" size="sm">
                    {pendingCount} pending
                  </Pill>
                </span>
              ) : null}
            </span>
          }
          action={
            <div className="flex gap-1.5">
              {filtersActive ? (
                <Button
                  variant="subtle"
                  size="sm"
                  leadingIcon={<X size={12} />}
                  onClick={() => {
                    setFilterVerdict("All Verdicts");
                    setFilterCategory("All Categories");
                    setFilterFrom("");
                    setFilterTo("");
                    setSearch("");
                  }}
                >
                  Clear
                </Button>
              ) : null}
              <Button
                variant="ghost"
                size="sm"
                leadingIcon={<Filter size={12} />}
                onClick={() => setShowFilters((v) => !v)}
              >
                {showFilters ? "Hide filters" : "Filters"}
              </Button>
            </div>
          }
        />
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-tertiary pointer-events-none"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search foods, notes, symptoms, prep…"
            className="!pl-9"
          />
        </div>
        {showFilters ? (
          <div className="mt-4 grid sm:grid-cols-2 gap-3 fade-up">
            <Field label="Verdict">
              <Select
                value={filterVerdict}
                options={["Pending", ...VERDICTS]}
                includeAll="Verdicts"
                onChange={setFilterVerdict}
              />
            </Field>
            <Field label="Category">
              <Select
                value={filterCategory}
                options={CATEGORIES}
                includeAll="Categories"
                onChange={setFilterCategory}
              />
            </Field>
            <Field label="From">
              <input
                type="date"
                value={filterFrom}
                onChange={(e) => setFilterFrom(e.target.value)}
              />
            </Field>
            <Field label="To">
              <input
                type="date"
                value={filterTo}
                onChange={(e) => setFilterTo(e.target.value)}
              />
            </Field>
          </div>
        ) : null}
      </Card>

      {list.length === 0 ? (
        <EmptyState
          icon={<Activity size={20} />}
          title={entries.length === 0 ? "Nothing logged yet" : "No matching entries"}
          description={
            entries.length === 0
              ? "Once you log meals, they'll show up here grouped by day."
              : "Try clearing filters or searching a different term."
          }
        />
      ) : (
        <div className="space-y-6">
          {grouped.map(([date, dayEntries]) => (
            <div key={date}>
              <div className="flex items-center gap-2 mb-3 px-1">
                <Calendar size={13} className="text-amber-400/80" />
                <h3 className="font-display text-base text-ink-primary">
                  {formatRelativeDay(date)}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary">
                  {parseISODate(date)?.toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary">
                  {dayEntries.length} log{dayEntries.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="space-y-2.5">
                {dayEntries.map((entry) => (
                  <HistoryEntryCard
                    key={entry.id}
                    entry={entry}
                    isOpen={openId === entry.id}
                    isEditing={editingId === entry.id}
                    draft={editingId === entry.id ? editDraft : null}
                    onToggle={() =>
                      onOpenIdChange(openId === entry.id ? null : entry.id)
                    }
                    onStartEdit={() => {
                      onEditingIdChange(entry.id);
                      onOpenIdChange(entry.id);
                      onEditDraftChange({ ...entry });
                    }}
                    onCancelEdit={() => {
                      onEditingIdChange(null);
                      onEditDraftChange(null);
                    }}
                    onDraftChange={onEditDraftChange}
                    onSave={() => {
                      if (!editDraft || editDraft.id !== entry.id) return;
                      onSaveResponse({ ...editDraft, pending: false });
                      onEditingIdChange(null);
                      onEditDraftChange(null);
                      onOpenIdChange(entry.id);
                    }}
                    onDelete={() => {
                      onDeleteEntry(entry.id);
                      onEditingIdChange(null);
                      onEditDraftChange(null);
                      if (openId === entry.id) onOpenIdChange(null);
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function HistoryEntryCard({
  entry,
  isOpen,
  isEditing,
  draft,
  onToggle,
  onStartEdit,
  onCancelEdit,
  onDraftChange,
  onSave,
  onDelete,
}: {
  entry: Entry;
  isOpen: boolean;
  isEditing: boolean;
  draft: Entry | null;
  onToggle: () => void;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onDraftChange: (d: Entry | null) => void;
  onSave: () => void;
  onDelete: () => void;
}) {
  const meta = categoryMeta(entry.category);
  const Icon = meta.icon;
  const stripeColor = entry.pending
    ? "rgba(255,255,255,0.12)"
    : VERDICT_COLORS[entry.verdict] || "rgba(255,255,255,0.12)";

  return (
    <article
      className={cn(
        "relative card-surface overflow-hidden transition-all",
        isOpen && "ring-1 ring-white/10",
      )}
    >
      <span
        aria-hidden
        className="absolute left-0 top-0 h-full w-1"
        style={{ background: stripeColor }}
      />
      <div className="flex items-stretch">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="flex-1 text-left p-4 sm:p-5 pl-5 sm:pl-6 flex items-start gap-3 min-w-0"
        >
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
            style={{
              background: meta.soft,
              color: meta.color,
              boxShadow: `inset 0 0 0 1px ${meta.ring}`,
            }}
          >
            <Icon size={16} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary">
                Day {entry.phase1Day || "—"} · {formatTime(entry.timeEaten)}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                · {entry.category}
              </span>
            </div>
            <div className="text-[14px] text-ink-primary leading-snug">
              {entry.foods}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {entry.pending ? (
                <Pill size="sm" tone="warn">
                  Pending response
                </Pill>
              ) : (
                <>
                  <Pill
                    size="sm"
                    tone={
                      entry.verdict === "✅ Cleared"
                        ? "good"
                        : entry.verdict === "❌ Flagged"
                          ? "bad"
                          : "warn"
                    }
                  >
                    {VERDICT_LABEL_SHORT[entry.verdict] ?? entry.verdict}
                  </Pill>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.18em] inline-flex items-center gap-1"
                    style={{ color: GI_COLORS[entry.giResponse] }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: GI_COLORS[entry.giResponse] }}
                    />
                    GI {entry.giResponse}
                  </span>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.18em] inline-flex items-center gap-1"
                    style={{ color: ENERGY_COLORS[entry.energy] }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: ENERGY_COLORS[entry.energy] }}
                    />
                    Energy {entry.energy}
                  </span>
                </>
              )}
              <Pill size="sm" tone="neutral">
                {entry.fat} fat
              </Pill>
            </div>
          </div>
          <div className="text-ink-tertiary shrink-0 self-center">
            {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </button>
        <div className="flex flex-col items-stretch border-l border-white/5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (isEditing) onCancelEdit();
              else onStartEdit();
            }}
            className="px-3.5 flex flex-col items-center justify-center gap-0.5 hover:bg-white/[0.03] transition-colors text-ink-tertiary hover:text-amber-300"
            aria-label={isEditing ? "Cancel edit" : entry.pending ? "Add response" : "Edit"}
          >
            {isEditing ? <X size={14} /> : <Pencil size={14} />}
            <span className="font-mono text-[8px] tracking-[0.2em]">
              {isEditing ? "CANCEL" : entry.pending ? "RESPOND" : "EDIT"}
            </span>
          </button>
        </div>
      </div>
      {isOpen && !isEditing ? (
        <div className="border-t border-white/5 p-4 sm:p-5 sm:pl-6 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-[13px] text-ink-secondary fade-up">
          <DetailRow label="Prep">{entry.prepMethod || "—"}</DetailRow>
          <DetailRow label="Time to response">
            {entry.timeToResponse || "—"}
          </DetailRow>
          <DetailRow label="Stool">{entry.stool}</DetailRow>
          <DetailRow label="Bloating">{entry.bloating}</DetailRow>
          <DetailRow label="Urgency">
            <UrgencyBar value={Number(entry.urgency) || 0} />
          </DetailRow>
          <DetailRow label="Clarity">{entry.clarity}</DetailRow>
          <DetailRow label="Sleep">{entry.sleep}</DetailRow>
          <DetailRow label="Stress">{entry.stress}</DetailRow>
          <DetailRow label="HRV">{entry.hrv}</DetailRow>
          {entry.otherSymptoms ? (
            <DetailRow label="Symptoms" full>
              {entry.otherSymptoms}
            </DetailRow>
          ) : null}
          {entry.notes ? (
            <DetailRow label="Notes" full>
              {entry.notes}
            </DetailRow>
          ) : null}
        </div>
      ) : null}
      {isEditing && draft ? (
        <EditEntryForm
          draft={draft}
          onChange={onDraftChange}
          onSave={onSave}
          onDelete={onDelete}
        />
      ) : null}
    </article>
  );
}

function DetailRow({
  label,
  children,
  full,
}: {
  label: string;
  children: ReactNode;
  full?: boolean;
}) {
  return (
    <div className={cn("flex items-baseline gap-2", full && "sm:col-span-2")}>
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-tertiary min-w-[80px]">
        {label}
      </span>
      <span className="text-ink-primary text-[13px]">{children}</span>
    </div>
  );
}

function UrgencyBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(10, value)) / 10;
  const tone =
    value >= 7 ? "#f87171" : value >= 4 ? "#fbbf24" : "#34d399";
  return (
    <span className="inline-flex items-center gap-2 align-middle">
      <span className="relative h-1.5 w-24 rounded-full overflow-hidden bg-white/[0.06]">
        <span
          className="absolute inset-y-0 left-0 rounded-full transition-all"
          style={{ width: `${pct * 100}%`, background: tone }}
        />
      </span>
      <span className="tnum font-mono text-[12px]" style={{ color: tone }}>
        {value}/10
      </span>
    </span>
  );
}

function EditEntryForm({
  draft,
  onChange,
  onSave,
  onDelete,
}: {
  draft: Entry;
  onChange: (d: Entry | null) => void;
  onSave: () => void;
  onDelete: () => void;
}) {
  const patch = (partial: Partial<Entry>) => onChange({ ...draft, ...partial });

  return (
    <div className="border-t border-white/5 p-4 sm:p-5 sm:pl-6 fade-up">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle size={14} className="text-amber-400" />
        <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-amber-300">
          Stage 2 · Capture the response
        </div>
      </div>
      <div className="space-y-4">
        <Field label="Foods + quantities">
          <textarea
            rows={2}
            value={draft.foods}
            onChange={(e) => patch({ foods: e.target.value })}
          />
        </Field>
        <div className="grid sm:grid-cols-2 gap-3">
          <Field label="Category">
            <Select
              value={draft.category}
              options={CATEGORIES}
              onChange={(v) => patch({ category: v })}
            />
          </Field>
          <Field label="Prep method">
            <input
              value={draft.prepMethod}
              onChange={(e) => patch({ prepMethod: e.target.value })}
            />
          </Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <Field label="Fat content">
            <PillToggle
              size="sm"
              value={draft.fat}
              options={FAT_LEVELS}
              onChange={(v) => patch({ fat: v })}
            />
          </Field>
          <Field label="Time to response" hint="e.g. 90 min">
            <input
              value={draft.timeToResponse}
              placeholder="e.g. 90 min"
              onChange={(e) => patch({ timeToResponse: e.target.value })}
            />
          </Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <Field label="GI response">
            <PillToggle
              size="sm"
              value={draft.giResponse}
              options={GI_LEVELS}
              onChange={(v) => patch({ giResponse: v })}
            />
          </Field>
          <Field label="Stool consistency">
            <PillToggle
              size="sm"
              value={draft.stool}
              options={STOOL_LEVELS}
              onChange={(v) => patch({ stool: v })}
            />
          </Field>
        </div>
        <Field label={`Urgency · ${Number(draft.urgency) || 0}/10`}>
          <input
            type="range"
            min={0}
            max={10}
            value={Number(draft.urgency) || 0}
            onChange={(e) => patch({ urgency: Number(e.target.value) })}
            style={{
              ["--val" as string]: ((Number(draft.urgency) || 0) / 10) * 100,
            }}
          />
        </Field>
        <div className="grid sm:grid-cols-3 gap-3">
          <Field label="Energy after">
            <Select
              value={draft.energy}
              options={ENERGY_LEVELS}
              onChange={(v) => patch({ energy: v })}
            />
          </Field>
          <Field label="Mental clarity">
            <Select
              value={draft.clarity}
              options={CLARITY_LEVELS}
              onChange={(v) => patch({ clarity: v })}
            />
          </Field>
          <Field label="Bloating">
            <Select
              value={draft.bloating}
              options={BLOAT_LEVELS}
              onChange={(v) => patch({ bloating: v })}
            />
          </Field>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <Field label="Sleep">
            <Select
              value={draft.sleep}
              options={SLEEP_LEVELS}
              onChange={(v) => patch({ sleep: v })}
            />
          </Field>
          <Field label="Stress">
            <Select
              value={draft.stress}
              options={STRESS_LEVELS}
              onChange={(v) => patch({ stress: v })}
            />
          </Field>
          <Field label="HRV">
            <Select
              value={draft.hrv}
              options={HRV_LEVELS}
              onChange={(v) => patch({ hrv: v })}
            />
          </Field>
        </div>
        <Field label="Other symptoms" hint="optional">
          <input
            value={draft.otherSymptoms}
            placeholder="none, nausea, skin, sleep, etc."
            onChange={(e) => patch({ otherSymptoms: e.target.value })}
          />
        </Field>
        <Field label="Final verdict">
          <PillToggle
            size="sm"
            value={draft.verdict}
            options={VERDICTS}
            onChange={(v) => patch({ verdict: v })}
          />
        </Field>
        <Field label="Notes" hint="anything worth remembering">
          <textarea
            rows={3}
            value={draft.notes}
            placeholder="Context, hunches, follow-ups…"
            onChange={(e) => patch({ notes: e.target.value })}
          />
        </Field>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-white/5">
        <Button
          variant="danger"
          size="sm"
          leadingIcon={<Trash2 size={13} />}
          onClick={() => {
            if (confirm("Delete this entry? This can't be undone.")) onDelete();
          }}
        >
          Delete
        </Button>
        <Button
          variant="primary"
          size="md"
          leadingIcon={<Activity size={14} />}
          onClick={onSave}
        >
          Save response
        </Button>
      </div>
    </div>
  );
}
