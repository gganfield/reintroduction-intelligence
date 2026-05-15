"use client";

import { useMemo } from "react";
import {
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  Droplet,
  Flame,
  HeartPulse,
  Moon,
  Save,
} from "lucide-react";
import {
  CATEGORIES,
  FAT_LEVELS,
  HRV_LEVELS,
  SLEEP_LEVELS,
  STRESS_LEVELS,
} from "@/lib/data";
import { Card, CardHeader } from "../ui/Card";
import { Field, PillToggle, Select } from "../ui/Field";
import { Pill } from "../ui/Pill";
import { Button } from "../ui/Button";
import { categoryMeta } from "@/lib/categoryMeta";

type Props = {
  qDate: string;
  setQDate: (v: string) => void;
  qDay: string;
  setQDay: (v: string) => void;
  qFoods: string;
  setQFoods: (v: string) => void;
  qCategory: string;
  setQCategory: (v: string) => void;
  qFat: string;
  setQFat: (v: string) => void;
  qPrep: string;
  setQPrep: (v: string) => void;
  qTime: string;
  setQTime: (v: string) => void;
  qSleep: string;
  setQSleep: (v: string) => void;
  qStress: string;
  setQStress: (v: string) => void;
  qHrv: string;
  setQHrv: (v: string) => void;
  logSaved: boolean;
  onSubmit: () => void;
  onUseNow: () => void;
};

const QUICK_PRESETS = [
  { label: "2 eggs + butter", category: "Eggs", fat: "Medium" },
  { label: "Steak + ghee", category: "Meat/Fish", fat: "High" },
  { label: "Whey shake", category: "Protein Powder", fat: "Low" },
  { label: "Avocado bowl", category: "Oils/Fats", fat: "High" },
  { label: "Berries + yogurt", category: "Fruit", fat: "Low" },
  { label: "Sourdough", category: "Gluten", fat: "Low" },
];

export function LogPanel({
  qDate,
  setQDate,
  qDay,
  setQDay,
  qFoods,
  setQFoods,
  qCategory,
  setQCategory,
  qFat,
  setQFat,
  qPrep,
  setQPrep,
  qTime,
  setQTime,
  qSleep,
  setQSleep,
  qStress,
  setQStress,
  qHrv,
  setQHrv,
  logSaved,
  onSubmit,
  onUseNow,
}: Props) {
  const meta = useMemo(() => categoryMeta(qCategory), [qCategory]);
  const Icon = meta.icon;
  const ready = qFoods.trim() && qCategory && qFat && qTime;

  return (
    <div className="space-y-5 fade-up">
      <Card elevated>
        <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400 mb-1.5">
              Stage 1 · Capture the meal
            </div>
            <h2 className="font-display text-2xl text-ink-primary">
              What just hit your plate?
            </h2>
            <p className="text-ink-secondary text-sm mt-1.5 max-w-md leading-relaxed">
              Log it now, even if you don&rsquo;t know how your body will respond
              yet. You&rsquo;ll fill in the response later.
            </p>
          </div>
          <div
            className="hidden sm:flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{
              background: meta.soft,
              boxShadow: `inset 0 0 0 1px ${meta.ring}`,
              color: meta.color,
            }}
          >
            <Icon size={26} />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader
          eyebrow="Quick presets"
          title="Common picks"
          description="One tap fills foods + category + fat. Tweak after."
        />
        <div className="flex flex-wrap gap-2">
          {QUICK_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setQFoods(preset.label);
                setQCategory(preset.category);
                setQFat(preset.fat);
              }}
              className="rounded-full border border-white/8 bg-white/[0.03] hover:bg-amber-500/10 hover:border-amber-500/30 hover:text-amber-200 text-ink-secondary px-3 py-1.5 text-[12px] transition-all flex items-center gap-1.5"
            >
              <ChevronRight size={11} className="opacity-60" />
              {preset.label}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader
          eyebrow="Meal"
          title="What & when"
          action={
            <Button
              size="sm"
              variant="subtle"
              leadingIcon={<Clock size={12} />}
              onClick={onUseNow}
            >
              Use now
            </Button>
          }
        />
        <div className="space-y-4">
          <Field label="Foods + quantities" required>
            <textarea
              rows={3}
              value={qFoods}
              placeholder="e.g. 2 eggs, ½ avocado, 5oz pork butt"
              onChange={(e) => setQFoods(e.target.value)}
            />
          </Field>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Field label="Date">
              <input
                type="date"
                value={qDate}
                onChange={(e) => setQDate(e.target.value)}
              />
            </Field>
            <Field label="Time" required>
              <input
                type="time"
                value={qTime}
                onChange={(e) => setQTime(e.target.value)}
              />
            </Field>
            <Field label="Phase 1 day #" hint="optional">
              <input
                type="number"
                inputMode="numeric"
                value={qDay}
                placeholder="e.g. 14"
                onChange={(e) => setQDay(e.target.value)}
              />
            </Field>
            <Field label="Prep" hint="fresh, cooled, reheated">
              <input
                type="text"
                value={qPrep}
                placeholder="e.g. cooled & reheated"
                onChange={(e) => setQPrep(e.target.value)}
              />
            </Field>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader
          eyebrow="Tag it"
          title="Category & fat"
          description="Used to compute cross-meal patterns."
        />
        <Field label="Category">
          <Select value={qCategory} options={CATEGORIES} onChange={setQCategory} />
        </Field>
        <div className="mt-4">
          <Field label="Fat content" required>
            <PillToggle
              value={qFat}
              options={FAT_LEVELS}
              onChange={setQFat}
            />
          </Field>
        </div>
      </Card>

      <Card>
        <CardHeader
          eyebrow="Biometrics"
          title="Today's body context"
          description="Used to filter out stress-related noise from food signals."
          action={<HeartPulse size={16} className="text-sky-400/80" />}
        />
        <div className="space-y-4">
          <Field label="Sleep last night">
            <PillToggle value={qSleep} options={SLEEP_LEVELS} onChange={setQSleep} />
          </Field>
          <Field label="Stress today">
            <PillToggle value={qStress} options={STRESS_LEVELS} onChange={setQStress} />
          </Field>
          <Field label="HRV vs baseline">
            <PillToggle value={qHrv} options={HRV_LEVELS} onChange={setQHrv} />
          </Field>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-ink-tertiary">
          <Pill size="sm" tone="info" icon={<Moon size={11} />}>
            sleep · {qSleep}
          </Pill>
          <Pill size="sm" tone="warn" icon={<Flame size={11} />}>
            stress · {qStress}
          </Pill>
          <Pill size="sm" tone="violet" icon={<Droplet size={11} />}>
            HRV · {qHrv}
          </Pill>
        </div>
      </Card>

      <div className="card-elevated p-4 sticky bottom-0 z-10 backdrop-blur-md mt-2"
        style={{ background: "rgba(20, 22, 30, 0.85)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[12px] text-ink-secondary">
            <CalendarDays size={13} className="text-amber-400/80" />
            <span>
              {qDate || "today"} · {qTime || "no time"} · {qCategory} ·{" "}
              {qFat} fat
            </span>
          </div>
          <Button
            size="md"
            variant="primary"
            leadingIcon={
              logSaved ? <Check size={16} /> : <Save size={16} />
            }
            disabled={!ready}
            onClick={onSubmit}
            className={logSaved ? "!bg-emerald-500 hover:!bg-emerald-400" : ""}
          >
            {logSaved ? "Saved · open history" : "Save pending response"}
          </Button>
        </div>
      </div>
    </div>
  );
}
