/* StartPhase — Phase 1: session entry */
window.StartPhase = function StartPhase({ active, onStart, settings, sessionCount, lastDate }) {
  const total = settings.cycles * (settings.inhale + settings.hold + settings.exhale);
  const m = Math.floor(total / 60);
  const s = total % 60;
  const dur = m > 0 ? `${m}:${s.toString().padStart(2,'0')}` : `${s}s`;

  return (
    <div className={"phase start" + (active ? " active" : "")} data-screen-label="01 Start">
      <div className="start-eyebrow">A guided wellness session</div>
      <h1 className="start-title">
        Take a moment <em>to arrive</em>.
      </h1>
      <p className="start-sub">
        Five phases. About four minutes. Begin with breath, end with insight.
      </p>

      <div className="start-meta">
        <div className="start-meta-item">
          <span>Duration</span>
          <span className="start-meta-val">{dur}</span>
        </div>
        <div className="start-meta-item">
          <span>Cycles</span>
          <span className="start-meta-val">{settings.cycles}</span>
        </div>
        <div className="start-meta-item">
          <span>Sessions</span>
          <span className="start-meta-val">{sessionCount}</span>
        </div>
        <div className="start-meta-item">
          <span>Last</span>
          <span className="start-meta-val">{lastDate || '—'}</span>
        </div>
      </div>

      <button className="start-cta" onClick={onStart} aria-label="Begin session">
        <span className="start-cta-ring r3" />
        <span className="start-cta-ring r2" />
        <span className="start-cta-ring" />
        <span className="start-cta-inner">Begin</span>
      </button>
    </div>
  );
};
