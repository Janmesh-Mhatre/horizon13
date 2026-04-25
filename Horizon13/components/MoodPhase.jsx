/* MoodPhase — valence-arousal grid with draggable marker */
const { useState: useStateM, useEffect: useEffectM, useRef: useRefM, useCallback } = React;

window.MoodPhase = function MoodPhase({ active, value, onChange, onContinue, hapticOn }) {
  const [{ x, y }, setXY] = useStateM(value || { x: 0, y: 0 });
  const [dragging, setDragging] = useStateM(false);
  const gridRef = useRefM(null);
  const lastVibTsRef = useRefM(0);

  useEffectM(() => { if (value) setXY(value); /* eslint-disable-next-line */ }, [active]);
  useEffectM(() => { onChange && onChange({ x, y }); /* eslint-disable-next-line */ }, [x, y]);

  const fieldStyle = { background: window.MoodLib.fieldGradient(x, y) };

  const updateFromEvent = useCallback((clientX, clientY) => {
    const r = gridRef.current.getBoundingClientRect();
    const u = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const v = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
    const nx = u * 2 - 1;       // -1 left, +1 right
    const ny = -(v * 2 - 1);    // +1 top (energetic), -1 bottom
    setXY({ x: nx, y: ny });
    // haptic — throttled
    if (hapticOn && navigator.vibrate) {
      const now = performance.now();
      if (now - lastVibTsRef.current > 80) {
        navigator.vibrate(3);
        lastVibTsRef.current = now;
      }
    }
  }, [hapticOn]);

  const onPointerDown = (e) => {
    setDragging(true);
    e.target.setPointerCapture && e.target.setPointerCapture(e.pointerId);
    updateFromEvent(e.clientX, e.clientY);
  };
  const onPointerMove = (e) => {
    if (!dragging) return;
    updateFromEvent(e.clientX, e.clientY);
  };
  const onPointerUp = () => setDragging(false);

  // marker pixel pos (percent)
  const px = ((x + 1) / 2) * 100;
  const py = ((-y + 1) / 2) * 100;

  const label = window.MoodLib.label(x, y);

  return (
    <div className={"phase mood" + (active ? " active" : "")} data-screen-label="03 Mood">
      <div className="mood-header">
        <div className="mood-eyebrow">Phase 03 · Mood</div>
        <h2 className="mood-title">How are you, <em>right now?</em></h2>
      </div>

      <div className="mood-grid-wrap">
        <div
          ref={gridRef}
          className="mood-grid"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className="mood-field" style={fieldStyle} />

          {/* axes */}
          <div className="mood-axes">
            <div className="mood-axis-line h" />
            <div className="mood-axis-line v" />
            <div className="mood-axis-label top">Energetic</div>
            <div className="mood-axis-label bottom">Calm</div>
            <div className="mood-axis-label left">Negative</div>
            <div className="mood-axis-label right">Positive</div>

            <div className="mood-quadrant-label tl">Tense</div>
            <div className="mood-quadrant-label tr">Excited</div>
            <div className="mood-quadrant-label bl">Heavy</div>
            <div className="mood-quadrant-label br">Serene</div>
          </div>

          {/* marker */}
          <div
            className={"mood-marker" + (dragging ? ' dragging' : '')}
            style={{ left: px + '%', top: py + '%' }}
          >
            <div className="mood-marker-core" />
          </div>
        </div>
      </div>

      <div className="mood-readout">
        <span>Valence {x >= 0 ? '+' : ''}{x.toFixed(2)}</span>
        <span className="mood-readout-label">{label}</span>
        <span>Arousal {y >= 0 ? '+' : ''}{y.toFixed(2)}</span>
      </div>

      <button className="mood-continue" onClick={onContinue}>Continue →</button>
    </div>
  );
};
