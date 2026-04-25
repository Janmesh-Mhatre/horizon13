/* Variant artboards — alternative treatments of key Equilibrium screens.
   Each is a self-contained, static visual to compare design directions.
*/

/* ============================================================
   BREATH variants — alternative organic forms
   ============================================================ */

window.VariantBreathRings = function VariantBreathRings({ scale = 0.92 }) {
  return (
    <div style={varStyles.frame}>
      <div style={{ ...varStyles.center, position: 'relative', width: 360, height: 360 }}>
        {[1, 0.78, 0.56, 0.36].map((s, i) => (
          <div key={i} style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            border: i < 3 ? `1px solid rgba(245,242,236,${0.38 - i*0.08})` : 'none',
            transform: `scale(${scale * s})`,
            background: i === 3 ? 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.32), rgba(201,184,255,0.42) 50%, transparent 80%)' : 'none',
            filter: i === 3 ? 'blur(8px)' : 'none',
          }} />
        ))}
        <div style={{ position: 'relative', textAlign: 'center', color: '#f5f2ec' }}>
          <div style={{ fontFamily: 'Geist Mono', fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', opacity: 0.9 }}>Inhale</div>
          <div style={{ fontSize: 64, fontWeight: 200, letterSpacing: '-0.04em', marginTop: 14 }}>3</div>
        </div>
      </div>
      <VariantLabel label="A — Concentric rings" />
    </div>
  );
};

window.VariantBreathBlob = function VariantBreathBlob() {
  return (
    <div style={varStyles.frame}>
      <svg width="360" height="360" viewBox="-200 -200 400 400">
        <defs>
          <radialGradient id="vbg1" cx="35%" cy="30%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.7)" />
            <stop offset="50%" stopColor="rgba(201,184,255,0.55)" />
            <stop offset="100%" stopColor="rgba(201,184,255,0)" />
          </radialGradient>
          <filter id="vbgf"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        <path d="M 0 -160 C 100 -160, 160 -90, 150 0 C 160 100, 80 160, 0 150 C -90 160, -160 90, -150 0 C -160 -100, -90 -160, 0 -160 Z"
              fill="url(#vbg1)" filter="url(#vbgf)" opacity="0.95" />
        <path d="M 0 -120 C 80 -120, 120 -70, 110 0 C 120 80, 60 120, 0 110 C -70 120, -120 70, -110 0 C -120 -80, -70 -120, 0 -120 Z"
              fill="none" stroke="rgba(245,242,236,0.35)" strokeWidth="0.8" />
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center', color: '#f5f2ec' }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', opacity: 0.9 }}>Hold</div>
        <div style={{ fontSize: 64, fontWeight: 200, letterSpacing: '-0.04em', marginTop: 14 }}>4</div>
      </div>
      <VariantLabel label="B — Soft organic blob" />
    </div>
  );
};

window.VariantBreathSpiral = function VariantBreathSpiral() {
  // 12 petals
  const petals = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div style={varStyles.frame}>
      <svg width="360" height="360" viewBox="-180 -180 360 360">
        {petals.map(i => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <ellipse key={i}
              cx={Math.cos(a) * 60} cy={Math.sin(a) * 60}
              rx="30" ry="80"
              fill="none"
              stroke={`rgba(201,184,255,${0.5 - i*0.02})`}
              strokeWidth="0.8"
              transform={`rotate(${(a * 180/Math.PI) + 90} ${Math.cos(a)*60} ${Math.sin(a)*60})`}
            />
          );
        })}
        <circle cx="0" cy="0" r="14" fill="rgba(255,255,255,0.85)" />
        <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(245,242,236,0.4)" strokeWidth="0.5" />
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center', color: '#f5f2ec', pointerEvents: 'none' }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', opacity: 0.9, marginTop: 200 }}>Exhale</div>
      </div>
      <VariantLabel label="C — Petal mandala" />
    </div>
  );
};

/* ============================================================
   MOOD variants
   ============================================================ */

window.VariantMoodGrid = function VariantMoodGrid({ x = 0.4, y = -0.3 }) {
  const fieldStyle = { background: window.MoodLib.fieldGradient(x, y) };
  const px = ((x + 1) / 2) * 100;
  const py = ((-y + 1) / 2) * 100;
  return (
    <div style={varStyles.frame}>
      <div style={{ position: 'relative', width: 360, height: 360, borderRadius: 24, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px rgba(245,242,236,0.10)' }}>
        <div style={{ position: 'absolute', inset: 0, ...fieldStyle, opacity: 0.85 }} />
        <div style={{ position: 'absolute', top: '50%', left: '6%', right: '6%', height: 1, background: 'rgba(245,242,236,0.10)' }} />
        <div style={{ position: 'absolute', left: '50%', top: '6%', bottom: '6%', width: 1, background: 'rgba(245,242,236,0.10)' }} />
        <QuadLabel pos={{top: 16, left: 16}} text="TENSE" />
        <QuadLabel pos={{top: 16, right: 16}} text="EXCITED" />
        <QuadLabel pos={{bottom: 16, left: 16}} text="HEAVY" />
        <QuadLabel pos={{bottom: 16, right: 16}} text="SERENE" />
        <div style={{
          position: 'absolute', left: px+'%', top: py+'%', width: 56, height: 56, margin: '-28px 0 0 -28px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.95), rgba(255,255,255,0.55) 50%, transparent 80%)',
          border: '1px solid rgba(255,255,255,0.7)',
          boxShadow: '0 0 60px rgba(255,255,255,0.18)',
        }} />
      </div>
      <VariantLabel label="A — Filled gradient field" />
    </div>
  );
};

window.VariantMoodStippled = function VariantMoodStippled({ x = -0.4, y = 0.5 }) {
  // dense dot field colored by position — like a heatmap
  const cells = 18;
  const dots = [];
  for (let i = 0; i < cells; i++) for (let j = 0; j < cells; j++) {
    const u = i / (cells - 1), v = j / (cells - 1);
    const cx = u * 360, cy = v * 360;
    const mx = u * 2 - 1, my = -(v * 2 - 1);
    const c = window.MoodLib.colorAt(mx, my);
    const distToMarker = Math.hypot(mx - x, my - y);
    const r = 1.6 + 1.2 * Math.max(0, 1 - distToMarker / 1.3);
    dots.push(<circle key={`${i}-${j}`} cx={cx} cy={cy} r={r} fill={`hsl(${c.h}, ${c.s}%, ${c.l}%)`} opacity={0.6 + 0.4 * Math.max(0, 1 - distToMarker / 1.5)} />);
  }
  const px = ((x + 1) / 2) * 360;
  const py = ((-y + 1) / 2) * 360;
  return (
    <div style={varStyles.frame}>
      <div style={{ position: 'relative', width: 360, height: 360, borderRadius: 24, overflow: 'hidden', background: '#0e0d12', boxShadow: 'inset 0 0 0 1px rgba(245,242,236,0.10)' }}>
        <svg width="360" height="360">
          {dots}
        </svg>
        <QuadLabel pos={{top: 16, left: 16}} text="TENSE" />
        <QuadLabel pos={{top: 16, right: 16}} text="EXCITED" />
        <QuadLabel pos={{bottom: 16, left: 16}} text="HEAVY" />
        <QuadLabel pos={{bottom: 16, right: 16}} text="SERENE" />
        <div style={{
          position: 'absolute', left: px, top: py, width: 24, height: 24, margin: '-12px 0 0 -12px',
          borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 0 0 6px rgba(255,255,255,0.15), 0 0 32px rgba(255,255,255,0.4)',
        }} />
      </div>
      <VariantLabel label="B — Stippled discrete grid" />
    </div>
  );
};

window.VariantMoodOrbit = function VariantMoodOrbit({ x = 0.6, y = 0.4 }) {
  // Polar / circular mood selector — angle = quadrant, radius = intensity
  const angle = Math.atan2(-y, x);
  const radius = Math.min(1, Math.hypot(x, y));
  const px = 180 + Math.cos(angle) * radius * 150;
  const py = 180 + Math.sin(angle) * radius * 150;
  const c = window.MoodLib.colorAt(x, y);
  const ringHues = [0, 60, 120, 180, 240, 300];
  return (
    <div style={varStyles.frame}>
      <div style={{ position: 'relative', width: 360, height: 360, borderRadius: 24, overflow: 'hidden', background: '#0e0d12', boxShadow: 'inset 0 0 0 1px rgba(245,242,236,0.10)' }}>
        <svg width="360" height="360" viewBox="0 0 360 360">
          <defs>
            <radialGradient id="orbCenter">
              <stop offset="0%" stopColor={`hsl(${c.h}, ${c.s}%, ${c.l}%)`} stopOpacity="0.55" />
              <stop offset="100%" stopColor={`hsl(${c.h}, ${c.s}%, ${c.l}%)`} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="180" cy="180" r="160" fill="url(#orbCenter)" />
          {[40, 80, 120, 155].map(r => (
            <circle key={r} cx="180" cy="180" r={r} fill="none" stroke="rgba(245,242,236,0.10)" />
          ))}
          {ringHues.map((h, i) => {
            const a = (i / ringHues.length) * Math.PI * 2;
            return <line key={i} x1={180} y1={180} x2={180 + Math.cos(a)*155} y2={180 + Math.sin(a)*155} stroke="rgba(245,242,236,0.06)" />;
          })}
          <circle cx={px} cy={py} r="22" fill={`hsl(${c.h}, ${c.s}%, ${c.l}%)`} opacity="0.18" />
          <circle cx={px} cy={py} r="10" fill="#fff" />
        </svg>
        <div style={{ position: 'absolute', top: 16, left: 0, right: 0, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 9, letterSpacing: '0.28em', color: 'rgba(245,242,236,0.55)' }}>ENERGY ↑</div>
        <div style={{ position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 9, letterSpacing: '0.28em', color: 'rgba(245,242,236,0.55)' }}>QUIET ↓</div>
      </div>
      <VariantLabel label="C — Polar / orbital" />
    </div>
  );
};

/* ============================================================
   INSIGHTS variants
   ============================================================ */

window.VariantInsightsGrid = function VariantInsightsGrid() {
  // Calendar heatmap
  const days = Array.from({ length: 28 }, (_, i) => {
    const seed = (i * 73 + 31) % 100;
    const x = (seed % 21) / 10 - 1;
    const y = ((seed * 7) % 21) / 10 - 1;
    const empty = i < 4 || (i % 11 === 3);
    if (empty) return null;
    const c = window.MoodLib.colorAt(x, y);
    return { x, y, color: `hsl(${c.h}, ${c.s}%, ${c.l}%)` };
  });
  return (
    <div style={varStyles.frame}>
      <div style={{ width: 360, padding: 24 }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 10, letterSpacing: '0.22em', color: 'rgba(245,242,236,0.55)', marginBottom: 16 }}>4 WEEKS · CALENDAR</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
          {days.map((d, i) => (
            <div key={i} style={{
              aspectRatio: '1', borderRadius: 8,
              background: d ? d.color : 'rgba(245,242,236,0.04)',
              opacity: d ? 0.9 : 1,
              border: '1px solid rgba(245,242,236,0.06)',
            }} />
          ))}
        </div>
        <div style={{ marginTop: 18, fontSize: 13, color: '#f5f2ec', fontStyle: 'italic', fontWeight: 300 }}>"Returning is the practice."</div>
      </div>
      <VariantLabel label="A — Calendar heatmap" />
    </div>
  );
};

window.VariantInsightsRibbon = function VariantInsightsRibbon() {
  // Horizontal ribbon — each day's mood as color band
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const data = [
    { x:  0.4, y:  0.2 },
    { x:  0.1, y:  0.6 },
    { x: -0.3, y:  0.5 },
    { x:  0.5, y: -0.4 },
    { x:  0.7, y:  0.1 },
    { x: -0.2, y: -0.5 },
    { x:  0.3, y: -0.2 },
  ];
  return (
    <div style={varStyles.frame}>
      <div style={{ width: 360, padding: 24 }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 10, letterSpacing: '0.22em', color: 'rgba(245,242,236,0.55)', marginBottom: 16 }}>RIBBON · 7 DAYS</div>
        <div style={{ display: 'flex', height: 180, gap: 4, alignItems: 'flex-end' }}>
          {data.map((d, i) => {
            const c = window.MoodLib.colorAt(d.x, d.y);
            const h = 60 + ((d.y + 1) / 2) * 110;
            return (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: '100%', height: h, borderRadius: 6,
                  background: `linear-gradient(180deg, hsl(${c.h}, ${c.s}%, ${c.l + 8}%), hsl(${c.h}, ${c.s}%, ${c.l - 8}%))`,
                  opacity: 0.9,
                }} />
                <div style={{ fontFamily: 'Geist Mono', fontSize: 9, letterSpacing: '0.22em', color: 'rgba(245,242,236,0.55)' }}>{days[i].toUpperCase()}</div>
              </div>
            );
          })}
        </div>
      </div>
      <VariantLabel label="B — Bar ribbon" />
    </div>
  );
};

/* ============================================================
   START variants
   ============================================================ */

window.VariantStartMinimal = function VariantStartMinimal() {
  return (
    <div style={{ ...varStyles.frame, padding: 32, justifyContent: 'flex-start' }}>
      <div style={{ width: '100%', textAlign: 'center', marginTop: 60 }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 10, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(245,242,236,0.42)' }}>A guided wellness session</div>
        <h1 style={{ fontSize: 56, fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 0.95, marginTop: 28, color: '#f5f2ec' }}>
          Take a moment <em style={{ color: '#c9b8ff', fontStyle: 'italic' }}>to arrive</em>.
        </h1>
        <button style={{
          marginTop: 56, width: 120, height: 120, borderRadius: '50%',
          border: '1px solid rgba(245,242,236,0.18)',
          background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.18), rgba(201,184,255,0.18) 60%, rgba(201,184,255,0.04))',
          backdropFilter: 'blur(20px)',
          fontFamily: 'Geist Mono', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#f5f2ec',
        }}>Begin</button>
      </div>
      <VariantLabel label="A — Centered & minimal" />
    </div>
  );
};

window.VariantStartLeft = function VariantStartLeft() {
  return (
    <div style={{ ...varStyles.frame, padding: 0, alignItems: 'stretch', flexDirection: 'row' }}>
      <div style={{ flex: 1, padding: '60px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'Geist Mono', fontSize: 10, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(245,242,236,0.42)' }}>Equilibrium</div>
          <h1 style={{ fontSize: 44, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1, marginTop: 32, color: '#f5f2ec' }}>
            Take a moment <br /><em style={{ color: '#c9b8ff', fontStyle: 'italic' }}>to arrive</em>.
          </h1>
        </div>
        <button style={{
          padding: '16px 28px', borderRadius: 999,
          background: '#f5f2ec', color: '#0e0d12',
          fontFamily: 'Geist Mono', fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
          alignSelf: 'flex-start',
        }}>Begin →</button>
      </div>
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(circle at 60% 40%, rgba(201,184,255,0.4), transparent 60%), radial-gradient(circle at 30% 80%, rgba(255,214,165,0.25), transparent 60%), #16151c',
          filter: 'blur(20px) saturate(1.2)',
        }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 180, height: 180, borderRadius: '50%', border: '1px solid rgba(245,242,236,0.3)' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.4), rgba(201,184,255,0.4))', filter: 'blur(2px)' }} />
      </div>
      <VariantLabel label="B — Editorial split" />
    </div>
  );
};

/* ============================================================
   Helpers
   ============================================================ */

const varStyles = {
  frame: {
    width: 460,
    height: 460,
    background: 'linear-gradient(180deg, #0e0d12, #16151c)',
    borderRadius: 16,
    border: '1px solid rgba(245,242,236,0.08)',
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    color: '#f5f2ec',
    fontFamily: 'Geist',
  },
  center: {
    display: 'grid',
    placeItems: 'center',
  },
};

function VariantLabel({ label }) {
  return (
    <div style={{
      position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center',
      fontFamily: 'Geist Mono', fontSize: 9, letterSpacing: '0.28em', textTransform: 'uppercase',
      color: 'rgba(245,242,236,0.4)', pointerEvents: 'none',
    }}>{label}</div>
  );
}

function QuadLabel({ pos, text }) {
  return (
    <div style={{
      position: 'absolute', ...pos,
      fontFamily: 'Geist', fontSize: 10, letterSpacing: '0.04em',
      color: 'rgba(245,242,236,0.42)',
    }}>{text}</div>
  );
}
