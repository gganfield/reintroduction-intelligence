import type { ProgramPhase } from "@/lib/types";

type Props = {
  phases: ProgramPhase[];
  openIds: Set<string>;
  onTogglePhase: (id: string) => void;
  onProtocol: () => void;
  onTracker: () => void;
};

export function HomePanel({
  phases,
  openIds,
  onTogglePhase,
  onProtocol,
  onTracker,
}: Props) {
  return (
    <>
      <section className="home-hero">
        <div className="hero-label">FOOD INTRODUCTION HOMEBASE</div>
        <h2>Know what works.</h2>
        <p className="hero-copy">
          Protocol for the roadmap. Tracker for the data. Insights for the patterns
          that tell you what your body is actually saying.
        </p>
        <div className="hero-actions">
          <button type="button" className="hero-btn primary" onClick={onProtocol}>
            PROTOCOL
          </button>
          <button type="button" className="hero-btn" onClick={onTracker}>
            TRACKER
          </button>
        </div>
      </section>
      <section className="home-status">
        <div className="status-box">
          <div className="status-label">CURRENT POSITION</div>
          <div className="status-value">Phase 1 · Alliums week · Day 2</div>
        </div>
        <div className="status-box">
          <div className="status-label">NEXT ACTION</div>
          <div className="status-value">
            Keep alliums isolated, log each meal, add response data later.
          </div>
        </div>
      </section>
      <section className="phase-roadmap">
        {phases.map((phase) => {
          const open = openIds.has(phase.id);
          return (
            <article
              key={phase.id}
              className={`phase-card ${open ? "open" : ""}`}
              style={{ ["--phase-color" as string]: phase.color }}
            >
              <button
                type="button"
                className="phase-card-toggle"
                onClick={() => onTogglePhase(phase.id)}
              >
                <div className="phase-card-days">{phase.days}</div>
                <h3 className="phase-card-title">{phase.title}</h3>
                <p className="phase-card-body">{phase.body}</p>
                <div className="phase-card-status">
                  {open ? "COLLAPSE" : "EXPAND"} · {phase.sections.length} SECTIONS
                </div>
              </button>
              <div className="phase-card-content">
                {phase.sections.map((section) => (
                  <section key={section.title} className="phase-detail">
                    <div className="phase-detail-title">{section.title}</div>
                    {section.body ? (
                      <p className="phase-detail-body">{section.body}</p>
                    ) : null}
                    {section.items ? (
                      <ul>
                        {section.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
