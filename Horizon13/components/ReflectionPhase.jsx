/* ReflectionPhase — Phase 4: journal text input */
const { useState: useStateR, useRef: useRefR } = React;

window.ReflectionPhase = function ReflectionPhase({ active, value, onChange, onSubmit, onSkip, moodLabel }) {
  const [focused, setFocused] = useStateR(false);
  const taRef = useRefR(null);
  const limit = 280;
  const len = value.length;
  const ratio = Math.min(1, len / limit);
  const warn = len > limit * 0.85;

  const handle = (e) => {
    const v = e.target.value.slice(0, limit + 20);
    onChange(v);
  };

  return (
    <div className={"phase reflect" + (active ? " active" : "")} data-screen-label="04 Reflect">
      <div className="reflect-card">
        <div className="reflect-eyebrow">Phase 04 · Reflect</div>
        <h2 className="reflect-prompt">
          You named it <em>{moodLabel?.toLowerCase() || 'this'}</em>.<br />
          <span className="reflect-prompt-soft">What does that look like, today?</span>
        </h2>

        <div className={"reflect-textarea-wrap" + (focused ? ' focused' : '')}>
          <textarea
            ref={taRef}
            className="reflect-textarea"
            placeholder="A sentence is enough. So is silence."
            value={value}
            onChange={handle}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <div className="reflect-meta">
            <span>Optional · saved locally</span>
            <span className={"reflect-counter" + (warn ? ' warn' : '')}>
              <span className="reflect-counter-bar">
                <span className="reflect-counter-bar-fill" style={{ width: (ratio * 100) + '%' }} />
              </span>
              {len} / {limit}
            </span>
          </div>
        </div>

        <div className="reflect-actions">
          <button className="reflect-skip" onClick={onSkip}>Skip</button>
          <button className="reflect-submit" onClick={onSubmit}>Save & continue →</button>
        </div>
      </div>
    </div>
  );
};
