/* BreathingPhase — Phase 2: parametric FSM
   inhale → hold → exhale, repeated for `cycles` rounds.
   Animated by setting CSS vars on a wrapper element.
*/
const { useState, useEffect, useRef, useMemo } = React;

window.BreathingPhase = function BreathingPhase({ active, settings, onComplete, onSkip, audioOn, hapticOn }) {
  const { inhale, hold, exhale, cycles } = settings;
  const totalPhaseDur = inhale + hold + exhale;
  const totalDur = totalPhaseDur * cycles;

  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState('inhale'); // inhale | hold | exhale
  const [count, setCount] = useState(inhale);
  const [cycle, setCycle] = useState(0);
  const [elapsed, setElapsed] = useState(0); // seconds since start of session
  const [scale, setScale] = useState(0.42);
  const startTsRef = useRef(null);
  const rafRef = useRef(null);
  const audioRef = useRef(null);

  // Reset when phase becomes active
  useEffect(() => {
    if (active) {
      setRunning(true);
      setPhase('inhale');
      setCount(inhale);
      setCycle(0);
      setElapsed(0);
      setScale(0.42);
      startTsRef.current = performance.now();
    } else {
      setRunning(false);
      cancelAnimationFrame(rafRef.current);
    }
    // eslint-disable-next-line
  }, [active]);

  // Audio (gentle drone via WebAudio) — ramps in on start, out on stop
  useEffect(() => {
    if (!active || !audioOn) {
      if (audioRef.current) {
        try {
          audioRef.current.gain.gain.cancelScheduledValues(audioRef.current.ctx.currentTime);
          audioRef.current.gain.gain.linearRampToValueAtTime(0, audioRef.current.ctx.currentTime + 0.6);
          setTimeout(() => { try { audioRef.current.ctx.close(); } catch {} audioRef.current = null; }, 800);
        } catch {}
      }
      return;
    }
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const gain = ctx.createGain();
      gain.gain.value = 0;
      gain.connect(ctx.destination);

      const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = 110;
      const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 165;
      const o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = 220.5;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
      o1.connect(lp); o2.connect(lp); o3.connect(lp); lp.connect(gain);
      o1.start(); o2.start(); o3.start();
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 1.5);
      audioRef.current = { ctx, gain, oscillators: [o1, o2, o3] };
    } catch {}
    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.gain.gain.linearRampToValueAtTime(0, audioRef.current.ctx.currentTime + 0.5);
          setTimeout(() => { try { audioRef.current.ctx.close(); } catch {} }, 700);
        } catch {}
        audioRef.current = null;
      }
    };
  }, [active, audioOn]);

  // Main timing loop — drives FSM + scale + audio + haptic
  useEffect(() => {
    if (!running) return;

    let lastPhase = 'inhale';
    let lastCycle = 0;

    const tick = () => {
      const now = performance.now();
      const t = (now - startTsRef.current) / 1000; // seconds elapsed
      if (t >= totalDur) {
        setElapsed(totalDur);
        cancelAnimationFrame(rafRef.current);
        setRunning(false);
        setTimeout(() => onComplete && onComplete(), 600);
        return;
      }
      setElapsed(t);

      const inCycle = t % totalPhaseDur;
      const cIdx = Math.floor(t / totalPhaseDur);

      let p, segT, segDur;
      if (inCycle < inhale) { p = 'inhale'; segT = inCycle; segDur = inhale; }
      else if (inCycle < inhale + hold) { p = 'hold'; segT = inCycle - inhale; segDur = hold; }
      else { p = 'exhale'; segT = inCycle - inhale - hold; segDur = exhale; }

      // smooth scale: inhale 0.42→1.0, hold stays at 1.0, exhale 1.0→0.42
      const easeInOut = (x) => x < 0.5 ? 2*x*x : 1 - Math.pow(-2*x + 2, 2) / 2;
      let s;
      const tt = segT / segDur;
      if (p === 'inhale') s = 0.42 + 0.58 * easeInOut(tt);
      else if (p === 'hold') s = 1.0;
      else s = 1.0 - 0.58 * easeInOut(tt);
      setScale(s);

      const cd = Math.max(0, Math.ceil(segDur - segT));
      setCount(cd);

      if (p !== lastPhase) {
        lastPhase = p;
        setPhase(p);
        // haptic on each phase change
        if (hapticOn && navigator.vibrate) {
          if (p === 'inhale') navigator.vibrate([12]);
          else if (p === 'hold') navigator.vibrate([6]);
          else navigator.vibrate([20]);
        }
      }
      if (cIdx !== lastCycle) {
        lastCycle = cIdx;
        setCycle(cIdx);
      }

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [running, inhale, hold, exhale, totalPhaseDur, totalDur, hapticOn, onComplete]);

  const phaseLabel = phase === 'inhale' ? 'Inhale' : phase === 'hold' ? 'Hold' : 'Exhale';
  const progress = Math.min(1, elapsed / totalDur);

  return (
    <div className={"phase breath" + (active ? " active" : "")} data-screen-label="02 Breathe">
      <div className="breath-stage" style={{ '--breath-scale': scale, '--breath-duration': '0.05s' }}>
        <div className="breath-rings">
          <div className="breath-ring r4" />
          <div className="breath-ring r3" />
          <div className="breath-ring r2" />
          <div className="breath-ring r1" />
        </div>
        <div style={{ position: 'relative', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div className={"breath-phase-label show"} style={{ position: 'relative', top: 0, left: 0, transform: 'none' }}>{phaseLabel}</div>
          <div className="breath-count">{count}</div>
        </div>
      </div>

      <div className="breath-meta">
        <div className={"breath-meta-item" + (phase === 'inhale' ? ' active' : '')}>
          <span>Inhale</span>
          <span className="breath-meta-val">{inhale}s</span>
        </div>
        <div className={"breath-meta-item" + (phase === 'hold' ? ' active' : '')}>
          <span>Hold</span>
          <span className="breath-meta-val">{hold}s</span>
        </div>
        <div className={"breath-meta-item" + (phase === 'exhale' ? ' active' : '')}>
          <span>Exhale</span>
          <span className="breath-meta-val">{exhale}s</span>
        </div>
        <div className="breath-meta-item">
          <span>Cycle</span>
          <span className="breath-meta-val">{Math.min(cycle + 1, cycles)} / {cycles}</span>
        </div>
      </div>

      <div className="breath-progress">
        <div className="breath-progress-fill" style={{ width: (progress * 100) + '%' }} />
      </div>

      <button className="breath-skip" onClick={onSkip}>Continue →</button>
    </div>
  );
};
