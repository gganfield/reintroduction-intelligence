"use client";

import { useMemo, useState } from "react";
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
  STRESS_LEVELS,
  STOOL_LEVELS,
  VERDICT_COLORS,
  VERDICTS,
} from "@/lib/data";
import { Field, SelectField } from "./FormFields";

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

  const list = useMemo(
    () =>
      entries
        .filter((entry) => {
          if (filterVerdict !== "All Verdicts") {
            if (filterVerdict === "Pending" && !entry.pending) return false;
            if (filterVerdict !== "Pending" && entry.verdict !== filterVerdict)
              return false;
          }
          if (filterCategory !== "All Categories" && entry.category !== filterCategory)
            return false;
          if (filterFrom && entry.date < filterFrom) return false;
          if (filterTo && entry.date > filterTo) return false;
          return true;
        })
        .sort((a, b) =>
          `${b.date} ${b.timeEaten}`.localeCompare(`${a.date} ${a.timeEaten}`),
        ),
    [entries, filterVerdict, filterCategory, filterFrom, filterTo],
  );

  return (
    <>
      <div className="filter-bar">
        <SelectField
          label="Verdict"
          value={filterVerdict}
          options={["Pending", ...VERDICTS]}
          includeAll="Verdicts"
          onChange={setFilterVerdict}
        />
        <SelectField
          label="Category"
          value={filterCategory}
          options={CATEGORIES}
          includeAll="Categories"
          onChange={setFilterCategory}
        />
        <Field label="From Date">
          <input type="date" value={filterFrom} onChange={(e) => setFilterFrom(e.target.value)} />
        </Field>
        <Field label="To Date">
          <input type="date" value={filterTo} onChange={(e) => setFilterTo(e.target.value)} />
        </Field>
      </div>
      {list.length === 0 ? (
        <div className="empty-state">NO MATCHING ENTRIES</div>
      ) : (
        list.map((entry) => (
          <HistoryEntryCard
            key={entry.id}
            entry={entry}
            isOpen={openId === entry.id}
            isEditing={editingId === entry.id}
            draft={editingId === entry.id ? editDraft : null}
            onToggle={() => onOpenIdChange(openId === entry.id ? null : entry.id)}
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
        ))
      )}
    </>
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
  const color = entry.pending ? "#555" : VERDICT_COLORS[entry.verdict] || "#555";

  return (
    <div className="entry" style={{ borderLeft: `2px solid ${color}` }}>
      <div className="entry-header-row">
        <button type="button" className="entry-header-main" onClick={onToggle} aria-expanded={isOpen}>
          <div>
            <div className="entry-meta">
              {entry.date} · DAY {entry.phase1Day || "—"} · {entry.timeEaten || "—"}
            </div>
            <div className="entry-foods">{entry.foods}</div>
            <div className="entry-badges">
              {entry.pending ? (
                <span className="badge" style={{ color: "#555" }}>
                  PENDING RESPONSE
                </span>
              ) : (
                <>
                  <span className="badge" style={{ color }}>
                    {entry.verdict}
                  </span>
                  <span className="badge" style={{ color: GI_COLORS[entry.giResponse] }}>
                    GI: {entry.giResponse}
                  </span>
                  <span className="badge" style={{ color: ENERGY_COLORS[entry.energy] }}>
                    ENERGY: {entry.energy}
                  </span>
                </>
              )}
              <span className="badge" style={{ color: "#777" }}>
                {entry.category}
              </span>
              <span className="badge" style={{ color: "#777" }}>
                {entry.fat} FAT
              </span>
            </div>
          </div>
        </button>
        <button
          type="button"
          className={`btn-edit ${isEditing ? "cancel" : ""}`}
          onClick={() => {
            if (isEditing) onCancelEdit();
            else onStartEdit();
          }}
        >
          {isEditing ? "CANCEL" : entry.pending ? "ADD RESPONSE" : "EDIT"}
        </button>
      </div>
      {isOpen && !isEditing && (
        <div className="detail">
          <div>
            <strong>Category:</strong> {entry.category} · <strong>Fat:</strong> {entry.fat} ·{" "}
            <strong>Prep:</strong> {entry.prepMethod || "—"}
          </div>
          <div>
            <strong>Response:</strong> {entry.timeToResponse || "—"} · urgency{" "}
            {Number(entry.urgency) || 0}/10 · stool {entry.stool} · bloating{" "}
            {entry.bloating}
          </div>
          <div>
            <strong>Clarity:</strong> {entry.clarity} · <strong>Sleep:</strong>{" "}
            {entry.sleep} · <strong>Stress:</strong> {entry.stress} · <strong>HRV:</strong>{" "}
            {entry.hrv}
          </div>
          {entry.otherSymptoms ? (
            <div>
              <strong>Symptoms:</strong> {entry.otherSymptoms}
            </div>
          ) : null}
          {entry.notes ? (
            <div>
              <strong>Notes:</strong> {entry.notes}
            </div>
          ) : null}
        </div>
      )}
      {isEditing && draft && (
        <EditForm
          draft={draft}
          onChange={onDraftChange}
          onSave={onSave}
          onDelete={onDelete}
        />
      )}
    </div>
  );
}

function EditForm({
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
    <div className="edit-form">
      <div className="edit-form-title">STAGE 2 — RESPONSE</div>
      <Field label="Foods Eaten + Quantities">
        <textarea
          rows={2}
          value={draft.foods}
          onChange={(e) => patch({ foods: e.target.value })}
        />
      </Field>
      <div className="grid-2">
        <SelectField
          label="Category Tag"
          value={draft.category}
          options={CATEGORIES}
          onChange={(v) => patch({ category: v })}
        />
        <SelectField
          label="Fat Content"
          value={draft.fat}
          options={FAT_LEVELS}
          onChange={(v) => patch({ fat: v })}
        />
      </div>
      <div className="grid-2">
        <Field label="Prep Method">
          <input
            value={draft.prepMethod}
            onChange={(e) => patch({ prepMethod: e.target.value })}
          />
        </Field>
        <Field label="Time to Response">
          <input
            value={draft.timeToResponse}
            placeholder="e.g. 90 min"
            onChange={(e) => patch({ timeToResponse: e.target.value })}
          />
        </Field>
      </div>
      <div className="grid-2">
        <SelectField
          label="GI Response"
          value={draft.giResponse}
          options={GI_LEVELS}
          onChange={(v) => patch({ giResponse: v })}
        />
        <SelectField
          label="Stool Consistency"
          value={draft.stool}
          options={STOOL_LEVELS}
          onChange={(v) => patch({ stool: v })}
        />
      </div>
      <label className="field-label">Urgency 0-10</label>
      <div className="urgency-row">
        <input
          type="range"
          min={0}
          max={10}
          value={Number(draft.urgency) || 0}
          onChange={(e) => patch({ urgency: Number(e.target.value) })}
        />
        <span className="urgency-val">{Number(draft.urgency) || 0}</span>
      </div>
      <div className="grid-3">
        <SelectField
          label="Energy After"
          value={draft.energy}
          options={ENERGY_LEVELS}
          onChange={(v) => patch({ energy: v })}
        />
        <SelectField
          label="Mental Clarity"
          value={draft.clarity}
          options={CLARITY_LEVELS}
          onChange={(v) => patch({ clarity: v })}
        />
        <SelectField
          label="Bloating"
          value={draft.bloating}
          options={BLOAT_LEVELS}
          onChange={(v) => patch({ bloating: v })}
        />
      </div>
      <div className="grid-3">
        <SelectField
          label="Sleep Quality"
          value={draft.sleep}
          options={SLEEP_LEVELS}
          onChange={(v) => patch({ sleep: v })}
        />
        <SelectField
          label="Stress"
          value={draft.stress}
          options={STRESS_LEVELS}
          onChange={(v) => patch({ stress: v })}
        />
        <SelectField
          label="HRV Status"
          value={draft.hrv}
          options={HRV_LEVELS}
          onChange={(v) => patch({ hrv: v })}
        />
      </div>
      <Field label="Other Symptoms">
        <input
          value={draft.otherSymptoms}
          placeholder="none, nausea, skin, sleep, etc."
          onChange={(e) => patch({ otherSymptoms: e.target.value })}
        />
      </Field>
      <SelectField
        label="Verdict"
        value={draft.verdict}
        options={VERDICTS}
        onChange={(v) => patch({ verdict: v })}
      />
      <Field label="Notes">
        <textarea rows={2} value={draft.notes} onChange={(e) => patch({ notes: e.target.value })} />
      </Field>
      <div className="btn-row">
        <button type="button" className="btn-save" onClick={onSave}>
          SAVE RESPONSE
        </button>
        <button type="button" className="btn-delete" onClick={onDelete}>
          DELETE
        </button>
      </div>
    </div>
  );
}
