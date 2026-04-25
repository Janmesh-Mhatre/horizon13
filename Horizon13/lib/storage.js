/* localStorage persistence + seeded demo data */
window.EquilibriumStore = (() => {
  const KEY = 'equilibrium.sessions.v1';
  const KEY_SETTINGS = 'equilibrium.settings.v1';

  const DEFAULT_SETTINGS = {
    inhale: 4,
    hold: 4,
    exhale: 6,
    cycles: 4,
    haptic: true,
    audio: false,
    reducedMotion: false,
  };

  function loadSettings() {
    try {
      const raw = localStorage.getItem(KEY_SETTINGS);
      if (!raw) return { ...DEFAULT_SETTINGS };
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch { return { ...DEFAULT_SETTINGS }; }
  }
  function saveSettings(s) {
    try { localStorage.setItem(KEY_SETTINGS, JSON.stringify(s)); } catch {}
  }

  function loadSessions() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) {
        const seed = generateSeed();
        localStorage.setItem(KEY, JSON.stringify(seed));
        return seed;
      }
      return JSON.parse(raw);
    } catch { return []; }
  }
  function saveSessions(arr) {
    try { localStorage.setItem(KEY, JSON.stringify(arr)); } catch {}
  }
  function addSession(s) {
    const arr = loadSessions();
    arr.unshift(s);
    saveSessions(arr.slice(0, 30));
    return arr;
  }

  // Realistic random demo data — 6 prior days, no narrative arc
  function generateSeed() {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;
    const samples = [
      { dx:  0.42, dy:  0.18, t: 'Surprised by how a brief walk reset everything.' },
      { dx: -0.28, dy:  0.55, t: 'Tight chest before the morning standup. Tried four-six-eight breathing.' },
      { dx:  0.62, dy: -0.32, t: 'Quiet evening with a book. Nothing on my mind for once.' },
      { dx: -0.15, dy: -0.48, t: 'Low energy but not bad. Just slow.' },
      { dx:  0.71, dy:  0.42, t: 'Productive afternoon — got the prototype working.' },
      { dx: -0.52, dy: -0.22, t: 'A bit lonely today. Going to call mom tomorrow.' },
    ];
    return samples.map((s, i) => ({
      id: `seed-${i}`,
      timestamp: now - (6 - i) * day - Math.floor(Math.random() * 4 * 60 * 60 * 1000),
      x: s.dx,
      y: s.dy,
      reflection: s.t,
      durations: { inhale: 4, hold: 4, exhale: 6 },
    }));
  }

  function streak(sessions) {
    if (!sessions.length) return 0;
    const day = 24 * 60 * 60 * 1000;
    const today = new Date(); today.setHours(0,0,0,0);
    const seen = new Set(sessions.map(s => {
      const d = new Date(s.timestamp); d.setHours(0,0,0,0);
      return d.getTime();
    }));
    let count = 0;
    let cursor = today.getTime();
    while (seen.has(cursor)) { count++; cursor -= day; }
    // also allow gap of yesterday only
    if (count === 0 && seen.has(today.getTime() - day)) {
      cursor = today.getTime() - day;
      while (seen.has(cursor)) { count++; cursor -= day; }
    }
    return count;
  }

  function affirm(sessions) {
    if (!sessions.length) return 'A first step is still a step.';
    const recent = sessions.slice(0, 3);
    const avgX = recent.reduce((a, s) => a + s.x, 0) / recent.length;
    const avgY = recent.reduce((a, s) => a + s.y, 0) / recent.length;
    if (avgX > 0.2 && avgY < 0) return 'You are finding your quiet. Hold onto it.';
    if (avgX > 0.2 && avgY >= 0) return 'A steady warmth has been with you this week.';
    if (avgX < -0.2 && avgY > 0.3) return 'You showed up even when it was hard. That counts.';
    if (avgX < -0.2) return 'Heaviness is information, not failure. You are listening.';
    return 'Returning is the practice. You are returning.';
  }

  return { loadSessions, saveSessions, addSession, loadSettings, saveSettings, streak, affirm, DEFAULT_SETTINGS };
})();
