/* App — top-level orchestrator */
const { useState: useStateA, useEffect: useEffectA, useMemo: useMemoA, useCallback: useCallbackA } = React;

const PHASES = ['start', 'breath', 'mood', 'reflect', 'insights'];
const PHASE_LABELS = ['Arrive', 'Breathe', 'Mood', 'Reflect', 'Insights'];

function PhaseIndicator({ phase, onJump }) {
  const idx = PHASES.indexOf(phase);
  return (
    <div className="phase-indicator">
      {PHASES.map((p, i) => {
        const cls = i === idx ? 'active' : i < idx ? 'done' : '';
        return (
          <button
            key={p}
            className={"phase-pip " + cls}
            onClick={() => onJump && onJump(p)}
            aria-label={"Phase " + (i + 1) + " " + PHASE_LABELS[i]}
            disabled={i > idx + 1}
          >
            <span className="phase-pip-dot" />
            <span>{String(i + 1).padStart(2, '0')} {PHASE_LABELS[i]}</span>
          </button>
        );
      })}
    </div>
  );
}

function App() {
  const [phase, setPhase] = useStateA('start');
  const [settings, setSettings] = useStateA(window.EquilibriumStore.loadSettings());
  const [sessions, setSessions] = useStateA(window.EquilibriumStore.loadSessions());
  const [mood, setMood] = useStateA({ x: 0, y: 0 });
  const [reflection, setReflection] = useStateA('');
  const [settingsOpen, setSettingsOpen] = useStateA(false);
  const [journalOpen, setJournalOpen] = useStateA(false);
  const [audioOn, setAudioOn] = useStateA(false); // session-only override

  // persist settings
  useEffectA(() => { window.EquilibriumStore.saveSettings(settings); }, [settings]);

  // honor reduced-motion + system pref
  useEffectA(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      document.documentElement.classList.toggle('rm-alt', mq.matches || settings.reducedMotion);
    };
    apply();
    mq.addEventListener && mq.addEventListener('change', apply);
    return () => mq.removeEventListener && mq.removeEventListener('change', apply);
  }, [settings.reducedMotion]);

  // ambient gradient — adapts to mood, with neutral for non-mood phases
  const ambientStyle = useMemoA(() => {
    const x = phase === 'mood' || phase === 'reflect' || phase === 'insights' ? mood.x : 0;
    const y = phase === 'mood' || phase === 'reflect' || phase === 'insights' ? mood.y : 0;
    return { background: window.MoodLib.ambientGradient(x, y) };
  }, [phase, mood.x, mood.y]);

  const ambientClass = phase === 'breath' ? 'dim' : phase === 'mood' ? 'bright' : '';

  const lastDate = sessions[0] ? new Date(sessions[0].timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';

  const goTo = useCallbackA((p) => setPhase(p), []);

  const onSubmitReflection = () => {
    const session = {
      id: 'sess-' + Date.now(),
      timestamp: Date.now(),
      x: mood.x,
      y: mood.y,
      reflection: reflection.trim(),
      durations: { inhale: settings.inhale, hold: settings.hold, exhale: settings.exhale },
    };
    const next = window.EquilibriumStore.addSession(session);
    setSessions(next);
    goTo('insights');
  };

  const onSkipReflection = () => {
    const session = {
      id: 'sess-' + Date.now(),
      timestamp: Date.now(),
      x: mood.x,
      y: mood.y,
      reflection: '',
      durations: { inhale: settings.inhale, hold: settings.hold, exhale: settings.exhale },
    };
    const next = window.EquilibriumStore.addSession(session);
    setSessions(next);
    goTo('insights');
  };

  const onAgain = () => {
    setReflection('');
    setMood({ x: 0, y: 0 });
    goTo('start');
  };

  const onPrint = () => {
    document.body.classList.add('printing');
    // Mark insights as the print-show phase
    setTimeout(() => {
      window.print();
      setTimeout(() => document.body.classList.remove('printing'), 500);
    }, 100);
  };

  // keyboard: space to advance from start, esc to close sheets
  useEffectA(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setSettingsOpen(false); setJournalOpen(false); }
      if (e.key === ' ' && phase === 'start' && !settingsOpen && !journalOpen) {
        e.preventDefault(); goTo('breath');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, settingsOpen, journalOpen, goTo]);

  const moodLabel = window.MoodLib.label(mood.x, mood.y);

  return (
    <div className="app">
      {/* Reactive ambient field */}
      <div className={"ambient " + ambientClass} style={ambientStyle} />
      <div className="grain" aria-hidden="true" />

      {/* Top chrome */}
      <header className="chrome">
        <div className="brand">
          <span className="brand-mark" />
          <span>Equilibrium</span>
        </div>
        <PhaseIndicator phase={phase} onJump={goTo} />
        <div className="chrome-actions">
          <button
            className={"icon-btn" + (audioOn ? ' active' : '')}
            onClick={() => setAudioOn(a => !a)}
            aria-label="Toggle ambient sound"
            title={audioOn ? 'Mute' : 'Ambient sound'}
          >
            {audioOn ? window.Icons.Sound() : window.Icons.Mute()}
          </button>
          <button
            className="icon-btn"
            onClick={() => setJournalOpen(true)}
            aria-label="Past reflections"
            title="Past reflections"
          >
            {window.Icons.Journal()}
          </button>
          <button
            className="icon-btn"
            onClick={() => setSettingsOpen(true)}
            aria-label="Settings"
            title="Settings"
          >
            {window.Icons.Settings()}
          </button>
        </div>
      </header>

      {/* Phases */}
      <window.StartPhase
        active={phase === 'start'}
        settings={settings}
        sessionCount={sessions.length}
        lastDate={lastDate}
        onStart={() => goTo('breath')}
      />
      <window.BreathingPhase
        active={phase === 'breath'}
        settings={settings}
        audioOn={audioOn}
        hapticOn={settings.haptic}
        onComplete={() => goTo('mood')}
        onSkip={() => goTo('mood')}
      />
      <window.MoodPhase
        active={phase === 'mood'}
        value={mood}
        hapticOn={settings.haptic}
        onChange={setMood}
        onContinue={() => goTo('reflect')}
      />
      <window.ReflectionPhase
        active={phase === 'reflect'}
        value={reflection}
        moodLabel={moodLabel}
        onChange={setReflection}
        onSubmit={onSubmitReflection}
        onSkip={onSkipReflection}
      />
      <window.InsightsPhase
        active={phase === 'insights'}
        sessions={sessions}
        settings={settings}
        onAgain={onAgain}
        onPrint={onPrint}
        onJournal={() => setJournalOpen(true)}
      />

      {/* Sheets */}
      <window.SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onChange={setSettings}
      />
      <window.JournalSheet
        open={journalOpen}
        onClose={() => setJournalOpen(false)}
        sessions={sessions}
      />
    </div>
  );
}

window.App = App;
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
