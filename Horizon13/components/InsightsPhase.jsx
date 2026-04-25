/* InsightsPhase - Phase 5: interactive mood bar graph, streak, affirmation */
window.InsightsPhase = function InsightsPhase({ active, sessions, settings, onAgain, onPrint, onJournal }) {
  const [manualMood, setManualMood] = React.useState('Happy');
  const [manualIntensity, setManualIntensity] = React.useState(6);
  const [manualEntries, setManualEntries] = React.useState([]);
  const day = 24*60*60*1000;
  const dayStart = new Date(); dayStart.setHours(0,0,0,0);
  const start7 = dayStart.getTime() - 6 * day;

  const items = (sessions || []).filter(s => s.timestamp >= start7).sort((a,b) => a.timestamp - b.timestamp);
  const streak = window.EquilibriumStore.streak(sessions);
  const affirm = window.EquilibriumStore.affirm(sessions);

  const moodDefs = [
    { key: 'Angry', aliases: ['Angry', 'Stressed', 'Tense', 'Upset'], color: '#ff6b5f', scene: 'volcano', defaultValue: 3 },
    { key: 'Happy', aliases: ['Happy', 'Elated', 'Excited', 'Pleased', 'Content'], color: '#ffd166', scene: 'sun', defaultValue: 5 },
    { key: 'Calm', aliases: ['Calm', 'Relaxed', 'Serene', 'Peaceful', 'Still', 'Quiet'], color: '#5fd3a5', scene: 'forest', defaultValue: 4 },
    { key: 'Sad', aliases: ['Sad', 'Drained', 'Depleted', 'Tired'], color: '#7aa7ff', scene: 'rain', defaultValue: 2 },
    { key: 'Anxious', aliases: ['Anxious', 'Uneasy', 'Alert'], color: '#c9b8ff', scene: 'clouds', defaultValue: 2 },
    { key: 'Neutral', aliases: ['Neutral', 'Neutral+', 'Engaged'], color: '#d9d2c4', scene: 'moon', defaultValue: 1 },
  ];

  const toMoodKey = (label) => {
    const hit = moodDefs.find((m) => m.aliases.includes(label));
    return hit ? hit.key : 'Neutral';
  };

  const graphInputs = [
    ...items.map((s) => ({
      mood: toMoodKey(window.MoodLib.label(s.x, s.y)),
      value: Math.max(1, Math.round((Math.abs(s.x) + Math.abs(s.y)) * 4 + 2)),
    })),
    ...manualEntries,
  ];

  const totals = moodDefs.map((m) => {
    const value = graphInputs
      .filter((entry) => entry.mood === m.key)
      .reduce((sum, entry) => sum + entry.value, 0);
    return { ...m, value: value || (graphInputs.length ? 0 : m.defaultValue) };
  });
  const maxMood = Math.max(8, ...totals.map((m) => m.value));

  const addManualMood = () => {
    setManualEntries((entries) => [
      ...entries,
      { mood: manualMood, value: Number(manualIntensity), id: 'manual-' + Date.now() },
    ]);
  };

  const perDay = [];
  for (let i = 6; i >= 0; i--) {
    const d0 = dayStart.getTime() - i * day;
    const d1 = d0 + day;
    const dayItems = items.filter(s => s.timestamp >= d0 && s.timestamp < d1);
    if (dayItems.length === 0) {
      perDay.push({ label: new Date(d0).toLocaleDateString(undefined, { weekday: 'short' }), empty: true });
    } else {
      const avgX = dayItems.reduce((a, s) => a + s.x, 0) / dayItems.length;
      const avgY = dayItems.reduce((a, s) => a + s.y, 0) / dayItems.length;
      const c = window.MoodLib.colorAt(avgX, avgY);
      perDay.push({
        label: new Date(d0).toLocaleDateString(undefined, { weekday: 'short' }),
        x: avgX, y: avgY,
        color: `hsl(${c.h}, ${c.s}%, ${c.l}%)`,
        moodLabel: window.MoodLib.label(avgX, avgY),
      });
    }
  }

  const latest = items[items.length - 1];

  const MoodScene = ({ type }) => {
    if (type === 'volcano') return (
      <div className="mood-scene mood-scene-volcano" aria-hidden="true">
        <span className="lava lava-a" /><span className="lava lava-b" /><span className="lava lava-c" />
        <span className="volcano-cone" /><span className="volcano-smoke s1" /><span className="volcano-smoke s2" />
      </div>
    );
    if (type === 'sun') return (
      <div className="mood-scene mood-scene-sun" aria-hidden="true">
        <span className="rainbow r1" /><span className="rainbow r2" /><span className="rainbow r3" />
        <span className="sun-core" /><span className="sun-ray a" /><span className="sun-ray b" />
      </div>
    );
    if (type === 'forest') return (
      <div className="mood-scene mood-scene-forest" aria-hidden="true">
        <span className="tree t1" /><span className="tree t2" /><span className="tree t3" />
        <span className="forest-mist" />
      </div>
    );
    if (type === 'rain') return (
      <div className="mood-scene mood-scene-rain" aria-hidden="true">
        <span className="rain-cloud" /><span className="drop d1" /><span className="drop d2" /><span className="drop d3" />
      </div>
    );
    if (type === 'clouds') return (
      <div className="mood-scene mood-scene-clouds" aria-hidden="true">
        <span className="wind-line w1" /><span className="wind-line w2" /><span className="spark-dot" />
      </div>
    );
    return (
      <div className="mood-scene mood-scene-moon" aria-hidden="true">
        <span className="moon" /><span className="star st1" /><span className="star st2" />
      </div>
    );
  };

  return (
    <div className={"phase insights" + (active ? " active" : "")} data-screen-label="05 Insights">
      <div className="insights-inner">
        <div className="insights-header">
          <div className="insights-title-block">
            <div className="insights-eyebrow">Phase 05 - Insights</div>
            <h2 className="insights-title">Your mood, <em>in motion</em></h2>
          </div>
          <div className="insights-streak">
            <div className="insights-streak-num">{streak}</div>
            <div className="insights-streak-label">day streak</div>
          </div>
        </div>

        <div className="panel mood-graph-panel">
          <div className="panel-header">
            <span className="panel-title">Interactive mood graph</span>
            <span className="panel-title" style={{ color: 'var(--text-faint)' }}>hover each bar</span>
          </div>
          <div className="mood-input-row">
            <select value={manualMood} onChange={(e) => setManualMood(e.target.value)} aria-label="Mood">
              {moodDefs.map((m) => <option key={m.key} value={m.key}>{m.key}</option>)}
            </select>
            <label>
              <span>Intensity</span>
              <input
                type="range"
                min="1"
                max="10"
                value={manualIntensity}
                onChange={(e) => setManualIntensity(e.target.value)}
              />
              <strong>{manualIntensity}</strong>
            </label>
            <button className="mood-add-btn" onClick={addManualMood}>Add</button>
          </div>
          <div className="mood-bar-stage">
            <div className="mood-bar-grid" aria-hidden="true">
              <span /><span /><span /><span />
            </div>
            {totals.map((m) => {
              const barHeight = Math.max(8, (m.value / maxMood) * 100) + '%';
              return (
                <div key={m.key} className={"mood-bar-wrap mood-" + m.scene} style={{ '--bar-color': m.color, '--bar-height': barHeight }}>
                  <MoodScene type={m.scene} />
                  <button
                    className="mood-bar"
                    style={{ height: barHeight }}
                    aria-label={m.key + ' mood value ' + m.value}
                  >
                    <span className="mood-bar-value">{m.value}</span>
                  </button>
                  <span className="mood-bar-label">{m.key}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="panel affirm-panel">
          <div className="panel-header">
            <span className="panel-title">Reflection</span>
          </div>
          <div className="affirm-text">"{affirm}"</div>
          <div className="affirm-meta">
            <div className="affirm-meta-item">
              <span>Sessions</span>
              <span className="affirm-meta-val">{(sessions || []).length}</span>
            </div>
            <div className="affirm-meta-item">
              <span>This week</span>
              <span className="affirm-meta-val">{items.length}</span>
            </div>
            <div className="affirm-meta-item">
              <span>Today's mood</span>
              <span className="affirm-meta-val" style={{ fontStyle: 'italic', fontWeight: 300 }}>
                {latest ? window.MoodLib.label(latest.x, latest.y) : '-'}
              </span>
            </div>
          </div>
        </div>

        <div className="panel trend-panel">
          <div className="panel-header">
            <span className="panel-title">Daily average</span>
          </div>
          {perDay.map((d, i) => (
            <div key={i} className="trend-row">
              <span className="trend-day">{d.label}</span>
              <div className="trend-bar">
                {!d.empty && (
                  <span
                    className="trend-bar-fill"
                    style={{
                      left: '50%',
                      width: Math.abs(d.x) * 50 + '%',
                      transform: d.x < 0 ? 'translateX(-100%)' : 'none',
                      background: d.color,
                    }}
                  />
                )}
              </div>
              <span className="trend-label">{d.empty ? '-' : d.moodLabel}</span>
            </div>
          ))}
        </div>

        <div className="insights-actions">
          <button className="btn-ghost" onClick={onJournal}>
            {window.Icons.Journal()} Past entries
          </button>
          <button className="btn-ghost" onClick={onPrint}>
            {window.Icons.Print()} Print summary
          </button>
          <button className="btn-solid" onClick={onAgain}>New session</button>
        </div>

        <div className="insights-print-journal">
          <h3 style={{ marginTop: 28, marginBottom: 12, fontSize: 14, fontWeight: 500 }}>Reflections this week</h3>
          {items.filter(s => s.reflection).slice().reverse().map(s => (
            <div key={s.id} className="journal-entry">
              <div className="journal-entry-head">
                <span className="journal-entry-date">{new Date(s.timestamp).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</span>
                <span className="journal-entry-mood">{window.MoodLib.label(s.x, s.y)}</span>
              </div>
              <div className="journal-entry-text">{s.reflection}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
