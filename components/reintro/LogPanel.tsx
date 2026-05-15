import {
  CATEGORIES,
  FAT_LEVELS,
  HRV_LEVELS,
  SLEEP_LEVELS,
  STRESS_LEVELS,
} from "@/lib/data";
import { Field, SelectField } from "./FormFields";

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
};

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
}: Props) {
  return (
    <>
      <div className="kicker">STAGE 1 — LOG NOW</div>
      <p className="microcopy">
        Meal-time capture. Required: foods, category, fat estimate, time eaten.
      </p>
      <div className="grid-2">
        <Field label="Date">
          <input
            type="date"
            value={qDate}
            onChange={(e) => setQDate(e.target.value)}
          />
        </Field>
        <Field label="Phase 1 Day #">
          <input
            type="number"
            value={qDay}
            placeholder="e.g. 14"
            onChange={(e) => setQDay(e.target.value)}
          />
        </Field>
      </div>
      <Field label="Foods Eaten + Quantities">
        <textarea
          rows={3}
          value={qFoods}
          placeholder="e.g. 2 eggs, ½ avocado, 5oz pork butt"
          onChange={(e) => setQFoods(e.target.value)}
        />
      </Field>
      <div className="grid-2">
        <SelectField
          label="Category Tag"
          value={qCategory}
          options={CATEGORIES}
          onChange={setQCategory}
        />
        <SelectField
          label="Fat Content"
          value={qFat}
          options={FAT_LEVELS}
          onChange={setQFat}
        />
      </div>
      <div className="grid-2">
        <Field label="Prep Method">
          <input
            type="text"
            value={qPrep}
            placeholder="fresh, cooled/reheated"
            onChange={(e) => setQPrep(e.target.value)}
          />
        </Field>
        <Field label="Time Eaten">
          <input type="time" value={qTime} onChange={(e) => setQTime(e.target.value)} />
        </Field>
      </div>
      <div className="grid-3">
        <SelectField
          label="Sleep Quality"
          value={qSleep}
          options={SLEEP_LEVELS}
          onChange={setQSleep}
        />
        <SelectField
          label="Stress"
          value={qStress}
          options={STRESS_LEVELS}
          onChange={setQStress}
        />
        <SelectField
          label="HRV Status"
          value={qHrv}
          options={HRV_LEVELS}
          onChange={setQHrv}
        />
      </div>
      <button
        type="button"
        className={`btn-primary ${logSaved ? "saved" : ""}`}
        onClick={onSubmit}
      >
        {logSaved ? "SAVED PENDING" : "SAVE PENDING"}
      </button>
    </>
  );
}
