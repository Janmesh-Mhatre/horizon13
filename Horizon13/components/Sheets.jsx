/* SettingsSheet + JournalSheet */

window.SettingsSheet = function SettingsSheet({ open, onClose, settings, onChange }) {
  const set = (k, v) => onChange({ ...settings, [k]: v });
  const Step = ({ k, min, max, suffix }) => (
    <div className="duration-stepper">
      <button onClick={() => set(k, Math.max(min, settings[k] - 1))} aria-label="Decrease">
        {window.Icons.Minus({ width: 12, height: 12 })}
      </button>
      <span className="duration-val">{settings[k]}{suffix || ''}</span>
      <button onClick={() => set(k, Math.min(max, settings[k] + 1))} aria-label="Increase">
        {window.Icons.Plus({ width: 12, height: 12 })}
      </button>
    </div>
  );
  const Toggle = ({ k }) => (
    <button className={"toggle" + (settings[k] ? ' on' : '')} onClick={() => set(k, !settings[k])} aria-label={k} />
  );
  return (
    <>
      <div className={"sheet-overlay" + (open ? ' open' : '')} onClick={onClose} />
      <aside className={"sheet right" + (open ? ' open' : '')} aria-hidden={!open}>
        <div className="sheet-header">
          <span className="sheet-title">Settings</span>
          <button className="icon-btn" onClick={onClose} aria-label="Close">{window.Icons.Close()}</button>
        </div>
        <div className="sheet-body">
          <div className="set-section">
            <div className="set-section-title">Breathing</div>
            <div className="set-row">
              <div>
                <div className="set-row-label">Inhale</div>
                <div className="set-row-desc">Length of the inward breath</div>
              </div>
              <Step k="inhale" min={2} max={10} suffix="s" />
            </div>
            <div className="set-row">
              <div>
                <div className="set-row-label">Hold</div>
                <div className="set-row-desc">Pause at the top</div>
              </div>
              <Step k="hold" min={0} max={10} suffix="s" />
            </div>
            <div className="set-row">
              <div>
                <div className="set-row-label">Exhale</div>
                <div className="set-row-desc">Length of the outward breath</div>
              </div>
              <Step k="exhale" min={2} max={12} suffix="s" />
            </div>
            <div className="set-row">
              <div>
                <div className="set-row-label">Cycles</div>
                <div className="set-row-desc">Repetitions per session</div>
              </div>
              <Step k="cycles" min={1} max={12} />
            </div>
          </div>

          <div className="set-section">
            <div className="set-section-title">Experience</div>
            <div className="set-row">
              <div>
                <div className="set-row-label">Ambient drone</div>
                <div className="set-row-desc">Soft layered tones during breathing</div>
              </div>
              <Toggle k="audio" />
            </div>
            <div className="set-row">
              <div>
                <div className="set-row-label">Haptic feedback</div>
                <div className="set-row-desc">Subtle vibration on phase changes</div>
              </div>
              <Toggle k="haptic" />
            </div>
            <div className="set-row">
              <div>
                <div className="set-row-label">Reduced motion</div>
                <div className="set-row-desc">Static breathing experience</div>
              </div>
              <Toggle k="reducedMotion" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

window.JournalSheet = function JournalSheet({ open, onClose, sessions }) {
  const list = (sessions || []).slice(0, 30);
  return (
    <>
      <div className={"sheet-overlay" + (open ? ' open' : '')} onClick={onClose} />
      <aside className={"sheet left" + (open ? ' open' : '')} aria-hidden={!open}>
        <div className="sheet-header">
          <span className="sheet-title">Past Reflections</span>
          <button className="icon-btn" onClick={onClose} aria-label="Close">{window.Icons.Close()}</button>
        </div>
        <div className="sheet-body">
          {list.length === 0 && (
            <div className="journal-empty">
              No entries yet. Your reflections will appear here, with the mood you named that day.
            </div>
          )}
          {list.map(s => {
            const c = window.MoodLib.colorAt(s.x, s.y);
            return (
              <div key={s.id} className="journal-entry">
                <div className="journal-entry-head">
                  <span className="journal-entry-date">
                    {new Date(s.timestamp).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                  </span>
                  <span className="journal-entry-mood">
                    <span className="journal-entry-dot" style={{ background: `hsl(${c.h}, ${c.s}%, ${c.l}%)` }} />
                    {window.MoodLib.label(s.x, s.y)}
                  </span>
                </div>
                <div className="journal-entry-text">
                  {s.reflection || <em style={{ color: 'var(--text-faint)' }}>No reflection — just presence.</em>}
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
};
