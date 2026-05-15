import type { ProtocolDay, ProtocolWeek } from "@/lib/types";

type Progress = Record<string, boolean>;

function isDayDone(day: ProtocolDay, progress: Progress) {
  return progress[day.id] ?? Boolean(day.defaultDone);
}

type Props = {
  weeks: ProtocolWeek[];
  progress: Progress;
  openWeekIds: Set<string>;
  onToggleWeek: (weekId: string) => void;
  onSetWeekDone: (weekId: string, checked: boolean) => void;
  onToggleDay: (dayId: string, checked: boolean) => void;
};

export function ProtocolPanel({
  weeks,
  progress,
  openWeekIds,
  onToggleWeek,
  onSetWeekDone,
  onToggleDay,
}: Props) {
  return (
    <>
      <div className="protocol-toolbar">
        <div className="kicker">PHASE 1 DAILY PROTOCOL</div>
        <p className="microcopy">
          Tap a week to open the daily checklist. When every day in a week is
          checked, the week completes itself.
        </p>
        <div className="protocol-progress">
          {weeks.map((week) => {
            const doneCount = week.days.filter((day) =>
              isDayDone(day, progress),
            ).length;
            const checked = doneCount === week.days.length;
            const open = openWeekIds.has(week.id);
            const current = week.days.some((d) => d.current);
            return (
              <section
                key={week.id}
                className={`week-panel ${open ? "open" : ""} ${current ? "current" : ""}`}
              >
                <div
                  className="week-header"
                  role="button"
                  tabIndex={0}
                  aria-expanded={open}
                  aria-label={`${open ? "Collapse" : "Expand"} ${week.title}`}
                  onClick={() => onToggleWeek(week.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onToggleWeek(week.id);
                    }
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      onSetWeekDone(week.id, e.target.checked);
                    }}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Mark all days done for ${week.title}`}
                  />
                  <span>
                    <span className="week-name">{week.title}</span>
                    <span className="week-meta">{week.range}</span>
                  </span>
                  <span className="week-status">
                    {doneCount}/{week.days.length} DONE
                  </span>
                </div>
                <div className="week-days">
                  {week.days.map((day) => (
                    <label
                      key={day.id}
                      className={`day-item ${day.current ? "current" : ""}`}
                      htmlFor={`day-${day.id}`}
                    >
                      <input
                        type="checkbox"
                        id={`day-${day.id}`}
                        checked={isDayDone(day, progress)}
                        onChange={(e) => onToggleDay(day.id, e.target.checked)}
                      />
                      <span>
                        <span className="day-title">
                          {day.label} - {day.food}
                        </span>
                        <span className="day-note">{day.note}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
