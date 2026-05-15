export function ProtocolContextSections() {
  return (
    <>
      <section className="protocol-section">
        <div className="protocol-section-title">REINTRODUCTION RULES</div>
        <ul>
          <li>
            Minimum 2-3 days per item before moving on; 5-7 days for
            higher-risk categories.
          </li>
          <li>
            GI reaction means flag the food, return to baseline, and wait 3 days
            before continuing.
          </li>
          <li>Never introduce two new items simultaneously.</li>
          <li>
            Butter, ghee, coffee, and the full spice cabinet are already cleared by
            previous real-world data.
          </li>
        </ul>
      </section>
      <section className="protocol-section">
        <div className="protocol-section-title">BIOMETRIC GO / NO-GO</div>
        <ul>
          <li>
            Yellow flag: HRV more than 15% below 7-day baseline or resting HR 5+
            bpm above baseline. Do not introduce a new food.
          </li>
          <li>
            Green light: HRV within 15% of baseline and resting HR within 5 bpm.
            Safe to introduce next item.
          </li>
          <li>
            GI reaction during high stress means retest later before permanently
            flagging.
          </li>
        </ul>
      </section>
      <section className="protocol-section">
        <div className="protocol-section-title">NO-GALLBLADDER WATCH</div>
        <p>
          High fat meals, fresh/hot fat delivery, erythritol + fat pairings,
          cruciferous, and legumes get extra scrutiny. If a food only reacts under
          those conditions, treat it as context-dependent before calling it
          permanently flagged.
        </p>
      </section>
    </>
  );
}
